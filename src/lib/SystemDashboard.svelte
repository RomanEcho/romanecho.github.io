<script lang="ts">
  import type { SystemResponse, SystemMetricPoint } from "./api";

  interface Props {
    data: SystemResponse;
  }

  let { data }: Props = $props();

  function formatBytes(bytes: number): string {
    if (bytes >= 1e12) return (bytes / 1e12).toFixed(1) + " TB";
    if (bytes >= 1e9) return (bytes / 1e9).toFixed(1) + " GB";
    if (bytes >= 1e6) return (bytes / 1e6).toFixed(1) + " MB";
    if (bytes >= 1e3) return (bytes / 1e3).toFixed(0) + " KB";
    return bytes + " B";
  }

  function formatUptime(seconds: number): string {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  }

  function pct(used: number, total: number): number {
    return total > 0 ? (used / total) * 100 : 0;
  }

  function barColor(percent: number): string {
    if (percent > 90) return "#c44";
    if (percent > 70) return "#ca4";
    return "#4c4";
  }

  function sparklinePath(points: SystemMetricPoint[], key: keyof SystemMetricPoint): string {
    if (points.length < 2) return "";
    const vals = points.map((p) => p[key] as number);
    const max = Math.max(...vals, 1);
    const min = Math.min(...vals, 0);
    const range = max - min || 1;
    const w = 200;
    const h = 40;
    return vals
      .map((v, i) => {
        const x = (i / (vals.length - 1)) * w;
        const y = h - ((v - min) / range) * (h - 4) - 2;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }

  function timeLabel(ts: string): string {
    return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
</script>

{#if data.current}
  {@const c = data.current}
  {@const memPct = pct(c.memory_used, c.memory_total)}
  {@const diskPct = pct(c.disk_used, c.disk_total)}
  {@const swapPct = pct(c.swap_used, c.swap_total)}

  <div class="dashboard">
    <div class="metrics-grid">
      <div class="metric-card">
        <div class="metric-header">CPU</div>
        <div class="metric-value">{c.cpu_usage.toFixed(1)}%</div>
        <div class="metric-detail">{c.cpu_count} vCores</div>
        <div class="bar-container">
          <div class="bar" style="width:{c.cpu_usage}%; background:{barColor(c.cpu_usage)}"></div>
        </div>
        {#if data.history.length > 1}
          <svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path d={sparklinePath(data.history, "cpu_usage")} fill="none" stroke="#4c4" stroke-width="1.5" />
          </svg>
        {/if}
      </div>

      <div class="metric-card">
        <div class="metric-header">Memory</div>
        <div class="metric-value">{formatBytes(c.memory_used)}</div>
        <div class="metric-detail">{formatBytes(c.memory_total)} total</div>
        <div class="bar-container">
          <div class="bar" style="width:{memPct}%; background:{barColor(memPct)}"></div>
        </div>
        {#if data.history.length > 1}
          <svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path d={sparklinePath(data.history, "memory_used")} fill="none" stroke="#48c" stroke-width="1.5" />
          </svg>
        {/if}
      </div>

      <div class="metric-card">
        <div class="metric-header">Disk</div>
        <div class="metric-value">{formatBytes(c.disk_used)}</div>
        <div class="metric-detail">{formatBytes(c.disk_total)} total</div>
        <div class="bar-container">
          <div class="bar" style="width:{diskPct}%; background:{barColor(diskPct)}"></div>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-header">Swap</div>
        <div class="metric-value">{formatBytes(c.swap_used)}</div>
        <div class="metric-detail">{formatBytes(c.swap_total)} total</div>
        <div class="bar-container">
          <div class="bar" style="width:{swapPct}%; background:{barColor(swapPct)}"></div>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-header">Load Average</div>
        <div class="metric-value">{c.load_1m.toFixed(2)}</div>
        <div class="metric-detail">{c.load_5m.toFixed(2)} / {c.load_15m.toFixed(2)}</div>
        {#if data.history.length > 1}
          <svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path d={sparklinePath(data.history, "load_1m")} fill="none" stroke="#c84" stroke-width="1.5" />
          </svg>
        {/if}
      </div>

      <div class="metric-card">
        <div class="metric-header">Network</div>
        <div class="metric-value">{formatBytes(c.network_rx_bytes)}</div>
        <div class="metric-detail">TX: {formatBytes(c.network_tx_bytes)}</div>
        {#if data.history.length > 1}
          <svg class="sparkline" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path d={sparklinePath(data.history, "network_rx_bytes")} fill="none" stroke="#84c" stroke-width="1.5" />
            <path d={sparklinePath(data.history, "network_tx_bytes")} fill="none" stroke="#c48" stroke-width="1.5" stroke-dasharray="3,2" />
          </svg>
        {/if}
      </div>

      <div class="metric-card">
        <div class="metric-header">Containers</div>
        <div class="metric-value">{c.containers_running} / {c.container_count}</div>
        <div class="metric-detail">running</div>
      </div>

      <div class="metric-card">
        <div class="metric-header">Uptime</div>
        <div class="metric-value">{formatUptime(c.uptime_seconds)}</div>
        <div class="metric-detail">{c.hostname}</div>
      </div>
    </div>

    {#if data.history.length > 0}
      <div class="history-label">
        {timeLabel(data.history[0].timestamp)} — {timeLabel(data.history[data.history.length - 1].timestamp)}
        ({data.history.length} samples)
      </div>
    {/if}
  </div>
{:else}
  <div class="glass-panel">
    <p>Waiting for system metrics…</p>
  </div>
{/if}

<style>
  .dashboard {
    width: 100%;
  }

  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.75rem;
  }

  @media (max-width: 800px) {
    .metrics-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 400px) {
    .metrics-grid {
      grid-template-columns: 1fr;
      gap: 0.5rem;
    }
    .metric-card {
      padding: 0.6rem 0.75rem;
    }
  }

  .metric-card {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 0.75rem 1rem;
    backdrop-filter: blur(20px);
  }

  .metric-header {
    font-size: 0.65rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #666;
    margin-bottom: 0.25rem;
  }

  .metric-value {
    font-size: 1.3rem;
    font-weight: 300;
    color: #e0e0e0;
    font-variant-numeric: tabular-nums;
  }

  .metric-detail {
    font-size: 0.7rem;
    color: #555;
    margin-top: 0.1rem;
  }

  .bar-container {
    height: 3px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
    margin-top: 0.5rem;
    overflow: hidden;
  }

  .bar {
    height: 100%;
    border-radius: 2px;
    transition: width 0.6s ease;
  }

  .sparkline {
    width: 100%;
    height: 30px;
    margin-top: 0.4rem;
  }

  .history-label {
    text-align: center;
    font-size: 0.65rem;
    color: #444;
    margin-top: 0.75rem;
  }

  .glass-panel {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    padding: 2rem;
    text-align: center;
    backdrop-filter: blur(20px);
  }

  .glass-panel p {
    margin: 0;
    color: #666;
  }
</style>
