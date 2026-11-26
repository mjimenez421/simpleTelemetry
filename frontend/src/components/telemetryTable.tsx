import type { TelemetryEntry } from "../types/telemetry";

interface Props {
  entries: TelemetryEntry[];
  onDelete: (id: string) => void;
}

export default function TelemetryTable({ entries, onDelete }: Props) {
  if (entries.length === 0) {
    return <p className="empty-state">No telemetry data available.</p>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Satellite ID</th>
            <th>Timestamp</th>
            <th>Altitude (km)</th>
            <th>Velocity (km/s)</th>
            <th>Health Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.satelliteId}</td>
              <td>{new Date(entry.timestamp).toLocaleString()}</td>
              <td>{entry.altitude.toFixed(2)}</td>
              <td>{entry.velocity.toFixed(2)}</td>
              <td>
                <span
                  className={`status-badge ${entry.status.toLowerCase()}`}
                >
                  {entry.status}
                </span>
              </td>
              <td>
                <button
                  className="delete-button"
                  onClick={() => onDelete(entry.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}