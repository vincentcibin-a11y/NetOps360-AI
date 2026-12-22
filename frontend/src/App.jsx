import { useEffect, useState } from "react";
import DeviceForm from "./components/DeviceForm";
import DeviceList from "./components/DeviceList";
import SearchBar from "./components/SearchBar";
import { createDevice, deleteDevice, getDevices, updateDevice } from "./services/api";
import "./App.css";

function App() {
  const [devices, setDevices] = useState([]);
  const [query, setQuery] = useState("");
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

  const normalizedQuery = query.trim().toLowerCase();
  const filteredDevices = devices.filter((device) =>
    [device.deviceName, device.deviceType, device.ipAddress, device.location, device.status]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(normalizedQuery))
  );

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

        <SearchBar value={query} onChange={setQuery} />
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