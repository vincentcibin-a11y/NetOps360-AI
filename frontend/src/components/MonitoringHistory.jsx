function MonitoringHistory({ device, history, loading, error, onClose }) {
  return (
    <section className="history-panel" aria-labelledby="history-title">
      <div className="history-header">
        <div>
          <h2 id="history-title">Monitoring History</h2>
          <p>{device.deviceName} ({device.ipAddress})</p>
        </div>
        <button className="secondary-button" type="button" onClick={onClose}>
          Close
        </button>
      </div>

      {loading && (
        <div className="history-message" role="status">
          Loading monitoring history...
        </div>
      )}

      {!loading && error && (
        <div className="history-message history-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && history.length === 0 && (
        <div className="history-message">
          No monitoring history is available for this device. Run a check to create the first record.
        </div>
      )}

      {!loading && !error && history.length > 0 && (
        <div className="table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Response time</th>
                <th>Checked at</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record._id}>
                  <td>
                    <span className={`status-badge ${(record.status || "unknown").toLowerCase()}`}>
                      {record.status || "Unknown"}
                    </span>
                  </td>
                  <td>
                    {typeof record.responseTime === "number"
                      ? `${record.responseTime} ms`
                      : "N/A"}
                  </td>
                  <td>
                    {record.createdAt
                      ? new Date(record.createdAt).toLocaleString()
                      : "Unknown"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default MonitoringHistory;