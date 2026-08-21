import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

import { useClient, computeGrandTotal } from "../ClientContext";

export default function ClientOrderConfirmation() {
  const [params] = useSearchParams();
  const { orders } = useClient();
  const order = orders.find((o) => o.id === params.get("id"));

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500">We couldn't find that request.</p>
        <Link
          to="/order"
          className="text-[#14532d] font-semibold mt-3 inline-block"
        >
          Start a new order
        </Link>
      </div>
    );
  }

  const total = computeGrandTotal(order);

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-16 text-center">
      <CheckCircle2 className="mx-auto text-green-600" size={48} />
      <h1 className="text-2xl font-extrabold mt-4">
        Thank you, {order.customer.name}!
      </h1>
      <p className="text-gray-500 mt-2">
        Your reference number is{" "}
        <b className="text-[#14532d]">{order.id}</b>. We'll contact you at{" "}
        {order.customer.phone} to confirm details.
      </p>

      {order.type !== "question" && (
        <div className="bg-white border rounded-xl p-5 mt-8 text-left shadow-sm">
          <b className="block mb-3">Summary</b>
          {order.pricing.items.map((item) => (
            <div
              key={item.productId}
              className="text-sm text-gray-600 flex justify-between mb-1"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{item.lineTotal.toLocaleString()} FCFA</span>
            </div>
          ))}
          {order.pricing.tierDiscountPercent > 0 && (
            <div className="text-sm text-green-600 flex justify-between mb-1">
              <span>Discount ({order.pricing.tierDiscountPercent}%)</span>
              <span>-{order.pricing.tierDiscountAmount.toLocaleString()} FCFA</span>
            </div>
          )}
          <div className="text-sm text-gray-500 flex justify-between mb-1 mt-2">
            <span>{order.fulfillment === "delivery" ? "Delivery fee" : "Pickup"}</span>
            <span>
              {order.deliveryFee
                ? `${order.deliveryFee.toLocaleString()} FCFA`
                : order.fulfillment === "delivery"
                ? "To be confirmed"
                : "—"}
            </span>
          </div>
          <div className="border-t mt-3 pt-3 flex justify-between font-bold">
            <span>Estimated total</span>
            <span>{total.toLocaleString()} FCFA</span>
          </div>
        </div>
      )}

      <Link to="/" className="inline-block mt-8 text-[#14532d] font-semibold">
        ← Back to home
      </Link>
    </div>
  );
}
