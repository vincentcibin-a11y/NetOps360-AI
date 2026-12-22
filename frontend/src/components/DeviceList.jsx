function DeviceList({ devices, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="empty-state">Loading devices...</div>;
  }

  if (!devices.length) {
    return <div className="empty-state">No devices match the current view.</div>;
  }

  return (
    <div className="table-wrap">
      <table className="device-table">
        <thead>
          <tr>
            <th>Device name</th>
            <th>Type</th>
            <th>IP address</th>
            <th>Location</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device) => (
            <tr key={device._id}>
              <td><strong>{device.deviceName}</strong></td>
              <td>{device.deviceType}</td>
              <td>{device.ipAddress}</td>
              <td>{device.location}</td>
              <td>
                <span className={`status-badge ${(device.status || "unknown").toLowerCase()}`}>
                  {device.status || "Unknown"}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button className="icon-button" type="button" onClick={() => onEdit(device)}>Edit</button>
                  <button className="icon-button danger" type="button" onClick={() => onDelete(device)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeviceList;
