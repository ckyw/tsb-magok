(() => {
  "use strict";

  const config = window.TSB_CONFIG || {};
  const utmEntries = [...new URLSearchParams(window.location.search).entries()]
    .filter(([key]) => key.toLowerCase().startsWith("utm_"));

  const withUtm = (rawUrl) => {
    const url = new URL(rawUrl, window.location.href);
    utmEntries.forEach(([key, value]) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    return url.toString();
  };

  const destinations = {
    place: config.naverPlaceUrl,
    reservation: config.reservationUrl
  };

  document.querySelectorAll("[data-link]").forEach((link) => {
    const destination = destinations[link.dataset.link];
    if (destination) link.href = withUtm(destination);
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.addEventListener("click", () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: link.dataset.event,
        link_url: link.href,
        link_location: link.closest(".sticky-cta") ? "sticky_cta" : "content"
      });
    });
  });

  document.querySelectorAll("[data-accordion] details").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      item.parentElement.querySelectorAll("details").forEach((sibling) => {
        if (sibling !== item) sibling.open = false;
      });
    });
  });

  const marquee = document.querySelector(".store-marquee");
  const marqueeTrack = marquee?.querySelector(".store-track");
  const marqueeSet = marqueeTrack?.querySelector(".store-grid");

  if (marquee && marqueeTrack && marqueeSet) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const speed = 20;
    let offset = 0;
    let loopWidth = marqueeSet.getBoundingClientRect().width;
    let previousTime = performance.now();
    let isHovered = false;
    let isDragging = false;
    let isFocused = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let didDrag = false;

    const wrapOffset = (value) => {
      if (!loopWidth) return 0;
      return ((value % loopWidth) + loopWidth) % loopWidth;
    };

    const renderMarquee = () => {
      marqueeTrack.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const isPaused = () => isHovered || isDragging || isFocused || document.hidden;

    const animateMarquee = (time) => {
      const elapsed = Math.min((time - previousTime) / 1000, .1);
      previousTime = time;
      if (!isPaused() && !reduceMotion.matches) {
        offset = wrapOffset(offset + speed * elapsed);
        renderMarquee();
      }
      window.requestAnimationFrame(animateMarquee);
    };

    marquee.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") isHovered = true;
    });

    marquee.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") isHovered = false;
    });

    marquee.addEventListener("pointerdown", (event) => {
      isDragging = true;
      didDrag = false;
      dragStartX = event.clientX;
      dragStartOffset = offset;
      marquee.classList.add("is-dragging");
      marquee.setPointerCapture(event.pointerId);
    });

    marquee.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const distance = event.clientX - dragStartX;
      if (Math.abs(distance) > 5) didDrag = true;
      offset = wrapOffset(dragStartOffset - distance);
      renderMarquee();
    });

    const finishDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      marquee.classList.remove("is-dragging");
      if (marquee.hasPointerCapture(event.pointerId)) marquee.releasePointerCapture(event.pointerId);
      if (didDrag && document.activeElement instanceof HTMLElement) document.activeElement.blur();
      window.setTimeout(() => { didDrag = false; }, 0);
    };

    marquee.addEventListener("pointerup", finishDrag);
    marquee.addEventListener("pointercancel", finishDrag);
    marquee.addEventListener("click", (event) => {
      if (didDrag) event.preventDefault();
    }, true);

    marquee.addEventListener("focusin", () => { isFocused = true; });
    marquee.addEventListener("focusout", () => {
      window.setTimeout(() => { isFocused = marquee.contains(document.activeElement); }, 0);
    });

    const updateMarqueeSize = () => {
      loopWidth = marqueeSet.getBoundingClientRect().width;
      offset = wrapOffset(offset);
      renderMarquee();
    };

    new ResizeObserver(updateMarqueeSize).observe(marqueeSet);
    document.addEventListener("visibilitychange", () => { previousTime = performance.now(); });
    renderMarquee();
    window.requestAnimationFrame(animateMarquee);
  }

  const gtmId = config.gtmId;
  if (/^GTM-[A-Z0-9]+$/.test(gtmId) && gtmId !== "GTM-XXXXXXX") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  }
})();
