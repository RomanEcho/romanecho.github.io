<script lang="ts">
  import type { PipelineStats } from "./api";

  interface Props {
    stats: PipelineStats | null;
  }

  let { stats }: Props = $props();

  function fmt(n: number | null | undefined): string {
    if (n == null) return "—";
    return n.toLocaleString("en-US");
  }
</script>

<div class="stats-bar">
  <div class="stat">
    <span class="value">{fmt(stats?.total_observations)}</span>
    <span class="label">Observations</span>
  </div>
  <div class="stat">
    <span class="value">{fmt(stats?.processed)}</span>
    <span class="label">Processed</span>
  </div>
  <div class="stat">
    <span class="value">{fmt(stats?.total_sources)}</span>
    <span class="label">Sources</span>
  </div>
  <div class="stat">
    <span class="value">{fmt(stats?.total_anomalies)}</span>
    <span class="label">Anomalies</span>
  </div>
  <div class="stat">
    <span class="value">{fmt(stats?.pending_jobs)}</span>
    <span class="label">Pending</span>
  </div>
</div>

<style>
  .stats-bar {
    display: flex;
    gap: 1px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    overflow: hidden;
    backdrop-filter: blur(20px);
  }

  .stat {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.2rem 1rem;
    background: rgba(255, 255, 255, 0.02);
  }

  .stat:hover {
    background: rgba(255, 255, 255, 0.04);
  }

  .value {
    font-size: 1.8rem;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
    color: #f0f0f0;
  }

  .label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #666;
    margin-top: 0.3rem;
  }

  @media (max-width: 600px) {
    .stats-bar {
      flex-wrap: wrap;
    }
    .stat {
      flex: 1 1 calc(50% - 1px);
      min-width: 0;
      padding: 0.8rem 0.5rem;
    }
    .stat:nth-child(5) {
      flex: 1 1 100%;
    }
    .value {
      font-size: 1.3rem;
    }
    .label {
      font-size: 0.65rem;
    }
  }
</style>
