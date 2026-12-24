import { useEffect, useState } from "react";
import DeviceForm from "./components/DeviceForm";
import DeviceList from "./components/DeviceList";
import MonitoringHistory from "./components/MonitoringHistory";
import IncidentCenter from "./components/IncidentCenter";
import { createDevice, deleteDevice, getDevices, getMonitoringHistory, monitorDevice, updateDevice } from "./services/api";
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
  const [monitoringId, setMonitoringId] = useState("");
  const [historyDevice, setHistoryDevice] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const loadDevices = async () => {
    setLoading(true);
    try { setDevices(await getDevices()); setError(""); }
    catch { setError("Unable to load devices. Confirm that the backend and MongoDB are running."); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    let active = true;
    getDevices()
      .then((nextDevices) => {
        if (active) {
          setDevices(nextDevices);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load devices. Confirm that the backend and MongoDB are running.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (device) => {
    setSaving(true); setError(""); setNotice("");
    try {
      if (selectedDevice) await updateDevice(selectedDevice._id, device);
      else await createDevice(device);
      setSelectedDevice(null); setShowForm(false); setNotice("Device details saved.");
      await loadDevices();
    } catch (requestError) { setError(requestError.response?.data?.message || "Unable to save the device."); }
    finally { setSaving(false); }
  };

  const handleEdit = (device) => { setSelectedDevice(device); setShowForm(true); setNotice(""); };

  const handleDelete = async (device) => {
    if (!window.confirm(`Delete ${device.deviceName}?`)) return;
    setError(""); setNotice("");
    try { await deleteDevice(device._id); setNotice("Device deleted."); await loadDevices(); }
    catch (requestError) { setError(requestError.response?.data?.message || "Unable to delete the device."); }
  };

  const handleMonitor = async (device) => {
    setMonitoringId(device._id); setError(""); setNotice("");
    try {
      const result = await monitorDevice(device._id);
      if (result.status === "Online") setNotice(`${device.deviceName} is reachable (${result.responseTime ?? "—"} ms).`);
      else if (result.status === "Offline") setNotice(`${device.deviceName} did not respond to the ICMP check.`);
      else setNotice(result.error || "The monitoring result is inconclusive.");
      await loadDevices();
    } catch (requestError) { setError(requestError.response?.data?.message || "Monitoring request failed."); }
    finally { setMonitoringId(""); }
  };

  const handleViewHistory = async (device) => {
    setHistoryDevice(device);
    setHistoryLoading(true);
    setHistory([]);
    setHistoryError("");
    try {
      setHistory(await getMonitoringHistory(device._id));
    } catch (requestError) {
      setHistoryError(requestError.response?.data?.message || "Unable to load monitoring history.");
    } finally {
      setHistoryLoading(false);
    }
  };

  const normalizedSearch = search.trim().toLowerCase();
  const filteredDevices = devices.filter((device) => {
    const matchesSearch = !normalizedSearch || [device.deviceName, device.ipAddress, device.location].filter(Boolean).some((value) => value.toLowerCase().includes(normalizedSearch));
    const matchesType = filterType === "All" || device.deviceType === filterType;
    const matchesStatus = filterStatus === "All" || (device.status || "Unknown") === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });
  const onlineCount = devices.filter((device) => device.status === "Online").length;
  const offlineCount = devices.filter((device) => device.status === "Offline").length;
  const unknownCount = devices.length - onlineCount - offlineCount;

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
        <span className="environment-label"><span />Lab environment</span>
      </header>
      <section className="device-section">
        <div className="section-heading"><div><h2>Network Devices</h2><p>{devices.length} device{devices.length === 1 ? "" : "s"} registered</p></div>
          <button className="primary-button" type="button" onClick={() => { setSelectedDevice(null); setShowForm((current) => !current); setNotice(""); }}>{showForm ? "Close form" : "+ Add device"}</button>
        </div>
        {error && <div className="error-banner" role="alert">{error}</div>}
        {notice && <div className="notice-banner" role="status">{notice}</div>}
        {showForm && <DeviceForm key={selectedDevice?._id || "new-device"} selectedDevice={selectedDevice} onSubmit={handleSubmit} onCancel={() => { setSelectedDevice(null); setShowForm(false); }} saving={saving} />}
        <div className="stats-grid" aria-label="Network device summary">
          <article className="stat-card"><div className="stat-icon total" aria-hidden="true">N</div><div><p>Total devices</p><strong>{devices.length}</strong></div></article>
          <article className="stat-card"><div className="stat-icon online" aria-hidden="true">O</div><div><p>Online</p><strong>{onlineCount}</strong></div></article>
          <article className="stat-card"><div className="stat-icon offline" aria-hidden="true">X</div><div><p>Offline</p><strong>{offlineCount}</strong></div></article>
          <article className="stat-card"><div className="stat-icon unknown" aria-hidden="true">?</div><div><p>Unknown</p><strong>{unknownCount}</strong></div></article>
        </div>
        <div className="device-panel">
          <div className="panel-header">
            <div><h2>Device inventory</h2><p>{filteredDevices.length} shown</p></div>
            <span className="live-indicator"><span />Live status</span>
          </div>
          <div className="filter-bar">
            <input type="search" aria-label="Search devices" placeholder="Search name, IP or location..." value={search} onChange={(event) => setSearch(event.target.value)} />
            <select aria-label="Filter by device type" value={filterType} onChange={(event) => setFilterType(event.target.value)}><option value="All">All device types</option><option value="Router">Router</option><option value="Switch">Switch</option><option value="Server">Server</option><option value="Access Point">Access Point</option><option value="Firewall">Firewall</option></select>
            <select aria-label="Filter by status" value={filterStatus} onChange={(event) => setFilterStatus(event.target.value)}><option value="All">All statuses</option><option value="Online">Online</option><option value="Offline">Offline</option><option value="Unknown">Unknown</option></select>
          </div>
          <DeviceList devices={filteredDevices} loading={loading} monitoringId={monitoringId} historyId={historyLoading ? historyDevice?._id : ""} onMonitor={handleMonitor} onViewHistory={handleViewHistory} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
        {historyDevice && (
          <MonitoringHistory
            device={historyDevice}
            history={history}
            loading={historyLoading}
            error={historyError}
            onClose={() => {
              setHistoryDevice(null);
              setHistory([]);
              setHistoryError("");
            }}
          />
        )}
        <IncidentCenter devices={devices} />
      </section>
    </main>
  );
}

export default App;
