import { useFarm } from "../App";
import StatusBadge from "../components/StatusBadge";

export default function Controls() {
  const { state } = useFarm();

  const { fans, cooling } = state.equipment;

  const activeFans = fans.filter(Boolean).length;

  return (
    <Page
      title="Automated Controls"
      sub="Equipment responding to live environmental conditions"
    >
      <div className="bg-white rounded-xl p-5 border border-black/5">

        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="font-bold text-lg">
              Environment Control
            </div>

            <div className="text-xs text-gray-500 mt-1">
              Automatic response system
            </div>
          </div>

          <StatusBadge>
            AUTO
          </StatusBadge>
        </div>

        {/* Control summary */}
        <div className="mb-6 p-4 rounded-xl bg-gray-50">
          <div className="text-xs text-gray-500">
            Current environmental response
          </div>

          <div className="font-bold text-lg mt-1">
            {activeFans} / 3 fans active
          </div>

          <div className="text-sm text-gray-500 mt-1">
            Cooling system:{" "}
            <span className="font-semibold">
              {cooling ? "ACTIVE" : "STANDBY"}
            </span>
          </div>
        </div>

        {/* Equipment */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {fans.map((on, index) => (
            <ControlCard
              key={index}
              name={`Fan ${index + 1}`}
              active={on}
            />
          ))}

          <ControlCard
            name="Cooling"
            active={cooling}
          />

        </div>

        {/* Explanation */}
        <div className="mt-6 border-t pt-5">
          <div className="text-sm font-semibold">
            How the automation works
          </div>

          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            Sensor readings are evaluated by the farm control logic.
            When temperature, humidity, ammonia or CO₂ exceed configured
            thresholds, the appropriate ventilation and cooling equipment
            is activated automatically.
          </p>
        </div>

      </div>
    </Page>
  );
}

function ControlCard({ name, active }) {
  return (
    <div
      className={`p-4 rounded-xl border transition ${
        active
          ? "border-green-300 bg-green-50"
          : "border-gray-200 bg-gray-50"
      }`}
    >
      <div className="text-sm font-medium">
        {name}
      </div>

      <div
        className={`font-bold mt-3 ${
          active
            ? "text-green-700"
            : "text-gray-400"
        }`}
      >
        ● {active ? "ON" : "OFF"}
      </div>

      <div className="text-[11px] text-gray-500 mt-1">
        {active ? "Automatically activated" : "Standby"}
      </div>
    </div>
  );
}

function Page({ title, sub, children }) {
  return (
    <>
      <h1 className="text-2xl font-bold">
        {title}
      </h1>

      <p className="text-sm text-gray-500 mb-5">
        {sub}
      </p>

      {children}
    </>
  );
}