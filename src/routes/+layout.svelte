<script>
  import { onMount } from "svelte";
  import { isIOS, isMobile } from "~/lib/stores.js";

  // global vars
  import "~/styles/globals.scss";

  let { children } = $props();

  // Mobile detection only exists in the browser, so the server-rendered HTML
  // always gets "desktop" and we switch after hydration to avoid a mismatch.
  let mounted = $state(false);

  onMount(() => {
    if ($isIOS) {
      document.body.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
    }
    const imagesToPreload = ["mikey", "mdam", "wet", "craft", "lr", "ptr", "letsheal", "ns", "tfi", "meevee"];
    imagesToPreload.forEach((name) => {
      const img = new Image();
      img.src = `/img/${name}.jpg`;
    });
    mounted = true;
  });
</script>

<!-- Content is server-rendered so crawlers see the text; the fade-in is pure CSS. -->
<div class="fadeIn {mounted && $isMobile ? 'mobile' : 'desktop'}">
  {@render children?.()}
</div>

<style>
  .fadeIn {
    animation: fadeIn 1s ease-out both;
  }
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
  }
</style>
