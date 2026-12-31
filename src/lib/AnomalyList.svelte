<script lang="ts">
  import type { AnomalyRow } from "./api";

  interface Props {
    anomalies: AnomalyRow[];
  }

  let { anomalies }: Props = $props();

  function typeLabel(t: string): string {
    return t.replace(/_/g, " ");
  }

  function confidenceColor(c: number): string {
    if (c >= 0.8) return "#c44";
    if (c >= 0.5) return "#ca4";
    return "#666";
  }

  function timeAgo(ts: string): string {
    const diff = Date.now() - new Date(ts).getTime();
    const h = Math.floor(diff / 3600000);
    if (h < 1) return `${Math.floor(diff / 60000)}m ago`;
    if (h < 24) return `${h}h ago`;
    return `${Math.floor(h / 24)}d ago`;
  }
</script>

<div class="anomaly-list">
  {#each anomalies as a (a.id)}
    <div class="anomaly-row">
      <span class="type-badge">{typeLabel(a.anomaly_type)}</span>
      <span
        class="confidence"
        style="color:{confidenceColor(a.confidence)}"
        title="Uncalibrated anomaly score"
        >{(a.confidence * 100).toFixed(0)}%</span
      >
      <span class="desc">{a.description ?? "—"}</span>
      <span class="time">{timeAgo(a.created_at)}</span>
    </div>
  {/each}
</div>

<style>
  .anomaly-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .anomaly-row {
    display: grid;
    grid-template-columns: 120px 50px 1fr 60px;
    gap: 0.75rem;
    align-items: center;
    padding: 0.5rem 0.75rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: 4px;
    font-size: 0.8rem;
  }

  .type-badge {
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #888;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .confidence {
    font-variant-numeric: tabular-nums;
    font-weight: 500;
    text-align: right;
  }

  .desc {
    color: #999;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .time {
    color: #555;
    font-size: 0.7rem;
    text-align: right;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    .anomaly-row {
      grid-template-columns: 90px 40px 1fr;
    }
    .time {
      display: none;
    }
  }
</style>
