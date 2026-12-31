const API_BASE = import.meta.env.DEV
  ? "http://localhost:8080"
  : "https://api.romanecho.de";

export interface Observation {
  id: number;
  obs_id: string;
  filter: string | null;
  target_name: string | null;
  ra_center: number | null;
  dec_center: number | null;
  calib_level: number | null;
  status: string;
  source_count: number | null;
}

export interface Source {
  id: number;
  observation_id: number;
  x_pixel: number;
  y_pixel: number;
  ra: number | null;
  dec: number | null;
  flux: number | null;
  mag: number | null;
  fwhm: number | null;
  sharpness: number | null;
  roundness: number | null;
}

export interface PipelineStats {
  total_observations: number | null;
  processed: number | null;
  total_sources: number | null;
  total_anomalies: number | null;
  pending_jobs: number | null;
}

export interface Health {
  status: string;
  service: string;
  version: string;
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json();
}

export interface SystemMetric {
  timestamp: string;
  cpu_usage: number;
  cpu_count: number;
  memory_total: number;
  memory_used: number;
  memory_available: number;
  swap_total: number;
  swap_used: number;
  disk_total: number;
  disk_used: number;
  disk_available: number;
  load_1m: number;
  load_5m: number;
  load_15m: number;
  uptime_seconds: number;
  network_rx_bytes: number;
  network_tx_bytes: number;
  container_count: number;
  containers_running: number;
  hostname: string;
}

export interface SystemMetricPoint {
  timestamp: string;
  cpu_usage: number;
  memory_used: number;
  memory_total: number;
  disk_used: number;
  disk_total: number;
  load_1m: number;
  network_rx_bytes: number;
  network_tx_bytes: number;
  container_count: number;
  containers_running: number;
}

export interface SystemResponse {
  current: SystemMetric | null;
  history: SystemMetricPoint[];
}

export interface AnomalyRow {
  id: number;
  source_id: number | null;
  observation_id: number;
  anomaly_type: string;
  confidence: number;
  description: string | null;
  status: string;
  created_at: string;
}

export const api = {
  health: () => fetchJson<Health>("/v1/health"),
  stats: () => fetchJson<PipelineStats>("/v1/stats"),
  observations: (limit = 50, offset = 0) =>
    fetchJson<Observation[]>(
      `/v1/observations?limit=${limit}&offset=${offset}`,
    ),
  observation: (obsId: string) =>
    fetchJson<Observation>(`/v1/observations/${obsId}`),
  sources: (obsId: string, limit = 100, offset = 0) =>
    fetchJson<Source[]>(
      `/v1/observations/${obsId}/sources?limit=${limit}&offset=${offset}`,
    ),
  system: () => fetchJson<SystemResponse>("/v1/system"),
  anomalies: (limit = 50, offset = 0) =>
    fetchJson<AnomalyRow[]>(
      `/v1/anomalies?limit=${limit}&offset=${offset}`,
    ),
};
