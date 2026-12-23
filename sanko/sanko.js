/*
 * Šanko page: texts (EN / BS, shared language choice with the home page) and
 * the video tutorials: a block for each mode, with the parts of its video.
 */

const TEXT = {
  en: {
    "spot.play": "Watch the ad",
    "spot.sound": "Turn the sound on",
    "spot.end.title": "That's Šanko.",
    "spot.end.ask": "What would you like next?",
    "spot.end.after": "The video tutorials show every screen of the app.",
    "spot.read": "Video tutorials",
    "spot.read.sub": "How to use the app, step by step",
    "spot.next": "See the app at work",
    "spot.next.sub": "A second video · real app screens",
    "spot.next.tag": "New video · 2 min",
    "spot.call": "Want a demo at your place?",
    "spot.call.tel": "Call",
    "spot.details": "Video tutorials",
    "spot.replay": "Watch again",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.contact": "Contact",
    "footer.line": "A small studio for web, mobile, video and marketing.",
    "footer.explore": "Pages",
    "footer.follow": "Follow (soon)",
    "footer.top": "Back to top",
    "book.demo": "Get in touch",

    "page.title": "How to use Šanko",
    "page.lede": "What do you do at the end of a shift? Choose, and your video comes first. The videos are in Bosnian.",
    "mode.q": "What do you do at the end of a shift?",
    "kasa.end": "I only check the stock",
    "obracun.end": "I count the goods",
    "kasa.what": "Every order takes the goods off the stock by itself. At the end of the shift you only check it and hand over the money.",
    "obracun.what": "Orders don't change the stock. At the end of the shift you count the goods, and the app works out what was sold.",
    "play.all": "Play the whole video",
    "play.one": "Play the video",
    "now": "Now showing:",
    "next": "Next:",
    "parts.q": "Jump to a part",
    "g.start": "First steps",
    "g.orders": "Orders",
    "g.bar": "Bar",
    "g.goods": "Goods and expenses",
    "g.close": "End of shift",
    "g.owner": "Owner",
    "more.title": "If your café uses these too",
    "sef-smjene.title": "Several waiters",
    "sef-smjene.lede": "How the shift leader opens the shift, how the others join it, and how the money is handed over at the end.",
    "kuhinja.title": "The kitchen",
    "kuhinja.lede": "How to enter the ingredients of a dish, what the cook sees, and how to switch off a dish you don't have today.",
    "ad.title": "New to Šanko? Watch the ad.",
    "help.title": "Something not clear?",
    "help.text": "Call or write to us, and we will explain.",
  },
  bs: {
    "spot.play": "Pogledaj reklamu",
    "spot.sound": "Uključi zvuk",
    "spot.end.title": "To je Šanko.",
    "spot.end.ask": "Šta želite dalje?",
    "spot.end.after": "Video uputstva pokazuju svaki ekran aplikacije.",
    "spot.read": "Video uputstva",
    "spot.read.sub": "Kako se koristi, korak po korak",
    "spot.next": "Pogledaj aplikaciju u radu",
    "spot.next.sub": "Drugi video · stvarni ekrani aplikacije",
    "spot.next.tag": "Novi video · 2 min",
    "spot.call": "Želite demo u svom lokalu?",
    "spot.call.tel": "Pozovi",
    "spot.details": "Video uputstva",
    "spot.replay": "Pogledaj ponovo",
    "nav.services": "Usluge",
    "nav.work": "Radovi",
    "nav.contact": "Kontakt",
    "footer.line": "Mali studio za web, mobilne aplikacije, video i marketing.",
    "footer.explore": "Stranice",
    "footer.follow": "Pratite nas (uskoro)",
    "footer.top": "Na vrh",
    "book.demo": "Javite se",

    "page.title": "Kako se koristi Šanko",
    "page.lede": "Šta radite na kraju smjene? Izaberite, pa će vaš video biti prvi.",
    "mode.q": "Šta radite na kraju smjene?",
    "kasa.end": "Samo provjerim stanje",
    "obracun.end": "Brojim robu",
    "kasa.what": "Svaka narudžba sama skida robu sa stanja. Na kraju smjene samo provjerite stanje i predate novac.",
    "obracun.what": "Narudžbe ne skidaju robu sa stanja. Na kraju smjene prebrojite robu, a aplikacija izračuna šta je prodano.",
    "play.all": "Pusti cijeli video",
    "play.one": "Pusti video",
    "now": "Sada gledate:",
    "next": "Sljedeće:",
    "parts.q": "Izaberite dio videa",
    "g.start": "Prvi koraci",
    "g.orders": "Narudžbe",
    "g.bar": "Šank",
    "g.goods": "Roba i rashod",
    "g.close": "Kraj smjene",
    "g.owner": "Gazda",
    "more.title": "Ako vaš lokal koristi i ovo",
    "sef-smjene.title": "Više konobara",
    "sef-smjene.lede": "Kako šef smjene otvara smjenu, kako ostali ulaze u nju i kako se na kraju predaje novac.",
    "kuhinja.title": "Kuhinja",
    "kuhinja.lede": "Kako se za jelo upisuje normativ, šta vidi kuhar i kako se isključi jelo kojeg danas nema.",
    "ad.title": "Tek upoznajete Šanko? Pogledajte reklamu.",
    "help.title": "Nešto nije jasno?",
    "help.text": "Pozovite ili pišite, objasnit ćemo vam.",
  },
};

/*
 * The two videos. Each part: tab, start time, title BS, title EN. The times
 * are the narrator's, from the .srt files next to the source videos
 * (SANKO/marketing/tutorijal). The pictures are assets/sanko/uputstva/dio/
 * <mode>-<number of the part>.webp. A new cut needs new times and pictures.
 */
const VIDEOS = {
  kasa: {
    end: "9:46",
    parts: [
      ["start", "0:00", "Šta je Kasa", "What Kasa is"],
      ["start", "0:19", "Ko šta koristi", "Who uses what"],
      ["start", "0:39", "Prijava kodom i PIN-om", "Logging in with the code and PIN"],
      ["start", "0:59", "Započni smjenu", "Starting a shift"],
      ["orders", "1:16", "Početni ekran", "The home screen"],
      ["orders", "1:36", "Nova narudžba", "A new order"],
      ["orders", "1:56", "Slanje i stanje robe", "Sending it, and the stock"],
      ["orders", "2:15", "Ako nestane interneta", "If the internet goes down"],
      ["orders", "2:27", "Moje narudžbe", "My orders"],
      ["orders", "2:41", "Storno", "Cancelling an order"],
      ["bar", "2:56", "Narudžbe na šanku", "Orders at the bar"],
      ["bar", "3:18", "Kašnjenje i greška", "Late orders and mistakes"],
      ["goods", "3:28", "Ulaz robe", "Goods received"],
      ["goods", "3:47", "Rashod", "Expenses"],
      ["close", "4:03", "Pregled stanja", "Checking the stock"],
      ["close", "4:23", "Predaja novca", "Handing over the money"],
      ["close", "4:45", "Zaključenje smjene", "Closing the shift"],
      ["owner", "5:08", "Prijava i meni", "Login and menu"],
      ["owner", "5:27", "Obračun dana", "The day's settlement"],
      ["owner", "6:10", "Ispravke", "Corrections"],
      ["owner", "6:30", "Nezaključena smjena i PDF", "An unclosed shift, and PDF"],
      ["owner", "6:46", "Mjesečni izvještaj", "Monthly report"],
      ["owner", "7:05", "Prosjek", "Averages"],
      ["owner", "7:21", "Stanje robe", "Stock"],
      ["owner", "7:37", "Novi artikal", "A new item"],
      ["owner", "8:01", "Dodavanje robe i Excel", "Adding goods, and Excel"],
      ["owner", "8:22", "Radnici i statistika", "Staff and statistics"],
      ["owner", "9:00", "Stolovi", "Tables"],
      ["owner", "9:12", "Četiri pravila protiv grešaka", "Four rules that prevent mistakes"],
    ],
  },
  obracun: {
    end: "10:24",
    parts: [
      ["start", "0:00", "Šta je Obračun", "What Obračun is"],
      ["start", "0:20", "Ko šta koristi", "Who uses what"],
      ["start", "0:41", "Prijava kodom i PIN-om", "Logging in with the code and PIN"],
      ["start", "1:01", "Započni smjenu", "Starting a shift"],
      ["orders", "1:18", "Početni ekran", "The home screen"],
      ["orders", "1:38", "Nova narudžba", "A new order"],
      ["orders", "1:58", "Slanje na šank", "Sending it to the bar"],
      ["orders", "2:16", "Ako nestane interneta", "If the internet goes down"],
      ["orders", "2:28", "Moje narudžbe", "My orders"],
      ["orders", "2:42", "Storno", "Cancelling an order"],
      ["bar", "2:57", "Narudžbe na šanku", "Orders at the bar"],
      ["bar", "3:18", "Kašnjenje i greška", "Late orders and mistakes"],
      ["goods", "3:28", "Ulaz robe", "Goods received"],
      ["goods", "3:48", "Rashod", "Expenses"],
      ["close", "4:04", "Brojanje stanja", "Counting the stock"],
      ["close", "4:20", "Kafa i točeno piće", "Coffee and draught drinks"],
      ["close", "4:41", "Predaja novca", "Handing over the money"],
      ["close", "5:02", "Poređenje sa narudžbama", "Comparing with the orders"],
      ["close", "5:21", "Zaključenje smjene", "Closing the shift"],
      ["owner", "5:45", "Prijava i meni", "Login and menu"],
      ["owner", "6:03", "Obračun dana", "The day's settlement"],
      ["owner", "6:47", "Ispravke", "Corrections"],
      ["owner", "7:07", "Nezaključena smjena i PDF", "An unclosed shift, and PDF"],
      ["owner", "7:23", "Mjesečni izvještaj", "Monthly report"],
      ["owner", "7:42", "Prosjek", "Averages"],
      ["owner", "7:58", "Stanje robe", "Stock"],
      ["owner", "8:14", "Novi artikal", "A new item"],
      ["owner", "8:37", "Dodavanje robe i Excel", "Adding goods, and Excel"],
      ["owner", "8:59", "Radnici i statistika", "Staff and statistics"],
      ["owner", "9:36", "Stolovi", "Tables"],
      ["owner", "9:49", "Četiri pravila protiv grešaka", "Four rules that prevent mistakes"],
    ],
  },
};

(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seconds = (time) => time.split(":").reduce((m, s) => m * 60 + Number(s), 0);
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch {} },
  };

  let lang = "bs";
  const t = (key) => TEXT[lang][key] ?? TEXT.en[key] ?? "";

  /* ---- Players: a cover with a button, then the browser's own controls */

  function setupPlayer(box) {
    const video = $("video", box);
    let pending = null; // where to start once the video has loaded

    function play(at) {
      box.classList.add("started");
      video.controls = true;
      if (at !== undefined) {
        // Nothing is loaded before the first play, so the jump may have to wait.
        if (video.readyState) video.currentTime = at;
        else pending = at;
      }
      video.play().catch(() => {}); // refused or interrupted: the controls are there
    }
    video.addEventListener("loadedmetadata", () => {
      if (pending !== null) video.currentTime = pending;
      pending = null;
    });
    $(".player-start", box).addEventListener("click", () => {
      play();
      video.focus({ preventScroll: true });
    });
    return { box, video, play, waiting: () => pending !== null };
  }

  // Only one talks at a time. (Media events do not bubble: caught going down.)
  document.addEventListener("play", (e) => {
    for (const other of $$("video")) if (other !== e.target) other.pause();
  }, true);

  $$(".extra .player").forEach(setupPlayer);

  /* ---- One block: the video of a mode, and its parts behind six tabs */

  function setupBlock(block) {
    const mode = block.dataset.block;
    const { end, parts: rows } = VIDEOS[mode];
    const { box, video, play, waiting } = setupPlayer($(".player", block));
    const list = $(".parts", block);
    const tabs = $$(".tabs button", block);
    let group = "start"; // the open tab
    let now = null;      // the part being shown

    const parts = rows.map(([g, time, bs, en], i) => {
      const li = document.createElement("li");
      li.innerHTML = `<button class="part" type="button"><img src="../assets/sanko/uputstva/dio/${mode}-${String(i).padStart(2, "0")}.webp" alt="" width="240" height="180" loading="lazy" decoding="async"><span></span><time>${time}</time></button>`;
      const part = { group: g, at: seconds(time), until: seconds(rows[i + 1]?.[1] ?? end), bs, en, li, button: li.firstChild };
      part.button.addEventListener("click", () => goTo(part));
      return part;
    });
    list.append(...parts.map((p) => p.li));

    function goTo(part) {
      if (part.group !== group) openTab(part.group);
      play(part.at);
      show(part);
      showVideo();
    }

    // The parts sit under the video on a phone, and the list can be longer
    // than the screen: after a tap, bring the whole picture into view.
    function showVideo() {
      const top = box.getBoundingClientRect().top - $("#bar").offsetHeight - 12;
      if (top < 0) window.scrollBy({ top, behavior: reduceMotion ? "auto" : "smooth" });
    }

    function openTab(next, focus) {
      group = next;
      for (const tab of tabs) {
        const on = tab.dataset.group === group;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on) list.setAttribute("aria-labelledby", tab.id);
        if (on && focus) tab.focus();
      }
      for (const p of parts) p.li.hidden = p.group !== group;
    }

    // Marks the part being shown. Its tab opens too, unless the visitor is
    // looking through another one meanwhile.
    function show(part) {
      if (part === now) return;
      const following = !now || now.group === group;
      now = part;
      for (const p of parts) {
        p.button.classList.toggle("on", p === part);
        if (p === part) p.button.setAttribute("aria-current", "true");
        else p.button.removeAttribute("aria-current");
      }
      if (following && part.group !== group) openTab(part.group);
      write();
    }

    video.addEventListener("timeupdate", () => {
      if (waiting() || video.seeking) return;
      const at = video.currentTime;
      const part = parts.findLast((p) => p.at <= at + 0.3) || parts[0];
      show(part);
      part.button.style.setProperty("--p", Math.min(1, Math.max(0, (at - part.at) / (part.until - part.at))).toFixed(3));
    });

    // Starting the whole video: show the list where it starts.
    $(".player-start", box).addEventListener("click", () => { openTab(parts[0].group); show(parts[0]); });

    $("[data-next]", block).addEventListener("click", () => {
      const next = parts[parts.indexOf(now) + 1];
      if (next) goTo(next);
    });
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => openTab(tab.dataset.group));
      tab.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        openTab(tabs[(i + d + tabs.length) % tabs.length].dataset.group, true);
      });
    });

    function write() {
      for (const p of parts) $("span", p.button).textContent = p[lang];
      const next = now && parts[parts.indexOf(now) + 1];
      $("[data-now]", block).textContent = now ? now[lang] : "";
      $("[data-next]", block).hidden = !next;
      if (next) $("[data-next-title]", block).textContent = next[lang];
    }

    openTab(group);
    return { block, write, pause: () => video.pause() };
  }

  const holder = $("#blocks");
  const blocks = Object.fromEntries($$(".block").map((b) => [b.dataset.block, setupBlock(b)]));

  /* ---- The switch: the chosen mode comes first, the other stays below */

  function putFirst(mode, animate) {
    const swap = () => {
      $$(".pick").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      if (holder.firstElementChild !== blocks[mode].block) {
        for (const b of Object.values(blocks)) b.pause();
        holder.prepend(blocks[mode].block);
      }
    };
    if (animate && document.startViewTransition && !reduceMotion) document.startViewTransition(swap);
    else swap();
  }
  $$(".pick").forEach((b) => b.addEventListener("click", () => {
    putFirst(b.dataset.mode, true);
    history.replaceState(null, "", `#${b.dataset.mode}`); // the address can be sent on
  }));

  /* ---- Texts and the language switch (same choice as the home page) */

  function setLang(next) {
    lang = TEXT[next] ? next : "bs";
    root.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    store.set("fw-lang", lang);
    for (const b of Object.values(blocks)) b.write();
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---- Start */

  // Bosnian first; a visitor who picks EN keeps it on the next visit.
  setLang(store.get("fw-lang") || "bs");
  $("#year").textContent = new Date().getFullYear();

  // Kasa comes first, unless a link (sanko/#obracun) asks for the other one.
  // A link goes straight to its block.
  function follow() {
    const id = location.hash.slice(1);
    if (blocks[id]) putFirst(id);
    const target = /^[\w-]+$/.test(id) && document.getElementById(id);
    if (target) target.scrollIntoView();
  }
  window.addEventListener("hashchange", follow);
  follow(); // also: the texts above have changed the height of the page
})();
