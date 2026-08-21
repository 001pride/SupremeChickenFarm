import { useFarm } from "../App";

export default function Dashboard() {
  const { state } = useFarm();

  const { farm, sensors } = state;

  return (
    <div>
      <h1 className="text-2xl font-bold">
        Supreme Chicken Farm
      </h1>

      <p className="text-gray-500 mt-1">
        Smart Poultry Management Dashboard
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

        <Card
          label="Birds"
          value={farm.birds}
        />

        <Card
          label="Flock Age"
          value={`${farm.age} days`}
        />

        <Card
          label="Temperature"
          value={`${sensors.temperature} °C`}
        />

        <Card
          label="Humidity"
          value={`${sensors.humidity}%`}
        />

      </div>
    </div>
  );
}

function Card({ label, value }) {
  return (
    <div className="bg-white rounded-xl border p-5 shadow-sm">
      <div className="text-sm text-gray-500">
        {label}
      </div>

      <div className="text-2xl font-bold mt-2">
        {value}
      </div>
    </div>
  );
}