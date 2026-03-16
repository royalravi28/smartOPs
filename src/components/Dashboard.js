import React, { useEffect, useState } from "react";
import { getDevices, addDevice } from "../services/api"; // ✅ correct path

function Dashboard() {
  const [devices, setDevices]   = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [message, setMessage]   = useState("");
  const [formData, setFormData] = useState({
    deviceName: "",
    location: "",
    status: "Online",
  });

  const loadDevices = async () => {
    try {
      const res = await getDevices();
      setDevices(res.data);
      setError("");
    } catch (err) {
      setError("Cannot connect to server. Make sure SmartOpsAPI is running in Visual Studio.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevices();
    const interval = setInterval(() => { loadDevices(); }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.deviceName.trim() || !formData.location.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }
    try {
      await addDevice(formData);
      setMessage("Device added successfully!");
      setFormData({ deviceName: "", location: "", status: "Online" });
      setShowForm(false);
      loadDevices();
    } catch (err) {
      setMessage("Failed to add device. Check your backend connection.");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>SmartOps Device Dashboard</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Device"}
        </button>
      </div>

      {error && (
        <div className="alert alert-warning">
          <strong>Connection Error</strong><br />{error}
        </div>
      )}

      {message && (
        <div className={`alert ${message.includes("success") ? "alert-success" : "alert-danger"}`}>
          {message}
        </div>
      )}

      {showForm && (
        <div className="card mb-4 p-3 shadow-sm">
          <h5 className="mb-3">Register New Device</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Device Name</label>
              <input type="text" className="form-control" name="deviceName"
                placeholder="e.g. Boiler-2" value={formData.deviceName} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Location</label>
              <input type="text" className="form-control" name="location"
                placeholder="e.g. Plant B" value={formData.location} onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                <option value="Online">🟢 Online</option>
                <option value="Offline">🔴 Offline</option>
                <option value="Warning">🟡 Warning</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success me-2">Save Device</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
          </form>
        </div>
      )}

      {loading && <div className="text-center text-muted py-4">Loading devices...</div>}

      {!loading && (
        <table className="table table-bordered">
          <thead>
            <tr><th>ID</th><th>Device</th><th>Location</th><th>Status</th></tr>
          </thead>
          <tbody>
            {devices.length === 0 ? (
              <tr><td colSpan="4" className="text-center text-muted">No devices found. Click "+ Add Device" to register one.</td></tr>
            ) : (
              devices.map((d) => (
                <tr key={d.deviceId}>
                  <td>{d.deviceId}</td>
                  <td>{d.deviceName}</td>
                  <td>{d.location}</td>
                  <td>
                    {d.status === "Online" ? "🟢 Online" : d.status === "Warning" ? "🟡 Warning" : "🔴 Offline"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default Dashboard;