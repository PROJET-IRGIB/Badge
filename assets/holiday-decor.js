(() => {
  const stage = document.querySelector(".holiday-stage");
  const portal = document.getElementById("portal-screen");
  if (!stage || !portal) return;
  const clips = [...stage.querySelectorAll("video")];
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function syncPlayback() {
    const shouldPause = document.hidden || motion.matches || stage.getClientRects().length === 0;
    clips.forEach(video => {
      if (shouldPause) video.pause();
      else video.play().catch(() => {});
    });
  }

  new MutationObserver(syncPlayback).observe(portal, { attributes: true, attributeFilter: ["style", "class"] });
  document.addEventListener("visibilitychange", syncPlayback);
  motion.addEventListener?.("change", syncPlayback);
  syncPlayback();
})();
