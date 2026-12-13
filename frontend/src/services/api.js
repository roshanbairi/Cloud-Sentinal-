
const API_BASE_URL = "http://127.0.0.1:8000";

export async function fetchMetrics() {
  const response = await fetch(`${API_BASE_URL}/api/metrics`);

  if (!response.ok) {
    throw new Error("Failed to fetch monitoring metrics");
  }

  return response.json();
}

export async function fetchServers() {
  const response = await fetch(`${API_BASE_URL}/api/servers`);

  if (!response.ok) {
    throw new Error("Failed to fetch server information");
  }

  return response.json();
}
