import { useEffect, useState } from "react";

const emptyDevice = { deviceName: "", deviceType: "Router", ipAddress: "", location: "" };

function DeviceForm({ selectedDevice, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(emptyDevice);

  useEffect(() => {
    setForm(selectedDevice ? {
      deviceName: selectedDevice.deviceName || "",
      deviceType: selectedDevice.deviceType || "Router",
      ipAddress: selectedDevice.ipAddress || "",
      location: selectedDevice.location || ""
    } : emptyDevice);
  }, [selectedDevice]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => { event.preventDefault(); onSubmit(form); };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field"><label htmlFor="deviceName">Device name</label><input id="deviceName" name="deviceName" value={form.deviceName} onChange={handleChange} placeholder="Core-Router-01" minLength={2} maxLength={80} required /></div>
      <div className="field"><label htmlFor="deviceType">Type</label><select id="deviceType" name="deviceType" value={form.deviceType} onChange={handleChange}><option>Router</option><option>Switch</option><option>Server</option><option>Access Point</option><option>Firewall</option></select></div>
      <div className="field"><label htmlFor="ipAddress">IPv4 address</label><input id="ipAddress" name="ipAddress" type="text" inputMode="numeric" pattern="^([0-9]{1,3}\.){3}[0-9]{1,3}$" value={form.ipAddress} onChange={handleChange} placeholder="192.168.1.10" required /></div>
      <div className="field"><label htmlFor="location">Location</label><input id="location" name="location" value={form.location} onChange={handleChange} placeholder="Building A" maxLength={100} required /></div>
      <div className="form-actions">
        <button className="primary-button" type="submit" disabled={saving}>{saving ? "Saving..." : selectedDevice ? "Update device" : "Add device"}</button>
        <button className="secondary-button" type="button" onClick={onCancel} disabled={saving}>Cancel</button>
      </div>
    </form>
  );
}

export default DeviceForm;
