import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Store } from "lucide-react";

import { useClient } from "../ClientContext";

const emptyQuantities = { live: 0, cleaned: 0, cleaned_cut: 0 };

export default function ClientOrder() {
  const { products, stock, discountTiers, addOrder } = useClient();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState("order");
  const [quantities, setQuantities] = useState(emptyQuantities);
  const [fulfillment, setFulfillment] = useState("pickup");
  const [address, setAddress] = useState("");
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "" });
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const items = useMemo(
    () =>
      Object.entries(quantities)
        .filter(([, qty]) => qty > 0)
        .map(([productId, quantity]) => ({ productId, quantity })),
    [quantities]
  );

  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  const subtotal = items.reduce((sum, i) => {
    const product = products.find((p) => p.id === i.productId);
    return sum + (product ? product.basePrice * i.quantity : 0);
  }, 0);

  const applicableTier = [...discountTiers]
    .sort((a, b) => b.minQty - a.minQty)
    .find((t) => totalQty >= t.minQty);

  const discountAmount = applicableTier
    ? Math.round(subtotal * (applicableTier.discountPercent / 100))
    : 0;

  const estimatedTotal = subtotal - discountAmount;

  function updateQty(productId, value) {
    const qty = Math.max(0, Number(value) || 0);
    setQuantities((prev) => ({ ...prev, [productId]: qty }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!customer.name || !customer.phone) {
      setError("Please add your name and phone number.");
      return;
    }

    if (orderType !== "question" && items.length === 0) {
      setError("Please select at least one product and quantity.");
      return;
    }

    if (fulfillment === "delivery" && !address) {
      setError("Please add a delivery address.");
      return;
    }

    const id = addOrder({
      type: orderType,
      customer,
      items,
      fulfillment,
      address,
      notes,
    });

    navigate(`/order/confirmation?id=${id}`);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-extrabold">Place an Order or Get a Quote</h1>
      <p className="text-gray-500 mt-2">
        Choose your products, tell us how you'd like to receive them, and
        we'll confirm pricing and delivery.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <b className="block mb-3">What do you need?</b>
            <div className="flex gap-2 flex-wrap">
              {[
                ["order", "Place an Order"],
                ["quote", "Request a Quote"],
                ["question", "Ask a Question"],
              ].map(([val, label]) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => setOrderType(val)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                    orderType === val
                      ? "bg-[#14532d] text-white border-[#14532d]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {orderType !== "question" && (
            <div className="bg-white border rounded-xl p-5 shadow-sm">
              <b className="block mb-3">Products</b>
              <div className="space-y-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-4 border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div>
                      <div className="font-semibold text-sm">{p.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {p.description}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {p.basePrice.toLocaleString()} FCFA / {p.unit} •{" "}
                        {stock[p.id] ?? 0} available
                      </div>
                    </div>
                    <input
                      type="number"
                      min="0"
                      max={stock[p.id] ?? undefined}
                      value={quantities[p.id] || ""}
                      onChange={(e) => updateQty(p.id, e.target.value)}
                      placeholder="0"
                      className="w-20 border rounded-lg px-3 py-2 text-sm text-right"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <b className="block mb-3">Pickup or Delivery</b>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFulfillment("pickup")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold border ${
                  fulfillment === "pickup"
                    ? "bg-[#14532d] text-white border-[#14532d]"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Store size={16} /> Pickup
              </button>
              <button
                type="button"
                onClick={() => setFulfillment("delivery")}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold border ${
                  fulfillment === "delivery"
                    ? "bg-[#14532d] text-white border-[#14532d]"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Truck size={16} /> Delivery
              </button>
            </div>

            {fulfillment === "delivery" && (
              <div className="mt-4">
                <label className="text-xs text-gray-500">
                  Delivery address
                </label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                  placeholder="Neighbourhood, landmark, city..."
                />
                <p className="text-xs text-gray-400 mt-1">
                  Delivery fee will be confirmed by our team based on your
                  location.
                </p>
              </div>
            )}
          </div>

          <div className="bg-white border rounded-xl p-5 shadow-sm">
            <b className="block mb-3">Your Details</b>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                placeholder="Full name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer((c) => ({ ...c, name: e.target.value }))
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="Phone number"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer((c) => ({ ...c, phone: e.target.value }))
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
              <input
                placeholder="Email (optional)"
                value={customer.email}
                onChange={(e) =>
                  setCustomer((c) => ({ ...c, email: e.target.value }))
                }
                className="border rounded-lg px-3 py-2 text-sm sm:col-span-2"
              />
            </div>
            <textarea
              placeholder={
                orderType === "question"
                  ? "Type your question here..."
                  : "Notes (optional)"
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm mt-3"
            />
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
              {error}
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white border rounded-xl p-5 shadow-sm lg:sticky lg:top-24">
            <b className="block mb-3">Order Summary</b>

            {orderType === "question" ? (
              <p className="text-sm text-gray-500">
                We'll get back to you by phone or email as soon as possible.
              </p>
            ) : (
              <>
                <div className="text-sm text-gray-500 flex justify-between">
                  <span>Total birds</span>
                  <span>{totalQty}</span>
                </div>
                <div className="text-sm text-gray-500 flex justify-between mt-1">
                  <span>Subtotal</span>
                  <span>{subtotal.toLocaleString()} FCFA</span>
                </div>
                {applicableTier && (
                  <div className="text-sm text-green-600 flex justify-between mt-1">
                    <span>Discount ({applicableTier.discountPercent}%)</span>
                    <span>-{discountAmount.toLocaleString()} FCFA</span>
                  </div>
                )}
                <div className="border-t mt-3 pt-3 flex justify-between font-bold">
                  <span>Estimated total</span>
                  <span>{estimatedTotal.toLocaleString()} FCFA</span>
                </div>
                {fulfillment === "delivery" && (
                  <p className="text-xs text-gray-400 mt-2">
                    + delivery fee (confirmed after review)
                  </p>
                )}
              </>
            )}

            <button
              type="submit"
              className="w-full mt-5 bg-[#14532d] text-white font-semibold py-3 rounded-xl hover:bg-[#0f4023]"
            >
              {orderType === "order"
                ? "Submit Order"
                : orderType === "quote"
                ? "Request Quote"
                : "Send Question"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
