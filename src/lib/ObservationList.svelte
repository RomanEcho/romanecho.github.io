<script lang="ts">
  import type { Observation } from "./api";

  interface Props {
    observations: Observation[];
    onSelect: (obsId: string) => void;
  }

  let { observations, onSelect }: Props = $props();

  function fmtCoord(val: number | null): string {
    return val != null ? val.toFixed(4) + "°" : "—";
  }
</script>

<div class="observation-list">
  <table>
    <thead>
      <tr>
        <th>Observation</th>
        <th>Filter</th>
        <th>RA</th>
        <th>Dec</th>
        <th>Sources</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      {#each observations as obs}
        <tr onclick={() => onSelect(obs.obs_id)}>
          <td class="mono">{obs.obs_id}</td>
          <td>{obs.filter ?? "—"}</td>
          <td class="num">{fmtCoord(obs.ra_center)}</td>
          <td class="num">{fmtCoord(obs.dec_center)}</td>
          <td class="num">{obs.source_count?.toLocaleString() ?? "—"}</td>
          <td>
            <span class="badge" class:processed={obs.status === "processed"}>
              {obs.status}
            </span>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .observation-list {
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    overflow: hidden;
    backdrop-filter: blur(20px);
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th {
    text-align: left;
    padding: 0.8rem 1rem;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #666;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  td {
    padding: 0.6rem 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    font-size: 0.9rem;
  }

  tr:hover td {
    background: rgba(255, 255, 255, 0.03);
    cursor: pointer;
  }

  .mono {
    font-family: "JetBrains Mono", "Fira Code", monospace;
    font-size: 0.8rem;
  }

  .num {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  .badge {
    display: inline-block;
    padding: 0.15rem 0.5rem;
    border-radius: 3px;
    font-size: 0.75rem;
    background: rgba(255, 255, 255, 0.05);
    color: #888;
  }

  .badge.processed {
    background: rgba(100, 200, 100, 0.1);
    color: #8c8;
  }

  @media (max-width: 600px) {
    .observation-list {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    table {
      min-width: 500px;
    }
    th, td {
      padding: 0.5rem 0.6rem;
      font-size: 0.75rem;
    }
    .mono {
      font-size: 0.65rem;
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
</style>
