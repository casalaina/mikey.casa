<script>
  import { onMount } from "svelte";
  import Fingers from "~/components/Fingers.svelte";
  import Popover from "~/components/Popover.svelte";
  import PopoverMobile from "~/components/PopoverMobile.svelte";
  import HoverLink from "~/components/HoverLink.svelte";
  import { isMobile, isKeyboardUser, popoverState } from "~/lib/stores.js";

  let ready = true;
  // Decoded in the browser only, so the address never appears in the server-rendered HTML.
  const base64 = "bWlrZXlAY2FzYWxhaW5hLmNvbQ==";
  let decodedEmail = $state("");

  // Content mapping for hover targets
  const hoverContent = {
    pointed: "<p>Use the <span class='no-wrap'>👉 pointing fingers</span> to light your way! <span class='desktopOnly'>Hovering over</span><span class='mobileOnly'>Tapping</span> squiggly-underlined stuff shows other stuff (like this very message). Annoyed? Sorry! Use the toggle in the upper right to turn on the lights.</p>",
    mikey: "<img src='img/mikey.jpg' /><p class='caption'>Me, pretending to be a model</p>",
    creative: "<p>Was never really sure how to feel about using “creative” as a noun, but I guess it’s become so widespread, if you can’t beat em, join em.</p>",
    amsterdam: "<img src='img/mdam.jpg' /><p class='caption'>Actually, I live in Monnickendam, a small fisherman’s village 10 minutes north of Amsterdam, but saying “living and working in Amsterdam” sounds better so I’m sticking with it.</p>",
    wet: "<img src='img/wet.jpg' /><p class='caption'>This must look familiar, right? World's simplest way to send files. I used to lead the team that built all the big, beautiful, interactive, creative backgrounds.</p>",
    craft: "<img src='img/craft.jpg' /><p class='caption'>Apple Award-winning collaborative document app.</p>",
    lr: "<img src='img/lr.jpg' /><p class='caption'>loop/recur was a Bay Area-based app dev and design shop back in the early days of apps. We built stuff for Gamestop, Disney, Planned Parenthood, and lots more.</p>",
    ptr: "<img src='img/ptr.jpg' /><p class='caption'>“Pull to Refresh” was a tech/comedy podcast back in 2012, before everybody and their mom had one.</p>",
    letsheal: "<img src='img/letsheal.jpg' /><p class='caption'>LetsHeal is a non-profit initiative by adman turned pro-social advocate Mark Woerde.</p>",
    ns: "<img src='img/ns.jpg' /><p class='caption'>You can click to see my favorite video we did, but we've also got 4 full length LPs to check out where ever streaming is streamed.</p>",
    tfi: "<img src='img/tfi.jpg' /><p class='caption'>200 year old institution with a giant marble Ben Franklin greeting you on the way in. I got to perform on stage, blowing up stuff and high fiving kids.</p>",
    meevee: "<img src='img/meevee.jpg' /><p class='caption'>A retro-inspired rotary dial for kids' TV. A few curated channels, and shows that actually end, so kids walk away happy. Building it with Diana, my co-founder and fellow WeTransfer alum.</p>",
    more: "<p>Fine, go ahead and click to see a little intro video.</p>",
    point: "<p>This is a “point” pun. Because of all the pointing fingers. Sorry.</p>",
    email: "<p>I legit love getting email. Seriously, send me something, don't be shy!</p>",
  };
  function handleHover(detail) {
    const { event: mouseEvent, key, href, linkName, colorClass } = detail;

    // For mouse users only
    if (!$isMobile && !$isKeyboardUser) {
      if (mouseEvent.type === "mouseenter") {
        popoverState.update((state) => ({
          ...state,
          visible: true,
          content: hoverContent[key] || "<p>No content available.</p>",
          x: mouseEvent.clientX + 15,
          y: mouseEvent.clientY + 15,
          colorClass,
          link: href,
          linkName,
        }));
      } else if (mouseEvent.type === "mouseleave") {
        popoverState.update((state) => ({ ...state, visible: false }));
      } else if (mouseEvent.type === "mousemove") {
        popoverState.update((state) => ({
          ...state,
          x: mouseEvent.clientX + 15,
          y: mouseEvent.clientY + 15,
        }));
      }
    }
  }

  function handleActivate(detail) {
    const { event: mouseEvent, key, href, linkName, colorClass } = detail;

    // For mobile and keyboard users
    popoverState.set({
      visible: true,
      content: hoverContent[key] || "<p>No content available.</p>",
      x: 0, // Centered in PopoverMobile
      y: 0,
      colorClass,
      link: href,
      linkName,
      focusTrigger: mouseEvent.target,
    });
  }

  function closePopover() {
    popoverState.update((state) => ({ ...state, visible: false }));

    // Return focus to the element that triggered the popover
    if ($popoverState.focusTrigger) {
      $popoverState.focusTrigger.focus();
    }
  }

  onMount(() => {
    decodedEmail = atob(base64);

    function handleEscape(event) {
      if (event.key === "Escape") {
        closePopover();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  });
</script>

<div id="fadeWrap" class={ready ? "active" : ""}>
  <Fingers>
    <div id="bgText">
      <div>
        <p>
          I'm not sure who
          <HoverLink tag="span" colorClass="red" dataPopoverKey="pointed" href="" linkName="" onactivate={handleActivate} onhover={handleHover}>pointed</HoverLink>
          you here, but I'm glad you found the way.
        </p>
        <p>
          Hi, I'm
          <HoverLink tag="span" colorClass="blue" dataPopoverKey="mikey" onactivate={handleActivate} onhover={handleHover}>Mikey</HoverLink>, a multi-disciplinary
          <HoverLink tag="span" colorClass="green" dataPopoverKey="creative" onactivate={handleActivate} onhover={handleHover}>creative</HoverLink>, living and working in
          <HoverLink tag="span" colorClass="yellow" dataPopoverKey="amsterdam" onactivate={handleActivate} onhover={handleHover}>Amsterdam</HoverLink>. I've led creative teams as a director at
          <HoverLink tag="a" href="https://wetransfer.com" linkName="Send some files w/ WeTransfer" target="_blank" colorClass="red" dataPopoverKey="wet" onactivate={handleActivate} onhover={handleHover}>WeTransfer</HoverLink> and
          <HoverLink tag="a" href="https://www.craft.do" linkName="Check out Craft" target="_blank" colorClass="blue" dataPopoverKey="craft" onactivate={handleActivate} onhover={handleHover}>Craft</HoverLink>, designed and coded apps with
          <HoverLink tag="a" href="https://looprecur.com" linkName="Check out loop/recur" target="_blank" colorClass="green" dataPopoverKey="lr" onactivate={handleActivate} onhover={handleHover}>loop/recur</HoverLink>, built countless websites, hosted a
          <HoverLink tag="span" colorClass="yellow" dataPopoverKey="ptr" onactivate={handleActivate} onhover={handleHover}>podcast</HoverLink>, edited books for
          <HoverLink tag="a" href="https://letsheal.org" linkName="Check out LetsHeal.org" target="_blank" colorClass="red" dataPopoverKey="letsheal" onactivate={handleActivate} onhover={handleHover}>LetsHeal</HoverLink>, wrote, performed, and recorded with my band
          <HoverLink tag="a" href="https://www.youtube.com/watch?v=eUuXFB4T23o" linkName="Watch a Naive Set video" target="_blank" colorClass="blue" dataPopoverKey="ns" onactivate={handleActivate} onhover={handleHover}>Naive Set</HoverLink>, and educated thousands with the
          <span style="white-space: nowrap"> <HoverLink tag="a" href="https://tfi.edu" linkName="Checkout tfi.edu" target="_blank" colorClass="green" dataPopoverKey="tfi" onactivate={handleActivate} onhover={handleHover}>Franklin Institute</HoverLink>.</span>
        </p>
        <p style="break-before: column;">
          These days I'm building
          <HoverLink tag="a" href="https://meevee.com?utm_source=mikey.casa" linkName="Check out the Meevee Dial" target="_blank" colorClass="yellow" dataPopoverKey="meevee" onactivate={handleActivate} onhover={handleHover}>Meevee</HoverLink>, a new twist on kids' TV that brings back what we loved about the 90s. Curious? There's
          <HoverLink tag="a" href="https://meevee.com/video?utm_source=mikey.casa" linkName="Watch the video" target="_blank" colorClass="red" dataPopoverKey="more" onactivate={handleActivate} onhover={handleHover}>more</HoverLink> in this little video.
        </p>
        <p>
          Not sure what else to say at this
          <HoverLink tag="span" colorClass="green" dataPopoverKey="point" onactivate={handleActivate} onhover={handleHover}>point</HoverLink>. But yeah, thanks for reading this far! Feel free to reach out and say hello. My email address is
          <span class="no-wrap">
            <HoverLink tag="a" href="mailto:{decodedEmail}" linkName="Email me!" colorClass="blue" dataPopoverKey="email" onactivate={handleActivate} onhover={handleHover}>
              {decodedEmail}
            </HoverLink>
          </span>.
        </p>
      </div>
    </div>
    {#if $popoverState.visible && ($isMobile || $isKeyboardUser)}
      <PopoverMobile />
    {/if}

    {#if $popoverState.visible && !($isMobile || $isKeyboardUser)}
      <Popover />
    {/if}
  </Fingers>
</div>

<style lang="scss">
  @use "sass:color";
  @use "~/styles/vars" as *;

  #fadeWrap {
    opacity: 0;
    transition: opacity 5s;
    &.active {
      opacity: 1;
    }
  }

  #bgText {
    font-size: 3.3rem;
    height: 100%;
    position: absolute;
    background-color: #000;
    color: #f4f0e8;
    padding: 7rem 2rem;
    z-index: 1;
    background-size: cover;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    transition:
      opacity 0.5s,
      background-color 0.5s,
      color 0.5s;

    cursor: default;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;

    @include from(sm) {
      column-count: 2;
      column-gap: 3rem;
      padding: 5rem;
    }

    @include from(lg) {
      column-gap: 5rem;
      padding: 5rem 7rem;
    }
  }

  p {
    margin-top: 0;
    margin-bottom: 1.25rem;

    @include until(sm) {
      line-height: 1.5;
    }

    @include from(md) {
      margin-bottom: 1.5rem;
    }
  }
</style>
