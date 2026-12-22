import { useEffect, useState } from "react";

const emptyDevice = {
  deviceName: "",
  deviceType: "Router",
  ipAddress: "",
  location: "",
  status: "Unknown"
};

function DeviceForm({ selectedDevice, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(emptyDevice);

  useEffect(() => {
    setForm(selectedDevice ? { ...emptyDevice, ...selectedDevice } : emptyDevice);
  }, [selectedDevice]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="deviceName">Device name</label>
        <input id="deviceName" name="deviceName" value={form.deviceName} onChange={handleChange} placeholder="Core-Router-01" required />
      </div>
      <div className="field">
        <label htmlFor="deviceType">Type</label>
        <select id="deviceType" name="deviceType" value={form.deviceType} onChange={handleChange}>
          <option>Router</option>
          <option>Switch</option>
          <option>Server</option>
          <option>Access Point</option>
          <option>Firewall</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="ipAddress">IP address</label>
        <input id="ipAddress" name="ipAddress" value={form.ipAddress} onChange={handleChange} placeholder="192.168.1.10" required />
      </div>
      <div className="field">
        <label htmlFor="location">Location</label>
        <input id="location" name="location" value={form.location} onChange={handleChange} placeholder="Building A" required />
      </div>
      <div className="field">
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option>Online</option>
          <option>Offline</option>
          <option>Unknown</option>
        </select>
      </div>
      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={saving}>
          {saving ? "Saving..." : selectedDevice ? "Update device" : "Add device"}
        </button>
        {selectedDevice && (
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default DeviceForm;