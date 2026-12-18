<script>
  /** @type {{ src: string, poster: string, captions: string, chapters: [number, string][], title: string }} */
  let { src, poster, captions, chapters, title } = $props();

  let video = $state();
  let time = $state(0);

  const active = $derived(chapters.findLastIndex(([start]) => time >= start - 0.25));

  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function jump(start) {
    video.currentTime = start;
    video.play();
  }
</script>

<figure class="video">
  <div class="frame">
    <video bind:this={video} bind:currentTime={time} {poster} controls playsinline preload="none" aria-label="{title} tutorial">
      <source {src} type="video/mp4" />
      <track kind="captions" src={captions} srclang="en" label="English" default />
    </video>
  </div>

  <ol class="chapters" aria-label="Chapters">
    {#each chapters as [start, label], i}
      <li>
        <button type="button" class:active={i === active && time > 0} onclick={() => jump(start)}>
          <span class="time">{fmt(start)}</span>
          <span class="label">{label}</span>
        </button>
      </li>
    {/each}
  </ol>
</figure>

<style>
  .video {
    display: grid;
    gap: 1.25rem;
    margin: 2rem 0 0;
  }

  @media (min-width: 720px) {
    .video {
      grid-template-columns: minmax(0, 15rem) 1fr;
      gap: 2rem;
      align-items: start;
    }
  }

  .frame {
    aspect-ratio: 9 / 16;
    max-height: 70vh;
    max-width: 22rem;
    border-radius: 0.875rem;
    overflow: hidden;
    background: var(--ink);
  }

  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .chapters {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--line);
  }

  .chapters button {
    all: unset;
    box-sizing: border-box;
    display: flex;
    gap: 1rem;
    width: 100%;
    padding: 0.55rem 0.25rem;
    border-bottom: 1px solid var(--line);
    cursor: pointer;
    color: var(--muted);
    transition: color 0.15s;
  }

  .chapters button:hover,
  .chapters button:focus-visible {
    color: var(--ink);
  }

  .chapters button:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }

  .chapters button.active {
    color: var(--ink);
  }

  .chapters button.active .time::before {
    content: "▶ ";
    font-size: 0.7em;
  }

  .time {
    flex: 0 0 3.25rem;
    font-variant-numeric: tabular-nums;
  }
</style>
