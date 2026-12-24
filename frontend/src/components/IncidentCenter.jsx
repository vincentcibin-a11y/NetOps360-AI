import { useCallback, useEffect, useState } from "react";
import { createIncident, getIncidents, updateIncidentStatus } from "../services/api";

function IncidentCenter({ devices }) {
  const [incidents, setIncidents] = useState([]);
  const [deviceId, setDeviceId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("Medium");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setIncidents(await getIncidents());
      setError("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load incidents.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getIncidents()
      .then((records) => {
        if (active) setIncidents(records);
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || "Unable to load incidents.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await createIncident({ deviceId, title, description, severity });
      setTitle("");
      setDescription("");
      setSeverity("Medium");
      setNotice("Incident recorded with the latest available monitoring evidence.");
      await refresh();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create incident.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (incident, status) => {
    setError("");
    try {
      await updateIncidentStatus(incident._id, status);
      setNotice(`Incident status updated to ${status}.`);
      await refresh();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update incident status.");
    }
  };

  return (
    <section className="incident-panel" aria-labelledby="incident-title">
      <div className="incident-heading">
        <div>
          <h2 id="incident-title">Incident Management & Diagnostic Assistant</h2>
          <p>Record incidents and review rule-based guidance from stored monitoring evidence.</p>
        </div>
        <button className="secondary-button" type="button" onClick={refresh} disabled={loading}>Refresh</button>
      </div>

      {error && <div className="error-banner" role="alert">{error}</div>}
      {notice && <div className="notice-banner" role="status">{notice}</div>}

      <form className="incident-form" onSubmit={handleCreate}>
        <div className="field">
          <label htmlFor="incident-device">Device</label>
          <select id="incident-device" value={deviceId} onChange={(event) => setDeviceId(event.target.value)} required>
            <option value="">Select a registered device</option>
            {devices.map((device) => <option key={device._id} value={device._id}>{device.deviceName} — {device.ipAddress}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="incident-title-input">Incident title</label>
          <input id="incident-title-input" value={title} onChange={(event) => setTitle(event.target.value)} minLength={5} maxLength={120} placeholder="Example: Lab server unreachable" required />
        </div>
        <div className="field">
          <label htmlFor="incident-severity">Severity</label>
          <select id="incident-severity" value={severity} onChange={(event) => setSeverity(event.target.value)}>
            <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
          </select>
        </div>
        <div className="field incident-description">
          <label htmlFor="incident-description">Description</label>
          <input id="incident-description" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={1000} placeholder="Describe what was observed (optional)" />
        </div>
        <div className="incident-submit">
          <button className="primary-button" type="submit" disabled={saving || !devices.length}>{saving ? "Recording..." : "Record incident"}</button>
        </div>
      </form>

      <div className="incident-list">
        {loading && <div className="history-message" role="status">Loading incidents...</div>}
        {!loading && incidents.length === 0 && <div className="history-message">No incidents recorded yet. Run a device check and record an incident to begin.</div>}
        {!loading && incidents.map((incident) => (
          <article className="incident-card" key={incident._id}>
            <div className="incident-card-top">
              <div>
                <h3>{incident.title}</h3>
                <p>{incident.device?.deviceName || "Unknown device"} · {incident.evidence?.ipAddress || incident.device?.ipAddress || "No IP"}</p>
              </div>
              <div className="incident-tags">
                <span className={`severity-tag ${incident.severity.toLowerCase()}`}>{incident.severity}</span>
                <span className="incident-status">{incident.status}</span>
              </div>
            </div>
            {incident.description && <p className="incident-description-text">{incident.description}</p>}
            <div className="diagnosis-box">
              <strong>Diagnostic summary (rule-based)</strong>
              <p>{incident.diagnosis.summary}</p>
              <strong>Suggested next step</strong>
              <p>{incident.diagnosis.recommendation}</p>
              <small>Evidence: {incident.diagnosis.basis}</small>
              <small>Observed status: {incident.evidence.observedStatus} · Response: {incident.evidence.responseTime == null ? "N/A" : `${incident.evidence.responseTime} ms`}</small>
            </div>
            <div className="incident-footer">
              <small>Created {new Date(incident.createdAt).toLocaleString()}</small>
              <label>
                <span className="sr-only">Incident status</span>
                <select aria-label={`Update status for ${incident.title}`} value={incident.status} onChange={(event) => handleStatus(incident, event.target.value)}>
                  <option>Open</option><option>Investigating</option><option>Resolved</option>
                </select>
              </label>
            </div>
          </article>
        ))}
      </div>
      <p className="diagnostic-disclaimer">This is deterministic, rule-based guidance—not an autonomous AI agent or a confirmed root-cause analysis. Verify findings in the authorised lab before acting.</p>
    </section>
  );
}

export default IncidentCenter;
