import { useState } from "react";

function DeviceForm({ onAddDevice }) {
  const [form, setForm] = useState({
    deviceName: "",
    deviceType: "Router",
    ipAddress: "",
    location: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onAddDevice(form);

    setForm({
      deviceName: "",
      deviceType: "Router",
      ipAddress: "",
      location: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Network Device</h2>

      <input
        name="deviceName"
        placeholder="Device Name"
        value={form.deviceName}
        onChange={handleChange}
        required
      />

      <select
        name="deviceType"
        value={form.deviceType}
        onChange={handleChange}
      >
        <option>Router</option>
        <option>Switch</option>
        <option>Server</option>
        <option>Access Point</option>
        <option>Firewall</option>
      </select>

      <input
        name="ipAddress"
        placeholder="IP Address"
        value={form.ipAddress}
        onChange={handleChange}
        required
      />

      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Device</button>
    </form>
  );
}

export default DeviceForm;