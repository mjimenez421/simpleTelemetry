// for processing requests to the backend

import type { TelemetryEntry, TelemetryCreate } from "../types/telemetry";

const API_URL = "/telemetry";

export async function getTelemetry(
  satelliteId?: string,
  status?: string
): Promise<TelemetryEntry[]> {
  const params = new URLSearchParams();

  if (satelliteId) {
    params.append("satelliteId", satelliteId);
  }

  if (status) {
    params.append("status", status);
  }

  const query = params.toString();
  const url = query ? `${API_URL}?${query}` : API_URL;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch telemetry");
  }

  return response.json();
}

export async function createTelemetry(
  entry: TelemetryCreate
): Promise<TelemetryEntry> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(entry),
  });

  if (!response.ok) {
    throw new Error("Failed to create telemetry");
  }

  return response.json();
}

export async function deleteTelemetry(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete telemetry");
  }
}