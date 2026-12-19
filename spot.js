/*
 * The Šanko ad player, shared by the home page and the Šanko page.
 *
 * Markup: a [data-spot] box with data-src (1080p) and data-src-sm (720p).
 * - Clicking the big button plays it with sound.
 * - Opening the page at the box's own #id (sanko/#sanko-video) plays it at
 *   once, muted, because browsers only allow muted autoplay; a large
 *   "sound on" button stays up.
 * - data-after="#id": a "skip to details" link while it plays, and when it
 *   ends the page glides on to that part by itself.
 * - data-autoplay: plays muted as soon as the page opens (the QR page).
 * - data-go="url": when it ends, the browser moves on to that page.
 * - data-next="url" (+ data-next-sm, data-next-poster): a .spot-next button
 *   in the end panel plays that longer video in the same player.
 * - data-next-auto: that longer video starts by itself when the first ends,
 *   and the end panel only comes after it (the QR page).
 */
(() => {
  const LABELS = {
    en: { play: "Play", pause: "Pause", sound: "Sound on", mute: "Sound off", full: "Full screen", seek: "Seek" },
    bs: { play: "Pusti", pause: "Pauza", sound: "Uključi zvuk", mute: "Isključi zvuk", full: "Preko cijelog ekrana", seek: "Premotaj" },
  };
  const label = (k) => (LABELS[document.documentElement.lang] || LABELS.en)[k];
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-spot]").forEach(setup);

  function setup(box) {
    const q = (s) => box.querySelector(s);
    const v = q("video");
    const frame = q(".spot-frame");
    const toggle = q(".spot-toggle");
    const sound = q(".spot-sound");
    const full = q(".spot-full");
    const seek = q(".spot-seek");
    const time = q(".spot-time");
    const after = box.dataset.after && document.querySelector(box.dataset.after);
    const autoNext = "nextAuto" in box.dataset && box.dataset.next;

    // On phones the long "all about Šanko" label would cover the picture, so a
    // copy of it sits under the player there (styles.css swaps the two).
    const more = q(".spot-more");
    if (more) {
      const out = more.cloneNode(true);
      out.className = "spot-more-out";
      frame.after(out);
    }

    const small = window.matchMedia("(max-width: 900px)").matches ||
      (navigator.connection && navigator.connection.saveData);
    v.src = small ? box.dataset.srcSm : box.dataset.src;

    function sync() {
      const playing = !v.paused && !v.ended;
      box.classList.toggle("playing", playing);
      box.classList.toggle("muted", v.muted);
      toggle.setAttribute("aria-label", label(playing ? "pause" : "play"));
      sound.setAttribute("aria-label", label(v.muted ? "sound" : "mute"));
      full.setAttribute("aria-label", label("full"));
      seek.setAttribute("aria-label", label("seek"));
    }

    function play(muted) {
      if (muted !== undefined) v.muted = muted;
      if (v.ended) v.currentTime = 0;
      box.classList.add("started");
      box.classList.remove("ended");
      const p = v.play();
      // Sound was refused (no tap yet): play muted and let them turn it on.
      if (p) p.catch(() => { v.muted = true; v.play().catch(() => {}); sync(); });
    }

    q(".spot-start").addEventListener("click", () => play(false));
    toggle.addEventListener("click", () => (v.paused || v.ended ? play() : v.pause()));
    v.addEventListener("click", () => (v.paused ? play() : v.pause()));
    q(".spot-unmute").addEventListener("click", () => {
      v.muted = false;
      // The voice has only just begun without them: give them its start.
      if (autoNext && !box.classList.contains("on-next") && v.currentTime < 15) v.currentTime = 0;
      if (v.paused) play();
      sync();
    });
    let choseMute = false; // turned the sound off themselves: leave it off
    sound.addEventListener("click", () => { v.muted = !v.muted; choseMute = v.muted; sync(); });
    q(".spot-replay").addEventListener("click", () => {
      // Two videos in a row: again means from the first one.
      if (autoNext && box.classList.contains("on-next")) {
        box.classList.remove("on-next");
        v.src = small ? box.dataset.srcSm : box.dataset.src;
      }
      play(false);
    });

    // The end panel offers the longer walkthrough (data-next, data-next-sm,
    // data-next-poster): it takes over this same player, with sound.
    function playNext(muted) {
      box.classList.add("on-next");
      if (box.dataset.nextPoster) v.poster = box.dataset.nextPoster;
      v.src = small && box.dataset.nextSm ? box.dataset.nextSm : box.dataset.next;
      seek.value = 0;
      box.style.setProperty("--done", 0);
      play(muted);
    }
    const nextBtn = q(".spot-next");
    if (nextBtn && box.dataset.next) nextBtn.addEventListener("click", () => playNext(false));

    full.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (frame.requestFullscreen) frame.requestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // iPhone
    });

    seek.addEventListener("input", () => {
      if (v.duration) v.currentTime = (seek.value / 1000) * v.duration;
    });

    v.addEventListener("timeupdate", () => {
      const d = v.duration || 0;
      if (!d) return;
      seek.value = Math.round((v.currentTime / d) * 1000);
      box.style.setProperty("--done", (v.currentTime / d).toFixed(4));
      time.textContent = `${fmt(v.currentTime)} / ${fmt(d)}`;
    });
    v.addEventListener("loadedmetadata", () => { time.textContent = `0:00 / ${fmt(v.duration)}`; });
    ["play", "pause", "volumechange"].forEach((e) => v.addEventListener(e, sync));

    v.addEventListener("ended", () => {
      if (autoNext && !box.classList.contains("on-next")) { playNext(choseMute); return; }
      box.classList.add("ended");
      sync();
      if (document.fullscreenElement) document.exitFullscreen();
      if (box.dataset.go) {
        setTimeout(() => {
          if (box.classList.contains("ended")) location.href = box.dataset.go;
        }, 1500);
      } else if (after) {
        setTimeout(() => {
          if (box.classList.contains("ended")) after.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        }, 1800);
      }
    });

    // Scrolled away: stop, so it doesn't talk on in the background.
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && !v.paused) v.pause();
    }, { threshold: 0.2 }).observe(box);

    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    sync();

    // The QR page plays it at once; elsewhere a link to the box's #id does.
    if ("autoplay" in box.dataset) {
      box.classList.add("qr");
      play(true);
    } else if (box.id && (location.hash === `#${box.id}` ||
               // Stari linkovi. Element se više ne zove "reklama", jer blokeri
               // reklama (EasyList: ###reklama) sakriju sve sa tim id-om.
               (location.hash === "#reklama" && box.id === "sanko-video"))) {
      box.classList.add("qr");
      requestAnimationFrame(() => box.scrollIntoView({ block: "start" }));
      play(true);
    }
  }
})();
