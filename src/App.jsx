import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import ManagerLogin from "./pages/ManagerLogin";

import { farm } from "./data/farm";
import {
  defaultSensors,
  sensorRanges,
} from "./data/sensors";
import { batches } from "./data/batches";
import { feed } from "./data/feed";
import { water } from "./data/water";
import { health } from "./data/health";
import { finance } from "./data/finance";

import { evaluateFarm } from "./simulation/simulator";
import { scenarios } from "./data/scenarios";

import Dashboard from "./pages/Dashboard";
import Houses from "./pages/Houses";
import Sensors from "./pages/Sensors";
import Controls from "./pages/Controls";
import Alerts from "./pages/Alerts";
import Feed from "./pages/Feed";
import Water from "./pages/Water";
import Health from "./pages/Health";
import Cameras from "./pages/Cameras";
import Analytics from "./pages/Analytics";
import Batches from "./pages/Batches";
import Records from "./pages/Records";
import Finance from "./pages/Finance";
import Simulation from "./pages/Simulation";
import Orders from "./pages/Orders";

import { ClientProvider } from "./client/ClientContext";
import ClientLayout from "./client/ClientLayout";
import ClientHome from "./client/pages/ClientHome";
import ClientAbout from "./client/pages/ClientAbout";
import ClientOrder from "./client/pages/ClientOrder";
import ClientOrderConfirmation from "./client/pages/ClientOrderConfirmation";

const FarmContext = createContext(null);

export function useFarm() {
  const context = useContext(FarmContext);

  if (!context) {
    throw new Error("useFarm must be used inside FarmContext");
  }

  return context;
}

const STORAGE_KEY = "supreme-chicken-farm-poc";

const initialState = {
  farm,

  sensors: {
  ...defaultSensors,
},

  sensorRanges,

  batch: batches[0],

  feed,
  water,
  health,
  finance,

  equipment: {
    fans: [false, false, false],
    cooling: false,
  },

  alerts: [
    {
      level: "info",
      title: "Farm operating normally",
      message: "All monitored systems are within expected ranges.",
    },
  ],
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      return {
        ...initialState,
        ...parsed,

        sensors: {
          ...initialState.sensors,
          ...(parsed.sensors || {}),
        },

        equipment: {
          ...initialState.equipment,
          ...(parsed.equipment || {}),
        },
      };
    }
  } catch (error) {
    console.error("Failed to load farm state:", error);
  }

  return initialState;
}

export default function App() {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  }, [state]);

  function applySensorData(sensorChanges) {
    setState((previous) => {
      const sensors = {
        ...previous.sensors,
        ...sensorChanges,
      };

      const result = evaluateFarm({
        ...previous,
        sensors,
      });

      return {
        ...previous,
        sensors,
        equipment: result.equipment,
        alerts: result.alerts,
      };
    });
  }

  function runScenario(name) {
  const scenario =
    scenarios[name] ||
    scenarios[name.toLowerCase()] ||
    Object.entries(scenarios).find(
      ([key]) =>
        key.toLowerCase() === name.toLowerCase()
    )?.[1];

  if (!scenario) {
    console.error(
      `Scenario "${name}" does not exist.`,
      scenarios
    );
    return;
  }

  applySensorData(scenario.patch);
}

  function inject(sensorData) {
    applySensorData(sensorData);
  }

  function resetFarm() {
    localStorage.removeItem(STORAGE_KEY);
    setState(initialState);
  }

  const contextValue = useMemo(
    () => ({
      state,
      setState,
      runScenario,
      inject,
      resetFarm,
    }),
    [state]
  );

  return (
    <FarmContext.Provider value={contextValue}>
    <ClientProvider>
      <Routes>

        <Route path="/manager/login" element={<ManagerLogin />} />

        <Route
          path="/manager"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >

          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="orders"
            element={<Orders />}
          />

          <Route
            path="houses"
            element={<Houses />}
          />

          <Route
            path="sensors"
            element={<Sensors />}
          />

          <Route
            path="controls"
            element={<Controls />}
          />

          <Route
            path="alerts"
            element={<Alerts />}
          />

          <Route
            path="feed"
            element={<Feed />}
          />

          <Route
            path="water"
            element={<Water />}
          />

          <Route
            path="health"
            element={<Health />}
          />

          <Route
            path="cameras"
            element={<Cameras />}
          />

          <Route
            path="analytics"
            element={<Analytics />}
          />

          <Route
            path="batches"
            element={<Batches />}
          />

          <Route
            path="records"
            element={<Records />}
          />

          <Route
            path="finance"
            element={<Finance />}
          />

          <Route
            path="simulation"
            element={<Simulation />}
          />

        </Route>

        <Route element={<ClientLayout />}>

          <Route
            path="/"
            element={<ClientHome />}
          />

          <Route
            path="about"
            element={<ClientAbout />}
          />

          <Route
            path="order"
            element={<ClientOrder />}
          />

          <Route
            path="order/confirmation"
            element={<ClientOrderConfirmation />}
          />

        </Route>

      </Routes>
    </ClientProvider>
    </FarmContext.Provider>
  );
}