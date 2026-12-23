/*
 * Counting what visitors do, with GoatCounter (no cookies, no personal
 * data, nothing to consent to). Until ENDPOINT is filled in nothing is
 * loaded or sent.
 *
 * Counted, as events in the GoatCounter dashboard:
 *   izvor-<ref>       came with a link ending in ?ref=<ref>
 *   novi-posjetilac   first visit ever in this browser
 *   reklama-start     the ad started playing        reklama-kraj  it played to the end
 *   reklama-jedinstveno  the ad started for the first time ever in this browser
 *   reel-start        the homepage reel was opened (the silent loops are not counted)
 *   uputstvo-<name>-start / -kraj  a tutorial on the Šanko page (kasa, obracun...)
 *   video2-start      the walkthrough started       video2-kraj   it played to the end
 *   klik-tekst        chose the video tutorials    klik-video2   chose the walkthrough
 *   kontakt-*         tapped call or WhatsApp (data-track on the link)
 */
(() => {
  const ENDPOINT = "https://sanko.goatcounter.com/count";

  const queue = [];
  const send = (name) => {
    if (!ENDPOINT) return;
    const gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: name, title: name, event: true });
    else queue.push(name);
  };
  window.fwTrack = send;
  if (!ENDPOINT) return;

  // Sent once per browser. Only a "seen" mark is kept, and only after the
  // event really went out (not blocked, not switched off, not on localhost).
  const onceQueue = [];
  const once = (name) => {
    const gc = window.goatcounter;
    if (!gc || !gc.count) { onceQueue.push(name); return; }
    if (gc.filter && gc.filter()) return;
    try {
      if (localStorage.getItem(`fw-${name}`)) return;
      localStorage.setItem(`fw-${name}`, "1");
    } catch { return; } // no storage: we cannot tell, so do not count
    send(name);
  };

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = ENDPOINT;
  s.addEventListener("load", () => {
    queue.splice(0).forEach(send);
    onceQueue.splice(0).forEach(once);
  });
  document.head.appendChild(s);

  once("novi-posjetilac");

  const ref = new URLSearchParams(location.search).get("ref");
  if (ref) send(`izvor-${ref.replace(/[^\w-]/g, "").slice(0, 30)}`);

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-track], .spot-choice");
    if (!el) return;
    if (el.dataset.track) send(el.dataset.track);
    else send(el.classList.contains("spot-next") ? "klik-video2" : "klik-tekst");
  });

  // Media events do not bubble, so they are caught on the way down.
  const started = new Set();
  const which = (v) => {
    const spot = v.closest("[data-spot]");
    // data-count / data-count-next: names for a page with another order.
    if (spot) return spot.classList.contains("on-next") ? spot.dataset.countNext || "video2" : spot.dataset.count || "reklama";
    const tutorial = v.closest("[data-tutorial]");
    if (tutorial) return `uputstvo-${tutorial.dataset.tutorial}`;
    return v.id === "videoPlayer" ? "reel" : null; // the rest are silent loops
  };
  document.addEventListener("playing", (e) => {
    if (e.target.tagName !== "VIDEO") return;
    const name = which(e.target);
    if (!name || started.has(name)) return;
    started.add(name);
    send(`${name}-start`);
    if (name === "reklama") once("reklama-jedinstveno");
  }, true);
  document.addEventListener("ended", (e) => {
    const name = e.target.tagName === "VIDEO" && which(e.target);
    if (name) send(`${name}-kraj`);
  }, true);
})();
