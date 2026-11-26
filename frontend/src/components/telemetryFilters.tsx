interface Props {
  satelliteId: string;
  status: string;
  onSatelliteChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function TelemetryFilters({
  satelliteId,
  status,
  onSatelliteChange,
  onStatusChange,
}: Props) {
  return (
    <div className="filters">
      <div className="form-group">
        <label htmlFor="filter-satellite">Satellite ID</label>
        <input
          id="filter-satellite"
          type="text"
          value={satelliteId}
          onChange={(e) => onSatelliteChange(e.target.value)}
          placeholder="Filter by satellite"
        />
      </div>

      <div className="form-group">
        <label htmlFor="filter-status">Health Status</label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="healthy">Healthy</option>
          <option value="warning">Warning</option>
          <option value="critical">Critical</option>
        </select>
      </div>
    </div>
  );
}