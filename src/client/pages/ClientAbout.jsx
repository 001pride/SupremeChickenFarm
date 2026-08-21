import {
  ShieldCheck,
  Thermometer,
  ClipboardList,
  PackageCheck,
  Truck,
} from "lucide-react";

import logoBadge from "../../assets/logo-badge.jpg";

const workflow = [
  [
    ShieldCheck,
    "Biosecurity First",
    "Footbaths, restricted visitor access, dedicated clothing, and rodent/insect control at every house.",
  ],
  [
    Thermometer,
    "Sensor-Monitored Houses",
    "Temperature and humidity are tracked continuously so conditions stay within safe ranges for every batch.",
  ],
  [
    ClipboardList,
    "Recorded Every Step",
    "Feed, vaccination, and health records are kept for every batch fully traceable from chick to harvest.",
  ],
  [
    PackageCheck,
    "Hygienic Handling",
    "Cleaning and cutting follow strict hygiene protocols before packaging.",
  ],
  [
    Truck,
    "Careful Delivery",
    "Orders are prepared and dispatched the same day for pickup or delivery.",
  ],
];

export default function ClientAbout() {
  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl font-extrabold">
            About Supreme Chicken Farm
          </h1>

          <p className="text-gray-600 mt-4">
            <b>Our vision</b> is to be the region's most trusted source of
            hygienically raised, consistently high-quality poultry.
          </p>

          <p className="text-gray-600 mt-3">
            <b>Our mission</b> is to combine proven biosecurity practices with
            everyday technology sensor-monitored houses, disciplined
            record-keeping, and careful handling to deliver birds that
            customers can trust, batch after batch.
          </p>
        </div>

        <img
          src={logoBadge}
          alt="Supreme Chicken Farm"
          className="w-56 h-56 rounded-full object-cover mx-auto shadow-xl"
        />
      </section>

      <section className="bg-[#f5f7f5] border-y">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="text-2xl font-bold">How We Work</h2>
          <p className="text-gray-500 mb-8">
            Our biggest advantage isn't just claims it's process. Here's
            what happens behind every batch.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workflow.map(([Icon, title, desc]) => (
              <div key={title} className="bg-white border rounded-xl p-5 shadow-sm">
                <Icon className="text-[#14532d]" size={24} />
                <b className="block mt-3">{title}</b>
                <p className="text-sm text-gray-500 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <div className="bg-[#0f1a13] rounded-2xl p-8 flex items-center justify-center gap-6">
            <div className="w-28 h-36 bg-white rounded-lg shadow-lg flex flex-col items-center justify-center gap-2 p-3">
              <img
                src={logoBadge}
                alt="Packaging"
                className="w-16 h-16 rounded-full object-cover"
              />
              <span className="text-[9px] font-bold text-[#14532d] text-center leading-tight">
                SUPREME CHICKEN FARM
              </span>
            </div>

            <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center p-2">
              <img
                src={logoBadge}
                alt="Packaging seal"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-2xl font-bold">Branded Packaging</h2>
          <p className="text-gray-600 mt-3">
            Every order leaves the farm sealed and branded a simple way for
            customers to recognise Supreme Chicken Farm product and trust
            what's inside.
          </p>
          <p className="text-sm text-gray-400 mt-3">
            (Mockup for demonstration final packaging design to be produced
            separately.)
          </p>
        </div>
      </section>
    </div>
  );
}
