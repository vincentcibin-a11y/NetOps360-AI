function DeviceTable({ devices, onDelete }) {
  return (
    <div>
      <h2>Network Devices</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>IP Address</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {devices.map((device) => (
            <tr key={device._id}>
              <td>{device.deviceName}</td>
              <td>{device.deviceType}</td>
              <td>{device.ipAddress}</td>
              <td>{device.location}</td>
              <td>{device.status}</td>
              <td>
                <button onClick={() => onDelete(device._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeviceTable;