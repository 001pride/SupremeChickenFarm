import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  initialProducts,
  initialStock,
  initialDiscountTiers,
} from "../data/products";

const ClientCtx = createContext(null);

export function useClient() {
  const context = useContext(ClientCtx);

  if (!context) {
    throw new Error("useClient must be used inside ClientProvider");
  }

  return context;
}

const STORAGE_KEY = "supreme-chicken-farm-client-poc";

const initialState = {
  products: initialProducts,
  stock: initialStock,
  discountTiers: initialDiscountTiers,
  orders: [],
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      return {
        ...initialState,
        ...parsed,
        products: initialProducts,
        stock: { ...initialState.stock, ...(parsed.stock || {}) },
      };
    }
  } catch (error) {
    console.error("Failed to load client portal data:", error);
  }

  return initialState;
}

function calcPricing(items, products, tiers) {
  const resolvedItems = items
    .filter((it) => it.quantity > 0)
    .map((it) => {
      const product = products.find((p) => p.id === it.productId);
      const unitPrice = product ? product.basePrice : 0;

      return {
        productId: it.productId,
        name: product ? product.name : it.productId,
        unitPrice,
        quantity: it.quantity,
        lineTotal: unitPrice * it.quantity,
      };
    });

  const totalQty = resolvedItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = resolvedItems.reduce((sum, i) => sum + i.lineTotal, 0);

  const applicableTier = [...tiers]
    .sort((a, b) => b.minQty - a.minQty)
    .find((t) => totalQty >= t.minQty);

  const tierDiscountPercent = applicableTier ? applicableTier.discountPercent : 0;
  const tierDiscountAmount = Math.round(subtotal * (tierDiscountPercent / 100));
  const afterTierTotal = subtotal - tierDiscountAmount;

  return {
    items: resolvedItems,
    totalQty,
    subtotal,
    tierDiscountPercent,
    tierDiscountAmount,
    afterTierTotal,
  };
}

// Shared so both the client confirmation page and the manager Orders page
// compute the same number: tier-discounted subtotal, minus any manual
// adjustment the manager applies, plus delivery fee once it's set.
export function computeGrandTotal(order) {
  let total = order.pricing.afterTierTotal;

  if (order.manualAdjustment) {
    if (order.manualAdjustment.type === "percent") {
      total -= Math.round(total * (order.manualAdjustment.value / 100));
    } else {
      total -= order.manualAdjustment.value;
    }
  }

  if (order.deliveryFee) {
    total += Number(order.deliveryFee);
  }

  return Math.max(0, Math.round(total));
}

function makeOrderId(type) {
  const prefix = type === "quote" ? "QT" : type === "question" ? "Q" : "ORD";
  const stamp = Date.now().toString(36).toUpperCase();
  return `${prefix}-${stamp}`;
}

export function ClientProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Failed to save client portal data:", error);
    }
  }, [state]);

  function addOrder({ type, customer, items, fulfillment, address, notes }) {
    const pricing = calcPricing(items, state.products, state.discountTiers);

    const order = {
      id: makeOrderId(type),
      type,
      customer,
      fulfillment,
      address: fulfillment === "delivery" ? address : "",
      notes: notes || "",
      pricing,
      deliveryFee: null,
      manualAdjustment: null,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({ ...prev, orders: [order, ...prev.orders] }));

    return order.id;
  }

  function setOrderDeliveryFee(id, fee) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === id
          ? { ...o, deliveryFee: fee === "" ? null : Number(fee) }
          : o
      ),
    }));
  }

  function setOrderStatus(id, status) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
  }

  function setManualAdjustment(id, adjustment) {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === id ? { ...o, manualAdjustment: adjustment } : o
      ),
    }));
  }

  function updateProduct(id, changes) {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id ? { ...p, ...changes } : p
      ),
    }));
  }

  function updateStock(id, qty) {
    setState((prev) => ({
      ...prev,
      stock: { ...prev.stock, [id]: Number(qty) || 0 },
    }));
  }

  function updateTiers(newTiers) {
    setState((prev) => ({ ...prev, discountTiers: newTiers }));
  }

  function resetClientData() {
    localStorage.removeItem(STORAGE_KEY);
    setState(initialState);
  }

  const value = useMemo(
    () => ({
      ...state,
      addOrder,
      setOrderDeliveryFee,
      setOrderStatus,
      setManualAdjustment,
      updateProduct,
      updateStock,
      updateTiers,
      resetClientData,
    }),
    [state]
  );

  return <ClientCtx.Provider value={value}>{children}</ClientCtx.Provider>;
}
