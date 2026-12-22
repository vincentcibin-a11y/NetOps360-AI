import { useState } from "react";
const [search, setSearch] = useState("");
const [filterType, setFilterType] = useState("All");
const [filterStatus, setFilterStatus] = useState("All");

<div className="filter-bar">
  <input
    type="text"
    placeholder="Search name, IP or location..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <select
    value={filterType}
    onChange={(e) => setFilterType(e.target.value)}
  >
    <option value="All">All device types</option>
    <option value="Router">Router</option>
    <option value="Switch">Switch</option>
    <option value="Server">Server</option>
    <option value="Access Point">Access Point</option>
    <option value="Firewall">Firewall</option>
  </select>
<DeviceTable
  devices={filteredDevices}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>
  <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option value="All">All statuses</option>
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
    <option value="Unknown">Unknown</option>
  </select>
</div>

const filteredDevices = devices.filter((device) => {
  const matchesSearch =
    device.deviceName.toLowerCase().includes(search.toLowerCase()) ||
    device.ipAddress.includes(search) ||
    device.location.toLowerCase().includes(search.toLowerCase());

  const matchesType =
    filterType === "All" || device.deviceType === filterType;

  const matchesStatus =
    filterStatus === "All" || device.status === filterStatus;

  return matchesSearch && matchesType && matchesStatus;
});

const handleEdit = async (device) => {
  const newName = window.prompt(
    "Enter updated device name:",
    device.deviceName
  );

  if (newName === null || !newName.trim()) return;

  try {
    await updateDevice(device._id, {
      deviceName: newName.trim()
    });

    await loadDevices();
  } catch (error) {
    setError("Unable to update device.");
  }
};
<button
  type="button"
  className="secondary-button"
  onClick={() => onEdit(device)}
>
  Edit
</button>
