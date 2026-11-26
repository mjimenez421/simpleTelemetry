import { useEffect, useState } from "react";

import TelemetryTable from "./components/telemetryTable";
import TelemetryForm from "./components/telemetryForm";
import TelemetryFilters from "./components/telemetryFilters";

import {
  getTelemetry,
  createTelemetry,
  deleteTelemetry,
} from "./services/telemetryApi";

import type { TelemetryEntry, TelemetryCreate } from "./types/telemetry";

function App() {
  const [entries, setEntries] = useState<TelemetryEntry[]>([]);
  const [satelliteFilter, setSatelliteFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function refreshTelemetry() {
    setLoading(true);
    setError("");

    try {
      const data = await getTelemetry(
        satelliteFilter || undefined,
        statusFilter || undefined
      );

      setEntries(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load telemetry"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshTelemetry();
  }, [satelliteFilter, statusFilter]);

  async function handleCreate(entry: TelemetryCreate) {
    await createTelemetry(entry);
    await refreshTelemetry();
  }

  async function handleDelete(id: string) {
    try {
      await deleteTelemetry(id);
      await refreshTelemetry();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete telemetry"
      );
    }
  }

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Satellite Telemetry</h1>
          <p>Monitor satellite telemetry and health status.</p>
        </div>
      </header>

      <section className="panel">
        <TelemetryForm onSubmit={handleCreate} />
      </section>

      <section className="panel">
        <h2>Telemetry Data</h2>

        <TelemetryFilters
          satelliteId={satelliteFilter}
          status={statusFilter}
          onSatelliteChange={setSatelliteFilter}
          onStatusChange={setStatusFilter}
        />

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Loading telemetry...</p>
        ) : (
          <TelemetryTable
            entries={entries}
            onDelete={handleDelete}
          />
        )}
      </section>
    </main>
  );
}

export default App;