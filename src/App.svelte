<script lang="ts">
  const title = "RomanEcho";
</script>

<main>
  <h1>{title}</h1>
  <p>Automated astronomical data analysis</p>
  <p class="status">Dashboard under construction</p>
</main>

<style>
  :global(body) {
    margin: 0;
    background: #0a0a0a;
    color: #e0e0e0;
    font-family: system-ui, -apple-system, sans-serif;
  }

  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
  }

  h1 {
    font-size: 3rem;
    font-weight: 200;
    letter-spacing: 0.3em;
    text-transform: uppercase;
  }

  p {
    color: #888;
    font-size: 1.1rem;
  }

  .status {
    margin-top: 2rem;
    padding: 0.5rem 1.5rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.03);
  }
</style>
