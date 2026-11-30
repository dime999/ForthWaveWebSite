/*
 * Counting what visitors do, with GoatCounter (no cookies, no personal
 * data, nothing to consent to). Until ENDPOINT is filled in nothing is
 * loaded or sent.
 *
 * Counted, as events in the GoatCounter dashboard:
 *   izvor-<ref>       came with a link ending in ?ref=<ref>
 *   reklama-start     the ad started playing        reklama-kraj  it played to the end
 *   video2-start      the walkthrough started       video2-kraj   it played to the end
 *   klik-tekst        chose "read about the app"    klik-video2   chose the walkthrough
 *   kontakt-*         tapped call, Viber or WhatsApp (data-track on the link)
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

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = ENDPOINT;
  s.addEventListener("load", () => queue.splice(0).forEach(send));
  document.head.appendChild(s);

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
  const which = (v) => (v.closest("[data-spot]")?.classList.contains("on-next") ? "video2" : "reklama");
  document.addEventListener("playing", (e) => {
    if (e.target.tagName !== "VIDEO") return;
    const name = which(e.target);
    if (started.has(name)) return;
    started.add(name);
    send(`${name}-start`);
  }, true);
  document.addEventListener("ended", (e) => {
    if (e.target.tagName === "VIDEO") send(`${which(e.target)}-kraj`);
  }, true);
})();
