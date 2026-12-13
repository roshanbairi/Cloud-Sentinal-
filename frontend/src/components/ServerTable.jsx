
function ServerTable({ servers }) {
  return (
    <section className="server-section">
      <h2>Server Inventory</h2>
      <p>Monitor your registered infrastructure</p>

      <div className="table-container">
        <table className="server-table">
          <thead>
            <tr>
              <th>Server Name</th>
              <th>IP Address</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Status</th>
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
                  <span className={`server-status ${server.status.toLowerCase()}`}>
                    {server.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ServerTable;
