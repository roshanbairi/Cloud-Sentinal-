import { useState, useEffect } from "react";
import ServerTable from "./components/ServerTable";
import {
  fetchMetrics,
  fetchServers,
  addServer,
  deleteServer,
} from "./services/api";

import ServerTable from "./components/ServerTable";
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MetricCard from "./components/MetricCard";
import { fetchMetrics, fetchServers } from "./services/api";

import "./App.css";

function App() {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [servers, setServers] = useState([]);

const [metrics, setMetrics] = useState([]);
const [servers, setServers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

async function loadDashboard() {
  try {
    setError("");

    const [metricsData, serverData] = await Promise.all([
      fetchMetrics(),
      fetchServers(),
    ]);

    setMetrics([
      {
        id: 1,
        title: "CPU Usage",
        value: metricsData.cpu_usage,
        unit: "%",
      },
      {
        id: 2,
        title: "Memory Usage",
        value: metricsData.memory_usage,
        unit: "%",
      },
      {
        id: 3,
        title: "Disk Usage",
        value: metricsData.disk_usage,
        unit: "%",
      },
      {
        id: 4,
        title: "Active Servers",
        value: metricsData.active_servers,
        unit: "",
      },
    ]);

    setServers(serverData);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  loadDashboard();
}, []);

async function handleAddServer(server) {
  await addServer(server);
  await loadDashboard();
}

async function handleDeleteServer(serverId) {
  await deleteServer(serverId);
  await loadDashboard();
}

  useEffect(() => {
    async function loadMetrics() {
      try {
        const data = await fetchMetrics();
        const serverData = await fetchServers();
        setServers(serverData);


        setMetrics([
          {
            id: 1,
            title: "CPU Usage",
            value: data.cpu_usage,
            unit: "%",
            status: data.cpu_usage > 75 ? "Warning" : "Normal",
          },
          {
            id: 2,
            title: "Memory Usage",
            value: data.memory_usage,
            unit: "%",
            status: data.memory_usage > 75 ? "Warning" : "Normal",
          },
          {
            id: 3,
            title: "Disk Usage",
            value: data.disk_usage,
            unit: "%",
            status: data.disk_usage > 75 ? "Warning" : "Normal",
          },
          {
            id: 4,
            title: "Active Servers",
            value: data.active_servers,
            unit: "",
            status: "Servers reported by API",
          },
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMetrics();
  }, []);

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">

{loading && <p>Loading dashboard...</p>}

{error && <p className="error-message">{error}</p>}

{!loading && !error && (
  <>
    <section className="metrics-grid">
      {metrics.map((metric) => (
        <MetricCard key={metric.id} {...metric} />
      ))}
    </section>

    <ServerTable
      servers={servers}
      onAdd={handleAddServer}
      onDelete={handleDeleteServer}
    />
  </>
)}

        <Header />

        {loading && <p>Loading monitoring metrics...</p>}

        {error && <p>Backend error: {error}</p>}

        {!loading && !error && (
          <>
            <section className="metrics-grid">
              {metrics.map((metric) => (
                <MetricCard key={metric.id} {...metric} />
              ))}
            </section>

            <ServerTable servers={servers} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
