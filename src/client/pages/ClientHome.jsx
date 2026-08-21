import { Link } from "react-router-dom";
import { ShieldCheck, Thermometer, Truck, Leaf } from "lucide-react";

import logoBadge from "../../assets/logo-badge.jpg";
const photoModules = import.meta.glob(
  "../supremePhotos/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const galleryImages = Object.entries(photoModules).map(
  ([path, src]) => ({
    src,
    label: path
      .split("/")
      .pop()
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]/g, " "),
  })
);

const galleryPlaceholders = [
  "Poultry houses",
  "Feeding & watering systems",
  "Day-old chick arrival",
  "Harvest day",
  "Sensor-monitored houses",
  "Packaging & dispatch",
];

export default function ClientHome() {
  return (
    <div>
      <section className="bg-[#0f1a13] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block text-xs font-bold tracking-wide uppercase bg-white/10 px-3 py-1 rounded-full text-amber-300">
              Farm-fresh • Hygienically raised
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold mt-4 leading-tight">
              Fresh poultry, raised the right way.
            </h1>

            <p className="text-white/70 mt-4 max-w-md">
              Supreme Chicken Farm combines strict biosecurity with everyday
              sensor-monitored management to bring you healthier, more
              consistent birds live, cleaned, or cut to order.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/order"
                className="bg-amber-400 text-[#17201a] font-bold px-6 py-3 rounded-xl hover:bg-amber-300"
              >
                Place an Order
              </Link>
              <Link
                to="/about"
                className="border border-white/20 px-6 py-3 rounded-xl hover:bg-white/10"
              >
                See Our Process
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={logoBadge}
              alt="Supreme Chicken Farm"
              className="w-56 h-56 sm:w-72 sm:h-72 rounded-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-4">
        {[
          [
            ShieldCheck,
            "Strict Biosecurity",
            "Footbaths, restricted access, and daily disinfection protocols.",
          ],
          [
            Thermometer,
            "Tech-Monitored Houses",
            "Sensor-tracked temperature & humidity keep every batch consistent.",
          ],
          [
            Truck,
            "Pickup or Delivery",
            "Order live, cleaned, or cleaned & cut birds your way.",
          ],
        ].map(([Icon, title, desc]) => (
          <div key={title} className="bg-white border rounded-xl p-5 shadow-sm">
            <Icon className="text-[#14532d]" size={26} />
            <b className="block mt-3">{title}</b>
            <p className="text-sm text-gray-500 mt-1">{desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
  <h2 className="text-2xl font-bold">Around the Farm</h2>

  <p className="text-sm text-gray-500 mb-6">
    What's involved in our farm.
  </p>

  <div className="grid sm:grid-cols-3 gap-4">
    {galleryImages.map((item) => (
      <div
        key={item.src}
        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#14532d]/20 bg-gray-100 group"
      >
        <img
          src={item.src}
          alt={item.label}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute inset-x-0 bottom-0 bg-black/60 px-4 py-3">
          <span className="text-sm font-medium text-white capitalize">
            {item.label}
          </span>
        </div>
      </div>
    ))}
  </div>
</section>

      <section className="bg-amber-50 border-y">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h2 className="text-2xl font-bold">Ready to order?</h2>
          <p className="text-gray-600 mt-2">
            Live birds, cleaned, or cleaned & cut pickup or delivery.
          </p>
          <Link
            to="/order"
            className="inline-block mt-5 bg-[#14532d] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#0f4023]"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
