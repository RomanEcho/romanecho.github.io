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
};
