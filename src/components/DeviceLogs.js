import React, { useEffect, useState } from "react";
import { getLogs } from  "../services/api"; // ✅ correct path

function DeviceLogs() {
  const [logs, setLogs]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState("");

  const loadLogs = async () => {
    try {
      const res = await getLogs();
      setLogs(res.data);
      setError("");
    } catch (err) {
      setError("Cannot load logs. Make sure SmartOpsAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
    const interval = setInterval(() => { loadLogs(); }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Device Logs</h2>

      {error && <div className="alert alert-warning">{error}</div>}
      {loading && <div className="text-center text-muted py-4">Loading logs...</div>}

      {!loading && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Device ID</th>
              <th>Message</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr><td colSpan="4" className="text-center text-muted">No logs found.</td></tr>
            ) : (
              logs.map((log) => (
                <tr key={log.logId}>
                  <td>{log.logId}</td>
                  <td>{log.deviceId}</td>
                  <td>{log.message}</td>
                  <td>{new Date(log.timestamp).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DeviceLogs;