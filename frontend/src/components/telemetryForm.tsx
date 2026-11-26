import { useState } from "react";
import type { TelemetryCreate } from "../types/telemetry";

interface Props {
  onSubmit: (entry: TelemetryCreate) => Promise<void>;
}

export default function TelemetryForm({ onSubmit }: Props) {
  const [satelliteId, setSatelliteId] = useState("");
  const [timestamp, setTimestamp] = useState("");
  const [altitude, setAltitude] = useState("");
  const [velocity, setVelocity] = useState("");
  const [status, setStatus] = useState("healthy");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!satelliteId.trim()) {
      setError("Satellite ID is required.");
      return;
    }

    if (!timestamp || isNaN(Date.parse(timestamp))) {
      setError("A valid timestamp is required.");
      return;
    }

    if (Number(altitude) <= 0 || !altitude) {
      setError("Altitude must be greater than zero.");
      return;
    }

    if (Number(velocity) <= 0 || !velocity) {
      setError("Velocity must be greater than zero.");
      return;
    }

    const entry: TelemetryCreate = {
      satelliteId: satelliteId.trim(),
      timestamp: new Date(timestamp).toISOString(),
      altitude: Number(altitude),
      velocity: Number(velocity),
      status,
    };

    try {
      await onSubmit(entry);

      // Reset the form after successful submission.
      setSatelliteId("");
      setTimestamp("");
      setAltitude("");
      setVelocity("");
      setStatus("healthy");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit telemetry"
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="telemetry-form">
      <h2>Add Telemetry</h2>

      <div className="form-group">
        <label htmlFor="satelliteId">Satellite ID</label>
        <input
          id="satelliteId"
          value={satelliteId}
          onChange={(e) => setSatelliteId(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="timestamp">Timestamp</label>
        <input
          id="timestamp"
          type="datetime-local"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="altitude">Altitude (km)</label>
        <input
          id="altitude"
          type="number"
          min="0"
          step="any"
          value={altitude}
          onChange={(e) => setAltitude(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="velocity">Velocity (km/s)</label>
        <input
          id="velocity"
          type="number"
          min="0"
          step="any"
          value={velocity}
          onChange={(e) => setVelocity(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Health Status</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="healthy">Healthy</option>
          <option value="warning">Warning</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      {error && <p className="error-message">{error}</p>}

      <button type="submit">Add Entry</button>
    </form>
  );
}