<script>
  import { onMount, tick } from "svelte";
  import { areas, ovenDial, ovenPanel } from "./guide.js";
  import Video from "./Video.svelte";

  let query = $state("");
  let searchInput = $state();
  let main = $state();
  let current = $state("");

  const strip = (html) => html.replace(/<[^>]+>/g, "");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // Everything a section says, flattened, so search can match on any of it.
  function searchText(area, s) {
    const parts = [area.name, s.title, s.intro ?? "", ...(s.steps ?? []), ...(s.tips ?? [])];
    if (s.video) parts.push(...s.video.chapters.map(([, label]) => label));
    if (s.laundry) s.laundry.forEach((l) => parts.push(l.name, ...l.steps));
    if (s.oven) parts.push(...[...ovenDial, ...ovenPanel].map(([, label]) => label));
    return norm(strip(parts.join(" ")));
  }

  const index = areas.flatMap((area) => area.sections.map((s) => ({ id: s.id, text: searchText(area, s) })));

  const q = $derived(norm(query.trim()));
  const visible = $derived(new Set(q ? index.filter((s) => s.text.includes(q)).map((s) => s.id) : index.map((s) => s.id)));
  const resultCount = $derived(visible.size);

  // Highlight matches in place with the CSS Custom Highlight API (no DOM changes).
  $effect(() => {
    const term = q;
    visible;
    if (typeof CSS === "undefined" || !CSS.highlights) return;
    tick().then(() => {
      CSS.highlights.delete("casa-search");
      if (!term || term.length < 2 || !main) return;
      const ranges = [];
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement.closest("[hidden]")) continue;
        const text = norm(node.textContent);
        let i = text.indexOf(term);
        while (i !== -1) {
          const range = new Range();
          range.setStart(node, i);
          range.setEnd(node, i + term.length);
          ranges.push(range);
          i = text.indexOf(term, i + term.length);
        }
      }
      CSS.highlights.set("casa-search", new Highlight(...ranges));
    });
  });

  onMount(() => {
    function onKey(e) {
      if (e.key === "/" && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    }
    window.addEventListener("keydown", onKey);

    // Track which section is on screen for the sidebar.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) current = entry.target.id;
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    main.querySelectorAll("article[id]").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  });

  function onSearchKey(e) {
    if (e.key === "Escape") {
      query = "";
      window.scrollTo({ top: 0 });
    }
    if (e.key === "Enter") {
      const first = index.find((s) => visible.has(s.id));
      if (first) document.getElementById(first.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
</script>

<svelte:head>
  <title>Fuik</title>
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
  <meta name="theme-color" content="#f4f0e8" />
</svelte:head>

<div class="casa">
  <header class="bar">
    <a class="mark" href="#top">Fuik</a>
    <label class="search">
      <span class="visually-hidden">Search the guide</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.75" /><path d="m13 13 4.5 4.5" /></svg>
      <input bind:this={searchInput} bind:value={query} oninput={() => window.scrollTo({ top: 0 })} onkeydown={onSearchKey} type="search" placeholder="Search: oven, heating, bikes…" autocomplete="off" spellcheck="false" />
      {#if !query}<kbd aria-hidden="true">/</kbd>{/if}
    </label>
  </header>

  <div class="layout" id="top">
    <nav class="toc" aria-label="Sections">
      {#each areas as area}
        {@const shown = area.sections.filter((s) => visible.has(s.id))}
        {#if shown.length}
          <div class="toc-area">
            <p>{area.name}</p>
            <ul>
              {#each shown as s}
                <li><a href="#{s.id}" class:current={current === s.id}>{s.title}</a></li>
              {/each}
            </ul>
          </div>
        {/if}
      {/each}
    </nav>

    <main bind:this={main}>
      <section class="hero" hidden={!!q}>
        <h1>Fuik</h1>
        <p>A guide to the house: how things work around here, roughly in the order you’ll run into them. <span class="screen-only">Search above, or just scroll. </span>If something’s missing, drop me a line.</p>
        <ul class="chips">
          {#each areas as area}
            <li><a href="#{area.sections[0].id}">{area.name}</a></li>
          {/each}
        </ul>
      </section>

      {#if q}
        <p class="results" aria-live="polite">
          {#if resultCount}
            {resultCount} {resultCount === 1 ? "section" : "sections"} mention “{query.trim()}”
          {:else}
            Nothing about “{query.trim()}” yet. Drop me a line and I’ll add it.
          {/if}
        </p>
      {/if}

      {#each areas as area}
        <section class="area" hidden={!area.sections.some((s) => visible.has(s.id))} aria-labelledby="area-{area.id}">
          <h2 id="area-{area.id}">{area.name}</h2>

          {#each area.sections as s}
            <article id={s.id} hidden={!visible.has(s.id)}>
              <h3>{s.title}</h3>

              {#if s.intro}<p class="intro">{@html s.intro}</p>{/if}

              {#if s.steps}
                <ol class="steps">
                  {#each s.steps as step}<li>{@html step}</li>{/each}
                </ol>
              {/if}

              {#if s.laundry}
                <div class="split">
                  {#each s.laundry as machine}
                    <div class="card">
                      <h4>{machine.name}</h4>
                      <ol class="steps">
                        {#each machine.steps as step}<li>{@html step}</li>{/each}
                      </ol>
                    </div>
                  {/each}
                </div>
              {/if}

              {#if s.oven}
                <figure class="panel">
                  <a href="/casa/oven-panel.webp" target="_blank" rel="noopener" title="Open full size"><img src="/casa/oven-panel.webp" width="1454" height="500" alt="The oven's control panel with numbered dials, buttons and display" loading="lazy" /></a>
                </figure>
                <div class="split legend">
                  <div>
                    <h4>Left dial</h4>
                    <ol>
                      {#each ovenDial as [n, label]}<li><span>{n}</span>{label}</li>{/each}
                    </ol>
                  </div>
                  <div>
                    <h4>Display &amp; buttons</h4>
                    <ol>
                      {#each ovenPanel as [n, label]}<li><span>{n}</span>{label}</li>{/each}
                    </ol>
                  </div>
                </div>
              {/if}

              {#if s.tips}
                <div class="tips">
                  <p class="label">Good to know</p>
                  <ul>
                    {#each s.tips as tip}<li>{@html tip}</li>{/each}
                  </ul>
                </div>
              {/if}

              {#if s.video}
                <Video {...s.video} title={s.title} />
              {/if}
            </article>
          {/each}
        </section>
      {/each}

      <footer>
        <p>That’s it. Make yourself at home.</p>
      </footer>
    </main>
  </div>
</div>

<style>
  @font-face {
    font-family: "Apfel";
    src: url("/fonts/ApfelGrotezk-Regular.woff2") format("woff2");
    font-weight: 400;
    font-display: swap;
  }
  @font-face {
    font-family: "Apfel";
    src: url("/fonts/ApfelGrotezk-Mittel.woff2") format("woff2");
    font-weight: 500;
    font-display: swap;
  }
  @font-face {
    font-family: "Apfel";
    src: url("/fonts/ApfelGrotezk-Fett.woff2") format("woff2");
    font-weight: 700;
    font-display: swap;
  }

  :global(html) {
    background: #f4f0e8;
    scroll-behavior: smooth;
    scroll-padding-top: 5.5rem;
    -webkit-text-size-adjust: 100%;
  }

  :global(body) {
    margin: 0;
  }

  :global(::highlight(casa-search)) {
    background-color: #ffe37a;
    color: #1c1b19;
  }

  .casa {
    --paper: #f4f0e8;
    --card: #fbf9f4;
    --ink: #1c1b19;
    --muted: #6f6a61;
    --line: rgb(28 27 25 / 0.13);

    min-height: 100vh;
    background: var(--paper);
    color: var(--ink);
    font-family: "Apfel", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    font-size: 1.0625rem;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .casa :global(*) {
    box-sizing: border-box;
  }

  .casa :global(b) {
    font-weight: 500;
  }

  [hidden] {
    display: none !important;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  /* Top bar */

  .bar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 0.875rem clamp(1.25rem, 4vw, 3rem);
    background: rgb(244 240 232 / 0.85);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--line);
  }

  .mark {
    font-weight: 700;
    font-size: 1.25rem;
    letter-spacing: -0.02em;
    color: inherit;
    text-decoration: none;
  }

  .search {
    position: relative;
    flex: 1;
    max-width: 30rem;
    margin-left: auto;
  }

  .search svg {
    position: absolute;
    left: 0.85rem;
    top: 50%;
    width: 1.05rem;
    height: 1.05rem;
    transform: translateY(-50%);
    fill: none;
    stroke: var(--muted);
    stroke-width: 1.6;
    stroke-linecap: round;
    pointer-events: none;
  }

  .search input {
    width: 100%;
    padding: 0.6rem 2.5rem 0.6rem 2.4rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--card);
    color: var(--ink);
    font: inherit;
    font-size: 1rem;
    outline: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }

  .search input::placeholder {
    color: var(--muted);
  }

  .search input:focus {
    border-color: var(--ink);
    box-shadow: 0 0 0 3px rgb(28 27 25 / 0.08);
  }

  .search input::-webkit-search-cancel-button {
    -webkit-appearance: none;
  }

  kbd {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    padding: 0 0.4rem;
    border: 1px solid var(--line);
    border-radius: 0.3rem;
    font: inherit;
    font-size: 0.8rem;
    color: var(--muted);
    pointer-events: none;
  }

  @media (hover: none) {
    kbd {
      display: none;
    }
  }

  /* Layout */

  .layout {
    display: grid;
    gap: 3rem;
    max-width: 72rem;
    margin: 0 auto;
    padding: 0 clamp(1.25rem, 4vw, 3rem) 6rem;
  }

  .toc {
    display: none;
  }

  @media (min-width: 960px) {
    .layout {
      grid-template-columns: 13rem minmax(0, 1fr);
      gap: 5rem;
    }

    .toc {
      display: block;
      position: sticky;
      top: 5.5rem;
      align-self: start;
      max-height: calc(100vh - 7rem);
      overflow-y: auto;
      padding-top: 3.5rem;
      font-size: 0.9375rem;
    }

    .chips {
      display: none !important;
    }
  }

  .toc-area + .toc-area {
    margin-top: 1.5rem;
  }

  .toc p {
    margin: 0 0 0.4rem;
    font-weight: 500;
  }

  .toc ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .toc a {
    display: block;
    padding: 0.15rem 0 0.15rem 0.75rem;
    border-left: 1px solid var(--line);
    color: var(--muted);
    text-decoration: none;
    transition: color 0.15s, border-color 0.15s;
  }

  .toc a:hover {
    color: var(--ink);
  }

  .toc a.current {
    color: var(--ink);
    border-left-color: var(--ink);
  }

  main {
    max-width: 44rem;
    min-width: 0;
  }

  /* Hero */

  .hero {
    padding: 3.5rem 0 1rem;
  }

  h1 {
    margin: 0;
    font-size: clamp(3rem, 9vw, 5.5rem);
    font-weight: 700;
    line-height: 0.95;
    letter-spacing: -0.035em;
  }

  .hero p {
    max-width: 34rem;
    margin: 1.5rem 0 0;
    font-size: 1.2rem;
    line-height: 1.45;
    color: var(--muted);
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
    margin: 1.75rem 0 0;
    padding: 0;
  }

  .chips a {
    display: block;
    padding: 0.35rem 0.85rem;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--ink);
    text-decoration: none;
    font-size: 0.9375rem;
  }

  .results {
    margin: 3rem 0 0;
    color: var(--muted);
  }

  /* Areas and sections */

  .area {
    margin-top: 4.5rem;
  }

  h2 {
    margin: 0;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--ink);
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  article {
    padding: 2.25rem 0;
    border-bottom: 1px solid var(--line);
  }

  article:last-child {
    border-bottom: 0;
  }

  h3 {
    margin: 0;
    font-size: clamp(1.6rem, 3.5vw, 2rem);
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }

  h4 {
    margin: 0 0 0.75rem;
    font-size: 1rem;
    font-weight: 500;
  }

  .intro {
    margin: 0.75rem 0 0;
    font-size: 1.125rem;
    color: var(--muted);
  }

  .steps {
    list-style: none;
    counter-reset: step;
    margin: 1.25rem 0 0;
    padding: 0;
  }

  .steps li {
    counter-increment: step;
    position: relative;
    padding: 0.2rem 0 0.2rem 2.25rem;
  }

  .steps li + li {
    margin-top: 0.5rem;
  }

  .steps li::before {
    content: counter(step);
    position: absolute;
    left: 0;
    top: 0.3rem;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    border: 1px solid var(--line);
    font-size: 0.8rem;
    line-height: 1.4rem;
    text-align: center;
    font-variant-numeric: tabular-nums;
    color: var(--muted);
  }

  .split {
    display: grid;
    gap: 1rem;
    margin-top: 1.5rem;
  }

  @media (min-width: 640px) {
    .split {
      grid-template-columns: 1fr 1fr;
    }
  }

  .card {
    padding: 1.25rem 1.25rem 1.4rem;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 0.875rem;
  }

  .card .steps {
    margin-top: 0;
  }

  .tips {
    margin-top: 1.5rem;
    padding: 1rem 1.25rem;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 0.875rem;
  }

  .tips .label {
    margin: 0 0 0.35rem;
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .tips ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  .tips li + li {
    margin-top: 0.35rem;
  }

  /* Oven */

  .panel {
    margin: 1.75rem 0 0;
    padding: 1rem;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 0.875rem;
  }

  .panel img {
    display: block;
    width: 100%;
    height: auto;
  }

  .legend ol {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--line);
  }

  .legend li {
    display: flex;
    gap: 0.75rem;
    padding: 0.4rem 0;
    border-bottom: 1px solid var(--line);
    font-size: 0.9375rem;
  }

  .legend li span {
    flex: 0 0 1.5rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }

  footer {
    margin-top: 4rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--ink);
    color: var(--muted);
  }

  /* Print / PDF: just the list. No bar, nav, search or video. */
  @page {
    size: A4;
    margin: 16mm 16mm 18mm;
  }

  @media print {
    :global(html),
    .casa {
      background: #fff;
    }

    .casa {
      --card: #fff;
      font-size: 10pt;
      line-height: 1.45;
    }

    .bar,
    .toc,
    .chips,
    .results,
    .casa :global(.video),
    .casa :global(.screen-only) {
      display: none !important;
    }

    .layout {
      display: block;
      max-width: none;
      padding: 0;
    }

    main {
      max-width: none;
    }

    .hero {
      padding: 0 0 0.5rem;
    }

    h1 {
      font-size: 34pt;
    }

    .hero p {
      font-size: 11pt;
    }

    .area {
      margin-top: 1.75rem;
    }

    h3 {
      font-size: 15pt;
    }

    article {
      padding: 1rem 0;
    }

    .steps li,
    .tips,
    .card,
    .panel,
    .legend > div,
    .intro {
      break-inside: avoid;
    }

    .legend li {
      padding: 0.15rem 0;
      font-size: 9pt;
    }

    h2,
    h3,
    h4,
    .intro {
      break-after: avoid;
    }

    .intro {
      font-size: 10.5pt;
    }

    .steps {
      margin-top: 0.6rem;
    }

    .steps li + li {
      margin-top: 0.2rem;
    }

    .tips,
    .split {
      margin-top: 0.75rem;
    }

    .panel {
      padding: 0.5rem;
    }

    footer {
      margin-top: 2rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(html) {
      scroll-behavior: auto;
    }
  }
</style>
