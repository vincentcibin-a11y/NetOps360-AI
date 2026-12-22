import { useEffect, useState } from "react";
import DeviceForm from "./components/DeviceForm";
import DeviceList from "./components/DeviceList";
import { createDevice, deleteDevice, getDevices, updateDevice } from "./services/api";
import "./App.css";

function App() {
  const [devices, setDevices] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadDevices = async () => {
    setLoading(true);
    setError("");
    try {
      setDevices(await getDevices());
    } catch {
      setError("Unable to load devices. Confirm that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevices();
  }, []);

  const handleSubmit = async (device) => {
    setSaving(true);
    setError("");
    try {
      if (selectedDevice) {
        await updateDevice(selectedDevice._id, device);
      } else {
        await createDevice(device);
      }
      setSelectedDevice(null);
      setShowForm(false);
      await loadDevices();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save the device.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (device) => {
    setSelectedDevice(device);
    setShowForm(true);
  };

  const handleDelete = async (device) => {
    if (!window.confirm(`Delete ${device.deviceName}?`)) return;
    setError("");
    try {
      await deleteDevice(device._id);
      await loadDevices();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete the device.");
    }
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      !normalizedSearch ||
      [device.deviceName, device.ipAddress, device.location]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedSearch));
    const matchesType =
      filterType === "All" || device.deviceType === filterType;
    const matchesStatus =
      filterStatus === "All" || (device.status || "Unknown") === filterStatus;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <span className="brand-mark" aria-hidden="true">N</span>
          <div>
            <h1>NetOps360 AI</h1>
            <p>Campus Network Management</p>
          </div>
        </div>
      </header>

      <section className="device-section">
        <div className="section-heading">
          <div>
            <h2>Network Devices</h2>
            <p>{devices.length} device{devices.length === 1 ? "" : "s"} registered</p>
          </div>
          <button
            className="primary-button"
            type="button"
            onClick={() => {
              setSelectedDevice(null);
              setShowForm((current) => !current);
            }}
          >
            {showForm ? "Close form" : "+ Add device"}
          </button>
        </div>

        {error && <div className="error-banner" role="alert">{error}</div>}

        {showForm && (
          <DeviceForm
            selectedDevice={selectedDevice}
            onSubmit={handleSubmit}
            onCancel={() => {
              setSelectedDevice(null);
              setShowForm(false);
            }}
            saving={saving}
          />
        )}

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search name, IP or location..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <select
            value={filterType}
            onChange={(event) => setFilterType(event.target.value)}
          >
            <option value="All">All device types</option>
            <option value="Router">Router</option>
            <option value="Switch">Switch</option>
            <option value="Server">Server</option>
            <option value="Access Point">Access Point</option>
            <option value="Firewall">Firewall</option>
          </select>
          <select
            value={filterStatus}
            onChange={(event) => setFilterStatus(event.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Unknown">Unknown</option>
          </select>
        </div>
        <DeviceList
          devices={filteredDevices}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

export default App;