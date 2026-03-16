import React, { useState, useEffect } from "react";
import { sendCommand, getDevices } from "../services/api";

function SendCommand() {
  const [devices, setDevices] = useState([]);
  const [formData, setFormData] = useState({ deviceId: "", command: "" });
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    getDevices()
      .then(res => setDevices(res.data))
      .catch(() => setDevices([]));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePreset = (cmd) => {
    setFormData({ ...formData, command: cmd });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.deviceId || !formData.command.trim()) {
      setMessage("Please fill in all fields.");
      setIsSuccess(false);
      return;
    }
    try {
      await sendCommand(formData);
      setMessage(`✅ Command "${formData.command}" sent successfully!`);
      setIsSuccess(true);
      setFormData({ deviceId: "", command: "" });
    } catch (err) {
      setMessage("❌ Failed to send command.");
      setIsSuccess(false);
    }
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="container mt-4">
      <h2>Send Command</h2>

      {message && (
        <div className={`alert ${isSuccess ? "alert-success" : "alert-danger"}`}>
          {message}
        </div>
      )}

      <div className="card p-3 shadow-sm" style={{ maxWidth: "500px" }}>
        <form onSubmit={handleSubmit}>

          {/* Device Dropdown - using camelCase to match .NET JSON response */}
          <div className="mb-3">
            <label className="form-label">Select Device</label>
            <select
              className="form-control"
              name="deviceId"
              value={formData.deviceId}
              onChange={handleChange}
            >
              <option value="">-- Select a Device --</option>
              {devices.map(d => (
                <option key={d.deviceId} value={d.deviceId}>
                  {d.deviceName} — {d.location}
                </option>
              ))}
            </select>
          </div>

          {/* Preset Command Buttons */}
          <div className="mb-2">
            <label className="form-label">Quick Commands</label>
            <div className="d-flex gap-2 flex-wrap">
              <button type="button" className="btn btn-success btn-sm" onClick={() => handlePreset("START")}>▶ START</button>
              <button type="button" className="btn btn-warning btn-sm" onClick={() => handlePreset("RESTART")}>🔄 RESTART</button>
              <button type="button" className="btn btn-danger btn-sm"  onClick={() => handlePreset("SHUTDOWN")}>⏹ SHUTDOWN</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => handlePreset("STOP")}>🛑 STOP</button>
            </div>
          </div>

          {/* Command Input */}
          <div className="mb-3">
            <label className="form-label">Command</label>
            <input
              type="text"
              className="form-control"
              name="command"
              placeholder="e.g. RESTART"
              value={formData.command}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-danger w-100">
            Send Command
          </button>

        </form>
      </div>
    </div>
  );
}

export default SendCommand;