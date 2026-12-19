import { useEffect, useState } from "react";
import DeviceForm from "../components/DeviceForm";
import DeviceTable from "../components/DeviceTable";
import {
  getDevices,
  addDevice,
  deleteDevice
} from "../services/deviceService";

function Dashboard() {
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState("");

  const loadDevices = async () => {
    try {
      const data = await getDevices();
      setDevices(data);
      setError("");
    } catch (err) {
      setError("Unable to load devices. Check your backend.");
    }
  };

  useEffect(() => {
    loadDevices();
  }, []);

  const handleAddDevice = async (device) => {
    try {
      await addDevice(device);
      await loadDevices();
    } catch (err) {
      alert("Unable to add device.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDevice(id);
      await loadDevices();
    } catch (err) {
      alert("Unable to delete device.");
    }
  };

  return (
    <div>
      <h1>NetOps360 AI Dashboard</h1>
      <p>Campus Network Management System</p>

      {error && <p>{error}</p>}

      <DeviceForm onAddDevice={handleAddDevice} />

      <DeviceTable
        devices={devices}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Dashboard;