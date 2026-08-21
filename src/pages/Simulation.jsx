import { useState } from "react";
import { useFarm } from "../App";
import { scenarios } from "../data/scenarios";
import Page from "../components/Page";

export default function Simulation() {
  const {
    state,
    runScenario,
    inject,
    resetFarm,
  } = useFarm();

  const [v, setV] = useState({ ...state.sensors });

  const keys = [
    "temperature",
    "humidity",
    "ammonia",
    "co2",
    "waterConsumption",
    "feedConsumption",
    "activity",
  ];

  function updateValue(key, value) {
    setV((previous) => ({
      ...previous,
      [key]: Number(value),
    }));
  }

  return (
    <Page
      title="Farm Simulation"
      sub="Inject sensor data and demonstrate automated farm responses"
    >
      <div className="grid lg:grid-cols-2 gap-5">

        {/* QUICK SCENARIOS */}
        <div className="bg-white rounded-xl border p-5">
          <b>Quick Scenarios</b>

          <p className="text-xs text-gray-500 mt-1">
            Simulate common farm events.
          </p>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {Object.entries(scenarios).map(([key, scenario]) => (
              <button
                key={key}
                className="border rounded-lg p-3 text-left hover:bg-green-50"
                onClick={() => {
                  runScenario(key);

                  setV({
                    ...state.sensors,
                    ...scenario,
                  });
                }}
              >
                <span className="font-medium capitalize">
                  {key}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* RAW SENSOR INJECTION */}
        <div className="bg-white rounded-xl border p-5">
          <b>Raw Sensor Injection</b>

          <p className="text-xs text-gray-500 mt-1">
            Enter custom sensor readings.
          </p>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {keys.map((key) => (
              <label
                className="text-xs capitalize"
                key={key}
              >
                {key}

                <input
                  className="block w-full border rounded-lg p-2 mt-1"
                  type="number"
                  value={v[key] ?? 0}
                  onChange={(e) =>
                    updateValue(key, e.target.value)
                  }
                />
              </label>
            ))}
          </div>

          <button
            className="w-full mt-4 bg-green-700 text-white rounded-lg py-2"
            onClick={() => inject(v)}
          >
            SIMULATE DATA
          </button>
        </div>
      </div>

      {/* CURRENT STATE */}
      <div className="bg-white rounded-xl border p-5 mt-5">
        <div className="flex justify-between items-center">
          <b>Current Sensor State</b>

          <button
            onClick={resetFarm}
            className="text-xs border px-3 py-1 rounded-lg"
          >
            Reset
          </button>
        </div>

        <pre className="bg-gray-50 p-3 rounded-lg mt-3 text-xs overflow-auto">
          {JSON.stringify(state.sensors, null, 2)}
        </pre>
      </div>

      {/* CURRENT AUTOMATION */}
      <div className="bg-white rounded-xl border p-5 mt-5">
        <b>Automated Response</b>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          <Response
            label="Fan 1"
            active={state.equipment.fans[0]}
          />

          <Response
            label="Fan 2"
            active={state.equipment.fans[1]}
          />

          <Response
            label="Fan 3"
            active={state.equipment.fans[2]}
          />

          <Response
            label="Cooling"
            active={state.equipment.cooling}
          />
        </div>
      </div>
    </Page>
  );
}

function Response({ label, active }) {
  return (
    <div className="border rounded-lg p-3">
      <div className="text-xs text-gray-500">
        {label}
      </div>

      <div
        className={`font-bold mt-1 ${
          active
            ? "text-green-600"
            : "text-gray-400"
        }`}
      >
        {active ? "ON" : "OFF"}
      </div>
    </div>
  );
}