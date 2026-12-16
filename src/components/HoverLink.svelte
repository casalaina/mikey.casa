<script>
  import { onMount } from "svelte";
  import { popoverState, isMobile, isKeyboardUser } from "~/lib/stores.js";

  /**
   * @typedef {Object} Props
   * @property {string} [href]
   * @property {string} [target]
   * @property {string} [colorClass]
   * @property {string} [dataPopoverKey]
   * @property {string} [linkName]
   * @property {string} [tag]
   * @property {(detail: object) => void} [onactivate]
   * @property {(detail: object) => void} [onhover]
   * @property {import('svelte').Snippet} [children]
   */

  /** @type {Props} */
  let {
    href = "",
    target = "_self",
    colorClass = "",
    dataPopoverKey = "",
    linkName = "",
    tag = "span",
    onactivate,
    onhover,
    children
  } = $props();

  function handleClick(event) {
    if ($isMobile) {
      event.preventDefault(); // Prevent default for mobile touch events
      onactivate?.({ event, key: dataPopoverKey, href, linkName, colorClass });
    } else if (tag === "a" && href) {
      popoverState.update((state) => ({ ...state, visible: false }));
      onactivate?.({ event, key: dataPopoverKey, href, linkName, colorClass });
    }
    // Do nothing for non-anchor tags on desktop
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if ($isKeyboardUser) {
        popoverState.update((state) => ({
          ...state,
          visible: true,
          content: state.content,
          colorClass,
          link: href,
          linkName,
        }));
      }
      onactivate?.({ event, key: dataPopoverKey, href, linkName, colorClass });
    }
  }

  function handleMouseEnter(event) {
    if (!$isMobile) {
      onhover?.({ event, type: "mouseenter", key: dataPopoverKey, href, linkName, colorClass });
    }
  }

  function handleMouseLeave(event) {
    if (!$isMobile) {
      onhover?.({ event, type: "mouseleave", key: dataPopoverKey, href, linkName, colorClass });
    }
  }

  function handleMouseMove(event) {
    if (!$isMobile) {
      onhover?.({ event, type: "mousemove", key: dataPopoverKey, href, linkName, colorClass });
    }
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      popoverState.update((state) => ({ ...state, visible: false }));
    }
  }

  onMount(() => {
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  });
</script>

<svelte:element this={tag} class="hover {colorClass}" href={tag === "a" ? href : undefined} target={tag === "a" ? target : undefined} data-popover-key={dataPopoverKey} tabindex={tag === "a" ? undefined : "0"} onclick={handleClick} onkeydown={handleKeyDown} onmouseenter={handleMouseEnter} onmouseleave={handleMouseLeave} onmousemove={handleMouseMove} role={tag === "a" ? undefined : "button"}>
  <span class="inner">
    {@render children?.()}
  </span>
</svelte:element>

<style lang="scss">
  @use "~/styles/vars" as *;

  @keyframes move {
    from {
      transform: translate(0, 85%);
    }
    to {
      transform: translate(-1000px, 85%);
    }
  }

  span.hover {
    cursor: pointer;

    @include from(md) {
      cursor: crosshair;
    }
  }

  .hover {
    color: #ea6180;
    display: inline-block;
    vertical-align: bottom;
    position: relative;
    text-decoration: none;
    -webkit-text-decoration-skip: objects;
    font-weight: 700;

    .inner {
      clip-path: inset(0 0 -20% 0);
      pointer-events: none;

      &:after {
        content: "";
        position: absolute;
        width: 2000px;
        height: 100%;
        bottom: 0;
        left: 0;
        transform: translate(0, 85%);
        background-image: url("~/assets/wavy--red.svg");
        background-repeat: repeat-x;
        background-size: 3.5rem;
        animation: move 8s linear infinite paused;
        will-change: transform;
        pointer-events: none;
      }
    }
    &:hover .inner:after {
      animation-play-state: running;
    }
  }

  .hover.red {
    color: #ea6180;
    .inner:after {
      background-image: url("~/assets/wavy--red.svg");
    }
  }

  .hover.yellow {
    color: #f8d68f;
    .inner:after {
      background-image: url("~/assets/wavy--yellow.svg");
    }
  }

  .hover.green {
    color: #6dc999;
    .inner:after {
      background-image: url("~/assets/wavy--green.svg");
    }
  }

  .hover.blue {
    color: #4db7d0;
    .inner:after {
      background-image: url("~/assets/wavy--blue.svg");
    }
  }

  :global(.hover:focus) {
    outline: none;
  }

  :global(.hover:focus-visible) {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
</style>
