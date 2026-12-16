<script>
  import { fade } from "svelte/transition";
  import { popoverState } from "~/lib/stores.js";

  let popoverElement = $state();
  let adjustedX = $state(0);
  let adjustedY = $state(0);

  // Keep the popover inside the viewport. $effect runs after the DOM updates,
  // so the measured size already reflects the current content.
  $effect(() => {
    const { x, y, content } = $popoverState;
    if (!popoverElement || !content) return;
    const width = popoverElement.offsetWidth || 0;
    const height = popoverElement.offsetHeight || 0;
    adjustedX = window.innerWidth - x < width ? Math.max(20, window.innerWidth - width - 20) : x;
    adjustedY = window.innerHeight - y < height ? Math.max(20, window.innerHeight - height - 20) : y;
  });
</script>

<!-- Popover element with dynamic positioning -->
<div
  bind:this={popoverElement}
  class="popover popoverStandard {$popoverState.colorClass}"
  style="
    left: 0;
    top: 0;
    transform: translate({adjustedX}px, {adjustedY}px);
  "
  in:fade={{ delay: 500 }}
  out:fade>
  {@html $popoverState.content}
</div>

<style lang="scss">
  .popover {
    position: fixed;
    top: 0;
    left: 0;
    transform: translate(var(--x), var(--y));
    background-color: black;
    color: #f4f0e8;
    padding: 2rem;
    max-width: 400px;
    z-index: 100;
    border-radius: 2rem;
    font-size: 2.5rem;
    line-height: 1.1;
    cursor: pointer;
    margin-bottom: 1rem;

    &.red {
      box-shadow: 10px 10px 0 #ea6180;
    }

    &.yellow {
      box-shadow: 10px 10px 0 #f8d68f;
    }

    &.green {
      box-shadow: 10px 10px 0 #6dc999;
    }

    &.blue {
      box-shadow: 10px 10px 0 #4db7d0;
    }
  }

  :global(.popover p) {
    font-size: 1em;
  }

  :global(.popover .caption) {
    font-size: 0.85em;
    margin: 1rem 0 0 0;
  }
</style>
