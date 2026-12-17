
import { useState } from "react";

function ServerTable({ servers, onAdd, onDelete }) {
  const [hostname, setHostname] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      await onAdd({
        hostname: hostname.trim(),
        ip_address: ipAddress.trim(),
      });

      setHostname("");
      setIpAddress("");
      setMessage("Server added successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(serverId) {
    setMessage("");
    setError("");

    try {
      await onDelete(serverId);
      setMessage("Server deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="server-section">
      <h2>Server Inventory</h2>
      <p>Manage your registered infrastructure</p>

      <form className="server-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Server hostname"
          value={hostname}
          onChange={(event) => setHostname(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="IP address"
          value={ipAddress}
          onChange={(event) => setIpAddress(event.target.value)}
          required
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Adding..." : "Add Server"}
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="table-container">
        <table className="server-table">
          <thead>
            <tr>
              <th>Server Name</th>
              <th>IP Address</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {servers.map((server) => (
              <tr key={server.id}>
                <td>{server.hostname}</td>
                <td>{server.ip_address}</td>
                <td>{server.cpu}%</td>
                <td>{server.memory}%</td>
                <td>
                  <span
                    className={`server-status ${server.status.toLowerCase()}`}
                  >
                    {server.status}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(server.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {servers.length === 0 && (
              <tr>
                <td colSpan="6">No servers registered.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ServerTable;
