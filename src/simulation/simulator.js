import { sensorRanges } from "../data/sensors";

export function evaluateFarm(state) {
  const s = state.sensors;

  // Start from a clean automatic-control state every time.
  const equipment = {
    fans: [false, false, false],
    cooling: false,
  };

  const alerts = [];

  // TEMPERATURE
  if (s.temperature >= sensorRanges.temperature.critical) {
    alerts.push({
      level: "critical",
      title: "Critical temperature",
      message: `House 01 reached ${s.temperature}°C. Cooling system activated.`,
    });

    equipment.fans = [true, true, true];
    equipment.cooling = true;
  } else if (s.temperature >= sensorRanges.temperature.warning) {
    alerts.push({
      level: "warning",
      title: "High temperature",
      message: `House 01 temperature is ${s.temperature}°C.`,
    });

    equipment.fans = [true, true, false];
  }

  // HUMIDITY
  if (s.humidity >= 85) {
    alerts.push({
      level: "critical",
      title: "Critical humidity",
      message: `Humidity has reached ${s.humidity}%.`,
    });

    equipment.fans = [true, true, true];
  } else if (s.humidity >= 75) {
    alerts.push({
      level: "warning",
      title: "High humidity",
      message: `Humidity is ${s.humidity}%.`,
    });

    equipment.fans[0] = true;
    equipment.fans[1] = true;
  }

  // AMMONIA
  if (s.ammonia >= sensorRanges.ammonia.critical) {
    alerts.push({
      level: "critical",
      title: "High ammonia",
      message: `Ammonia concentration is ${s.ammonia} ppm.`,
    });

    equipment.fans = [true, true, true];
  } else if (s.ammonia >= sensorRanges.ammonia.warning) {
    alerts.push({
      level: "warning",
      title: "Air quality warning",
      message: `Ammonia concentration is ${s.ammonia} ppm.`,
    });

    equipment.fans[0] = true;
  }

  // CO2
  if (s.co2 >= 4000) {
    alerts.push({
      level: "critical",
      title: "Critical CO₂ level",
      message: `CO₂ has reached ${s.co2} ppm.`,
    });

    equipment.fans = [true, true, true];
  } else if (s.co2 >= 2500) {
    alerts.push({
      level: "warning",
      title: "High CO₂",
      message: `CO₂ is currently ${s.co2} ppm.`,
    });

    equipment.fans[0] = true;
    equipment.fans[1] = true;
  }

  // WATER
  if (s.waterConsumption < 250) {
    alerts.push({
      level: "warning",
      title: "Low water consumption",
      message: "Water consumption is significantly below the normal baseline.",
    });
  }

  // FEED
  if (s.feedConsumption < 35) {
    alerts.push({
      level: "warning",
      title: "Low feed intake",
      message: "Feed consumption is below the recent baseline.",
    });
  }

  // ACTIVITY
  if (s.activity < 80) {
    alerts.push({
      level: "warning",
      title: "Flock activity anomaly",
      message: "Bird activity is below the expected baseline.",
    });
  }

  // NORMAL STATUS
  if (alerts.length === 0) {
    alerts.push({
      level: "info",
      title: "Farm operating normally",
      message: "All monitored systems are within expected ranges.",
    });
  }

  return {
    alerts,
    equipment,
  };
}