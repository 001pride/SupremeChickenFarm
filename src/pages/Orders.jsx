import { useState } from "react";

import Page from "../components/Page";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import { useClient, computeGrandTotal } from "../client/ClientContext";

const statusMap = {
  new: "info",
  reviewed: "warning",
  confirmed: "normal",
  fulfilled: "normal",
  cancelled: "critical",
};

const typeLabel = { order: "Order", quote: "Quote", question: "Question" };

export default function Orders() {
  const {
    orders,
    products,
    stock,
    discountTiers,
    setOrderDeliveryFee,
    setOrderStatus,
    setManualAdjustment,
    updateProduct,
    updateStock,
    updateTiers,
  } = useClient();

  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(null);

  const filtered = orders.filter((o) => filter === "all" || o.type === filter);
  const active = orders.find((o) => o.id === activeId);

  const counts = {
    all: orders.length,
    order: orders.filter((o) => o.type === "order").length,
    quote: orders.filter((o) => o.type === "quote").length,
    question: orders.filter((o) => o.type === "question").length,
  };

  return (
    <Page
      title="Client Orders"
      sub="Orders, quotes, and questions from the client portal"
    >
      <div className="grid sm:grid-cols-4 gap-4 mb-5">
        <StatCard label="Total requests" value={orders.length} />
        <StatCard
          label="New"
          value={orders.filter((o) => o.status === "new").length}
        />
        <StatCard
          label="Confirmed"
          value={orders.filter((o) => o.status === "confirmed").length}
        />
        <StatCard
          label="Fulfilled"
          value={orders.filter((o) => o.status === "fulfilled").length}
        />
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {["all", "order", "quote", "question"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              filter === f
                ? "bg-[#14532d] text-white border-[#14532d]"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            {f === "all" ? "All" : typeLabel[f]} ({counts[f]})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border overflow-hidden mb-8">
        {filtered.length === 0 && (
          <div className="p-6 text-sm text-gray-500">No requests yet.</div>
        )}
        {filtered.map((o) => (
          <button
            key={o.id}
            onClick={() => setActiveId(o.id)}
            className="w-full text-left p-4 border-b last:border-0 flex items-center justify-between gap-3 hover:bg-gray-50"
          >
            <div>
              <div className="flex items-center gap-2">
                <b className="text-sm">{o.id}</b>
                <StatusBadge status={statusMap[o.status]}>
                  {o.status}
                </StatusBadge>
                <span className="text-[11px] text-gray-400">
                  {typeLabel[o.type]}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {o.customer.name} • {o.customer.phone} •{" "}
                {o.fulfillment === "delivery" ? "Delivery" : "Pickup"}
              </div>
            </div>
            <div className="text-sm font-semibold">
              {o.type === "question"
                ? ""
                : `${computeGrandTotal(o).toLocaleString()} FCFA`}
            </div>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border p-5">
        <b className="block mb-1">Catalog & Pricing</b>
        <p className="text-xs text-gray-500 mb-4">
          Base prices, available stock, and quantity discount tiers used on
          the client portal.
        </p>

        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="grid sm:grid-cols-4 gap-3 items-center border-b pb-3 last:border-0 last:pb-0"
            >
              <span className="text-sm font-medium">{p.name}</span>
              <label className="text-xs text-gray-500">
                Price (FCFA)
                <input
                  type="number"
                  value={p.basePrice}
                  onChange={(e) =>
                    updateProduct(p.id, {
                      basePrice: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1"
                />
              </label>
              <label className="text-xs text-gray-500 sm:col-span-2">
                Available stock
                <input
                  type="number"
                  value={stock[p.id] ?? 0}
                  onChange={(e) => updateStock(p.id, e.target.value)}
                  className="w-full border rounded-lg px-2 py-1.5 text-sm mt-1"
                />
              </label>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <b className="text-sm block mb-2">Quantity Discount Tiers</b>
          <div className="space-y-2">
            {discountTiers.map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-sm flex-wrap">
                <span className="text-gray-500">From</span>
                <input
                  type="number"
                  value={t.minQty}
                  onChange={(e) => {
                    const next = [...discountTiers];
                    next[i] = { ...t, minQty: Number(e.target.value) || 0 };
                    updateTiers(next);
                  }}
                  className="w-20 border rounded-lg px-2 py-1"
                />
                <span className="text-gray-500">birds →</span>
                <input
                  type="number"
                  value={t.discountPercent}
                  onChange={(e) => {
                    const next = [...discountTiers];
                    next[i] = {
                      ...t,
                      discountPercent: Number(e.target.value) || 0,
                    };
                    updateTiers(next);
                  }}
                  className="w-16 border rounded-lg px-2 py-1"
                />
                <span className="text-gray-500">% off</span>
                <button
                  onClick={() =>
                    updateTiers(discountTiers.filter((_, idx) => idx !== i))
                  }
                  className="text-xs text-red-600 ml-auto"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() =>
              updateTiers([...discountTiers, { minQty: 0, discountPercent: 0 }])
            }
            className="text-xs font-semibold text-[#14532d] mt-3"
          >
            + Add tier
          </button>
        </div>
      </div>

      <Modal open={!!active} title={active?.id} onClose={() => setActiveId(null)}>
        {active && (
          <OrderDetail
            order={active}
            onSetDeliveryFee={(fee) => setOrderDeliveryFee(active.id, fee)}
            onSetStatus={(status) => setOrderStatus(active.id, status)}
            onSetAdjustment={(adj) => setManualAdjustment(active.id, adj)}
          />
        )}
      </Modal>
    </Page>
  );
}

function OrderDetail({ order, onSetDeliveryFee, onSetStatus, onSetAdjustment }) {
  const [adjType, setAdjType] = useState(order.manualAdjustment?.type || "percent");
  const [adjValue, setAdjValue] = useState(order.manualAdjustment?.value ?? "");
  const [adjNote, setAdjNote] = useState(order.manualAdjustment?.note || "");

  function applyAdjustment() {
    if (adjValue === "" || Number(adjValue) === 0) {
      onSetAdjustment(null);
      return;
    }
    onSetAdjustment({ type: adjType, value: Number(adjValue), note: adjNote });
  }

  return (
    <div className="space-y-4 text-sm">
      <div>
        <b>{order.customer.name}</b>
        <div className="text-gray-500">
          {order.customer.phone}
          {order.customer.email && ` • ${order.customer.email}`}
        </div>
        <div className="text-gray-500 mt-1">
          {order.fulfillment === "delivery"
            ? `Delivery to: ${order.address}`
            : "Pickup at farm"}
        </div>
        {order.notes && (
          <div className="text-gray-500 mt-1">Notes: {order.notes}</div>
        )}
      </div>

      {order.type !== "question" && (
        <div className="border rounded-lg p-3">
          {order.pricing.items.map((item) => (
            <div key={item.productId} className="flex justify-between mb-1">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{item.lineTotal.toLocaleString()} FCFA</span>
            </div>
          ))}
          {order.pricing.tierDiscountPercent > 0 && (
            <div className="flex justify-between mb-1 text-green-600">
              <span>Tier discount ({order.pricing.tierDiscountPercent}%)</span>
              <span>-{order.pricing.tierDiscountAmount.toLocaleString()} FCFA</span>
            </div>
          )}
          <div className="flex justify-between font-semibold border-t pt-1 mt-1">
            <span>After tier discount</span>
            <span>{order.pricing.afterTierTotal.toLocaleString()} FCFA</span>
          </div>
        </div>
      )}

      {order.type !== "question" && (
        <div>
          <label className="text-xs text-gray-500 block mb-1">
            Manual price adjustment
          </label>
          <div className="flex gap-2">
            <select
              value={adjType}
              onChange={(e) => setAdjType(e.target.value)}
              className="border rounded-lg px-2 text-sm"
            >
              <option value="percent">% off</option>
              <option value="fixed">FCFA off</option>
            </select>
            <input
              type="number"
              value={adjValue}
              onChange={(e) => setAdjValue(e.target.value)}
              placeholder="0"
              className="border rounded-lg px-2 py-1.5 text-sm w-24"
            />
            <button
              onClick={applyAdjustment}
              className="text-xs font-semibold bg-[#14532d] text-white rounded-lg px-3"
            >
              Apply
            </button>
          </div>
          <input
            value={adjNote}
            onChange={(e) => setAdjNote(e.target.value)}
            placeholder="Reason (optional)"
            className="w-full border rounded-lg px-2 py-1.5 text-sm mt-2"
          />
        </div>
      )}

      {order.fulfillment === "delivery" && (
        <div>
          <label className="text-xs text-gray-500 block mb-1">
            Delivery fee (FCFA)
          </label>
          <input
            type="number"
            defaultValue={order.deliveryFee ?? ""}
            onBlur={(e) => onSetDeliveryFee(e.target.value)}
            placeholder="Set delivery fee"
            className="w-full border rounded-lg px-2 py-1.5 text-sm"
          />
        </div>
      )}

      {order.type !== "question" && (
        <div className="flex justify-between font-bold text-base border-t pt-3">
          <span>Grand total</span>
          <span>{computeGrandTotal(order).toLocaleString()} FCFA</span>
        </div>
      )}

      <div>
        <label className="text-xs text-gray-500 block mb-1">Status</label>
        <select
          value={order.status}
          onChange={(e) => onSetStatus(e.target.value)}
          className="w-full border rounded-lg px-2 py-1.5 text-sm"
        >
          <option value="new">New</option>
          <option value="reviewed">Reviewed</option>
          <option value="confirmed">Confirmed</option>
          <option value="fulfilled">Fulfilled</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
}
