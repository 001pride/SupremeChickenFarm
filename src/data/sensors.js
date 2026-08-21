export const defaultSensors = {
  temperature: 26,
  humidity: 65,
  ammonia: 10,
  co2: 1000,
  waterConsumption: 300,
  feedConsumption: 40,
  activity: 100,
  tankLevel: 78,
  feedLevel: 420,
};

export const sensorRanges = {
  temperature: {
    warning: 30,
    critical: 34,
  },

  humidity: {
    warning: 75,
    critical: 85,
  },

  ammonia: {
    warning: 20,
    critical: 25,
  },

  co2: {
    warning: 2500,
    critical: 4000,
  },

  waterConsumption: {
    minimum: 250,
  },

  feedConsumption: {
    minimum: 35,
  },

  activity: {
    minimum: 80,
  },
};