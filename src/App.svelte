<script lang="ts">
  import { api, type Observation, type PipelineStats, type Health } from "./lib/api";
  import StatsBar from "./lib/StatsBar.svelte";
  import ObservationList from "./lib/ObservationList.svelte";

  let stats: PipelineStats | null = $state(null);
  let health: Health | null = $state(null);
  let observations: Observation[] = $state([]);
  let apiOnline = $state(false);
  let loading = $state(true);
  let error: string | null = $state(null);

  async function loadData() {
    loading = true;
    error = null;
    try {
      health = await api.health();
      apiOnline = true;
      [stats, observations] = await Promise.all([
        api.stats(),
        api.observations(),
      ]);
    } catch (e) {
      apiOnline = false;
      error = e instanceof Error ? e.message : "Connection failed";
    } finally {
      loading = false;
    }
  }

  function handleSelect(obsId: string) {
    window.open(
      `https://mast.stsci.edu/search/ui/#/roman/results?filename=${obsId}*`,
      "_blank",
    );
  }

  $effect(() => {
    loadData();
    const interval = setInterval(loadData, 60_000);
    return () => clearInterval(interval);
  });
</script>

<div class="app">
  <header>
    <h1>RomanEcho</h1>
    <p class="subtitle">Automated Roman Space Telescope Data Analysis</p>
    <div class="status-line">
      {#if loading}
        <span class="dot loading"></span> Connecting…
      {:else if apiOnline}
        <span class="dot online"></span> API v{health?.version}
      {:else}
        <span class="dot offline"></span> API offline
      {/if}
    </div>
  </header>

  {#if error && !apiOnline}
    <div class="glass-panel error-panel">
      <p>Cannot reach api.romanecho.de</p>
      <p class="hint">The backend is not yet deployed or temporarily unavailable.</p>
    </div>
  {/if}

  {#if stats}
    <section>
      <StatsBar {stats} />
    </section>
  {/if}

  {#if observations.length > 0}
    <section>
      <h2>Recent Observations</h2>
      <ObservationList {observations} onSelect={handleSelect} />
    </section>
  {:else if apiOnline && !loading}
    <div class="glass-panel">
      <p>No observations yet. The pipeline will start collecting data soon.</p>
    </div>
  {/if}

  <footer>
    <p>
      RomanEcho is an independent project by Erik Skopp.
      Not affiliated with NASA, STScI, or TU Ilmenau.
    </p>
    <p class="links">
      <a href="https://github.com/RomanEcho">GitHub</a>
    </p>
  </footer>
</div>

<style>
  :global(body) {
    margin: 0;
    background: #060608;
    color: #d0d0d0;
    font-family: system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .app {
    max-width: 1100px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
  }

  header {
    text-align: center;
    padding: 3rem 0 2rem;
  }

  h1 {
    font-size: 2.8rem;
    font-weight: 200;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    margin: 0;
    color: #f0f0f0;
  }

  .subtitle {
    color: #666;
    font-size: 1rem;
    margin: 0.5rem 0 0;
  }

  .status-line {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    margin-top: 1rem;
    font-size: 0.8rem;
    color: #666;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }

  .dot.online {
    background: #4c4;
  }
  .dot.offline {
    background: #c44;
  }
  .dot.loading {
    background: #cc4;
    animation: pulse 1s ease-in-out infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 0.3;
    }
    50% {
      opacity: 1;
    }
  }

  section {
    margin: 2rem 0;
  }

  h2 {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #666;
    margin-bottom: 0.8rem;
    font-weight: 400;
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
    margin: 0.3rem 0;
  }

  .error-panel {
    border-color: rgba(200, 60, 60, 0.2);
  }

  .hint {
    font-size: 0.85rem;
    color: #666;
  }

  footer {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    text-align: center;
    font-size: 0.8rem;
    color: #444;
  }

  footer p {
    margin: 0.3rem 0;
  }

  .links a {
    color: #666;
    text-decoration: none;
  }

  .links a:hover {
    color: #aaa;
  }
</style>
