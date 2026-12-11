/*
 * FourthWave: deep ocean.
 *
 *  1. Texts (EN / BS) and the language switch
 *  2. Smooth wheel scrolling (native scroll underneath, so sticky works)
 *  3. One frame loop: the sea, the hero logo, every scroll scene
 *  4. Reveals, nav state, service previews
 *  5. Dialogs (the showreel)
 *
 * Scroll scenes are sections with data-scene. Each frame they get
 * --p (0..1 through the section) and --e (eased); styles.css does the rest.
 */

/* ================================================================ Texts */

// Arrays are headline lines (each rises separately).
const TEXT = {
  en: {
    "spot.kicker": "An ad we made for Šanko",
    "spot.title": ["The whole story", "<em>in 33 seconds.</em>"],
    "spot.f.for": "Made for",
    "spot.f.fmt": "Format",
    "spot.f.len": "Length",
    "spot.lede": "How the waiter runs a shift and how the owner sees a shortage, told in half a minute. At the end of the video you choose what comes next.",
    "spot.play": "Watch the ad",
    "spot.sound": "Turn the sound on",
    "spot.end.title": "That's Šanko.",
    "spot.end.ask": "What would you like next?",
    "spot.end.after": "Every feature, the price and the common questions are in the text too.",
    "spot.read": "Read all about the app",
    "spot.read.sub": "Features, price, questions",
    "spot.next": "See the app at work",
    "spot.next.sub": "A second video · real app screens",
    "spot.next.tag": "New video · 2 min",
    "spot.call": "Want a demo at your place?",
    "spot.call.tel": "Call",
    "spot.more": "All the information about the Šanko app",
    "spot.details": "See how it works",
    "spot.replay": "Watch again",
    "spot.skip": "Skip to the details",
    "nav.services": "Services",
    "nav.video": "Video",
    "nav.contact": "Contact",
    "cta.talk": "Message us",
    "cta.call": "Call us",

    "hero.title": ["Lift your", "business", "<em>to the crest</em>", "<em>of the wave.</em>"],
    "hero.kicker": "Everything your business needs",
    "wall.foto": "Photography",
    "wall.video": "Video",
    "wall.app": "Šanko app",
    "wall.web": "Web",


    "svc.title": ["What we do,", "<em>and where to see it.</em>"],
    "svc.web": "Websites and web apps",
    "svc.web.d": "Built from scratch, not from a template. Šanko's web side is one: the owner opens it in a browser and sees every shift live.",
    "svc.web.tag": "Example · Šanko on a laptop",
    "svc.mobile": "Mobile apps",
    "svc.mobile.d": "Android and iOS apps. In the Šanko app, waiters run the whole shift on their phone: stock in, expenses, the count and the handover.",
    "svc.mobile.tag": "Example · the Šanko app",
    "svc.video": "Video editing",
    "svc.video.d": "Reels, ads and promo videos, cut for the network they go on. The reel further down and the Šanko ad are both ours.",
    "svc.video.tag": "Example · our reel",
    "svc.marketing": "Digital marketing",
    "svc.marketing.d": "Posts and paid campaigns on Instagram and Facebook, flyers with a QR code, and a count of who called or wrote afterwards.",
    "svc.marketing.tag": "Example · the Šanko campaign",
    "svc.lede": "Every service below has an example on this page: an app we built, a reel we cut, dishes we shot.",
    "svc.photo": "Photography",
    "svc.photo.d": "We shoot dishes, products and spaces on location, then lay the photos out as a menu, a catalogue or posts.",
    "svc.photo.tag": "Example · a restaurant menu",
    "svc.post.text": "Every shift under control.",
    "svc.post.cta": "Send message",
    "svc.post.sponsored": "Sponsored",
    "foto.title": ["Professional", "<em>photography.</em>"],
    "foto.lede": "Food and drink, products, interiors, events and people. We bring the light and the gear to your place, then edit every shot for the web, social media or print.",
    "foto.case": "One shoot: the dishes for a restaurant's new menu",
    "foto.k5": "Portraits",
    "foto.k4": "Events",
    "foto.k3": "Interiors",
    "foto.k2": "Products",
    "foto.k1": "Food and drink",
    "foto.prev": "Previous photo",
    "foto.next": "Next photo",



    "video.title": ["Video people", "<em>watch to the end.</em>"],
    "video.play": "Watch with sound",
    "video.tag": "Cuts from our work",
    "video.open": "Watch the whole reel with sound",
    "video.cuts": "cuts",
    "video.part": "Part",
    "video.hint": "Click any part to watch the whole reel with sound.",
    "video.f3.d": "A venue, a product or an evening, from the shoot to the finished video.",
    "video.f3": "Promo and events",
    "video.f2.d": "Short, clear and ending with what to do next. The Šanko ad below is ours.",
    "video.f2": "Ads",
    "video.f1.d": "Upright 9:16, a first second that stops the scroll and captions for watching without sound.",
    "video.f1": "Reels and TikTok",
    "video.lede": "We edit reels, ads and promo videos for venues and businesses. Below are cuts from jobs we have done.",


    "prod.tag": "Digital bar book",
    "prod.head": "See a shortage the moment it happens.",
    "prod.lede": "The waiter runs the shift on a phone and the owner sees every number live on a laptop, with no notebook or calculator. Šanko is our own product, used in bars every day.",
    "prod.s1": "A shift without the notebook",
    "prod.s1.d": "Quick entry and a clear view of stock without paper or a calculator.",
    "prod.s2": "Counting with pictures",
    "prod.s2.d": "No confusion about items; a new worker finds their way straight away.",
    "prod.s3": "A shortage shows up straight away",
    "prod.s3.d": "An exact view of the till and the stock at any moment.",
    "prod.w1": "Runs on Android, Windows and the web",
    "prod.w2": "Works even when the internet goes down",
    "prod.w3": "Staff training takes 15 minutes",
    "prod.w4": "A simple monthly subscription per venue",
    "prod.demo": "Get in touch",
    "prod.more": "All the information about the Šanko app",


    "contact.title": ["Message us", "<em>or call.</em>"],
    "contact.lede": "Tell us in a few sentences what you need; no finished plan required. Adem will ask about the rest.",
    "contact.wa": "A message is ready, just tap send",
    "contact.call": "Call us, Adem picks up",


    "footer.line": "FourthWave. Websites, apps, video, photography and marketing.",
    "footer.explore": "Navigation",
    "footer.follow": "Social media",
    "footer.top": "Back to top",

  },

  bs: {
    "spot.kicker": "Reklama koju smo napravili za Šanko",
    "spot.title": ["Cijela priča", "<em>za 33 sekunde.</em>"],
    "spot.f.for": "Za",
    "spot.f.fmt": "Format",
    "spot.f.len": "Trajanje",
    "spot.lede": "Kako konobar vodi smjenu i kako gazda vidi manjak, ispričano za pola minute. Na kraju videa birate šta dalje.",
    "spot.play": "Pogledaj reklamu",
    "spot.sound": "Uključi zvuk",
    "spot.end.title": "To je Šanko.",
    "spot.end.ask": "Šta želite dalje?",
    "spot.end.after": "Sve funkcije, cijene i česta pitanja imate i u tekstu.",
    "spot.read": "Pročitaj sve o aplikaciji",
    "spot.read.sub": "Funkcije, cijene, pitanja",
    "spot.next": "Pogledaj aplikaciju u radu",
    "spot.next.sub": "Drugi video · stvarni ekrani aplikacije",
    "spot.next.tag": "Novi video · 2 min",
    "spot.call": "Želite demo u svom lokalu?",
    "spot.call.tel": "Pozovi",
    "spot.more": "Sve informacije vezane za „Šanko“ aplikaciju",
    "spot.details": "Pogledaj kako radi",
    "spot.replay": "Pogledaj ponovo",
    "spot.skip": "Preskoči na detalje",
    "nav.services": "Usluge",
    "nav.video": "Video",
    "nav.contact": "Kontakt",
    "cta.talk": "Pišite nam",
    "cta.call": "Pozovite nas",

    "hero.title": ["Podignite", "svoj biznis", "<em>na vrh</em>", "<em>talasa.</em>"],
    "hero.kicker": "Sve što vašem biznisu treba",
    "wall.foto": "Fotografija",
    "wall.video": "Video",
    "wall.app": "Šanko aplikacija",
    "wall.web": "Web",


    "svc.title": ["Šta radimo,", "<em>i gdje to vidite.</em>"],
    "svc.web": "Web stranice i aplikacije",
    "svc.web.d": "Pravimo ih od nule, ne od šablona. Šankov web dio je jedna od njih: gazda ga otvori u pregledniku i vidi svaku smjenu uživo.",
    "svc.web.tag": "Primjer · Šanko na laptopu",
    "svc.mobile": "Mobilne aplikacije",
    "svc.mobile.d": "Aplikacije za Android i iOS. U Šanko aplikaciji konobar na telefonu vodi cijelu smjenu: ulaz robe, rashod, stanje i predaju.",
    "svc.mobile.tag": "Primjer · Šanko aplikacija",
    "svc.video": "Video montaža",
    "svc.video.d": "Reelsi, reklame i promo videi, montirani za mrežu na kojoj idu. Reel malo niže i reklama za Šanko su naš rad.",
    "svc.video.tag": "Primjer · naš reel",
    "svc.marketing": "Digitalni marketing",
    "svc.marketing.d": "Objave i plaćene kampanje na Instagramu i Facebooku, letci sa QR kodom, i brojanje ko je poslije toga pozvao ili pisao.",
    "svc.marketing.tag": "Primjer · kampanja za Šanko",
    "svc.lede": "Za svaku uslugu ispod imate primjer na ovoj stranici: aplikaciju koju smo napravili, video koji smo montirali, jela koja smo fotografisali.",
    "svc.photo": "Fotografija",
    "svc.photo.d": "Fotografišemo jela, proizvode i prostor na licu mjesta, pa od slika složimo jelovnik, katalog ili objave.",
    "svc.photo.tag": "Primjer · jelovnik restorana",
    "svc.post.text": "Svaka smjena pod kontrolom.",
    "svc.post.cta": "Pošalji poruku",
    "svc.post.sponsored": "Sponzorisano",
    "foto.title": ["Profesionalna", "<em>fotografija.</em>"],
    "foto.lede": "Hrana i piće, proizvodi, enterijeri, događaji i ljudi. Svjetlo i opremu donosimo na lokaciju, a svaku fotografiju obradimo za web, društvene mreže ili štampu.",
    "foto.case": "Jedno snimanje: jela za novi jelovnik restorana",
    "foto.k5": "Portreti",
    "foto.k4": "Događaji",
    "foto.k3": "Enterijeri",
    "foto.k2": "Proizvodi",
    "foto.k1": "Hrana i piće",
    "foto.prev": "Prethodna slika",
    "foto.next": "Sljedeća slika",



    "video.title": ["Video koji se", "<em>gleda do kraja.</em>"],
    "video.play": "Pogledaj sa zvukom",
    "video.tag": "Isječci iz naših radova",
    "video.open": "Pogledaj cijeli reel sa zvukom",
    "video.cuts": "kadrova",
    "video.part": "Dio",
    "video.hint": "Kliknite na bilo koji dio i pogledajte cijeli reel sa zvukom.",
    "video.f3.d": "Lokal, proizvod ili večer, od snimanja do gotovog videa.",
    "video.f3": "Promo i događaji",
    "video.f2.d": "Kratko, jasno i sa porukom šta dalje. Šanko reklama ispod je naš rad.",
    "video.f2": "Reklame",
    "video.f1.d": "Uspravno 9:16, prva sekunda koja zaustavi skrolanje i titlovi za gledanje bez zvuka.",
    "video.f1": "Reelsi i TikTok",
    "video.lede": "Montiramo reelse, reklame i promo videe za lokale i firme. Ispod su isječci iz poslova koje smo radili.",


    "prod.tag": "Digitalna šankerska knjiga",
    "prod.head": "Manjak se vidi istog trenutka.",
    "prod.lede": "Konobar vodi smjenu na telefonu, a gazda svaki broj vidi uživo na laptopu, bez sveske i digitrona. Šanko je naš proizvod i lokali ga koriste svaki dan.",
    "prod.s1": "Smjena bez sveske",
    "prod.s1.d": "Brzo kucanje i pregled stanja bez papira i digitrona.",
    "prod.s2": "Popis sa slikama",
    "prod.s2.d": "Nema zabune oko artikala, novi radnik se snalazi odmah.",
    "prod.s3": "Manjak se vidi odmah",
    "prod.s3.d": "Tačan uvid u stanje kase i robe u svakom trenutku.",
    "prod.w1": "Radi na Androidu, Windowsu i Webu",
    "prod.w2": "Radi i kad nestane interneta",
    "prod.w3": "Obuka osoblja traje 15 minuta",
    "prod.w4": "Jednostavna mjesečna pretplata po lokalu",
    "prod.demo": "Javite se",
    "prod.more": "Sve informacije vezane za „Šanko“ aplikaciju",


    "contact.title": ["Pišite", "<em>ili zovite.</em>"],
    "contact.lede": "Opišite u par rečenica šta vam treba, gotov plan nije potreban. Adem će vas pitati ostalo.",
    "contact.wa": "Poruka je spremna, samo pritisnite pošalji",
    "contact.call": "Pozovite, javlja se Adem",


    "footer.line": "FourthWave. Web stranice, aplikacije, video, fotografija i marketing.",
    "footer.explore": "Navigacija",
    "footer.follow": "Društvene mreže",
    "footer.top": "Na vrh",

  },
};

/*
 * Project details for the dialogs. Only what is known is filled in; an empty
 * description shows the "coming soon" line, an empty url hides the button.
 */

(() => {
  // A reload always starts from the top (and drops the #section).
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const navType = performance.getEntriesByType?.("navigation")[0]?.type;
  if (navType === "reload") {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
  }
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const step = (x, a, b) => clamp((x - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const easeInOutQuint = (x) => (x < 0.5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2);
  // Exponential smoothing that feels the same at 60 and 144 Hz.
  const follow = (rate, dt) => 1 - Math.exp(-rate * dt);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ============================================================ 1. Texts */

  let lang = "en";
  const t = (key) => TEXT[lang][key] ?? TEXT.en[key] ?? "";

  function renderLines(lines) {
    return lines.map((line, i) => `<span class="ln" style="--i:${i}"><span>${line}</span></span>`).join("");
  }

  function setLang(next) {
    lang = TEXT[next] ? next : "en";
    root.lang = lang === "bs" ? "bs" : "en";
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const value = t(key);
      el.innerHTML = Array.isArray(value) ? renderLines(value) : value;
    });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("fw-lang", lang); } catch {}
  }

  let saved = null;
  try { saved = localStorage.getItem("fw-lang"); } catch {}
  // Bosnian first; a visitor who picks EN keeps it on the next visit.
  setLang(saved || "bs");

  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ===================================================== 2. Smooth scroll */

  // The wheel moves a target; the page glides toward it. Touch keeps its
  // native momentum. Keyboard and scrollbar still work as usual.
  let scrollCur = window.scrollY;
  let scrollTgt = scrollCur;
  let gliding = false;
  let jumping = false;
  let introRunning = false;
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
  const dialogOpen = () => Boolean($("dialog[open]"));

  if (!reduceMotion) {
    window.addEventListener("wheel", (e) => {
      if (introRunning || jumping) { e.preventDefault(); return; }
      if (e.ctrlKey || dialogOpen()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target.closest("textarea, select")) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!gliding) scrollCur = scrollTgt = window.scrollY;
      scrollTgt = clamp(scrollTgt + e.deltaY * unit, 0, maxScroll());
      gliding = true;
    }, { passive: false });

    window.addEventListener("touchstart", () => { gliding = false; }, { passive: true });
  }

  window.addEventListener("scroll", () => {
    // Someone else moved the page (keys, scrollbar, touch): follow them.
    if (!gliding || Math.abs(window.scrollY - scrollCur) > 60) {
      gliding = false;
      scrollCur = scrollTgt = window.scrollY;
    }
  }, { passive: true });

  function glideTo(y) {
    const top = clamp(y, 0, maxScroll());
    if (reduceMotion) { window.scrollTo(0, top); return; }
    scrollCur = window.scrollY;
    scrollTgt = top;
    gliding = true;
  }

  const heroTravel = () => { const h = document.querySelector(".hero"); return h ? h.offsetHeight - window.innerHeight : 0; };

  // In-page links land where each scene looks finished.
  function anchorTop(el) {
    const top = el.getBoundingClientRect().top + window.scrollY;
    if (el.id === "top") return 0;
    // The Šanko ad: the player in the middle of the screen.
    const ad = el.querySelector(":scope > .spot");
    if (ad) {
      const r = ad.getBoundingClientRect();
      return r.top + window.scrollY - Math.max(0, (window.innerHeight - r.height) / 2) + 20;
    }
    if (el.matches("[data-scene]")) {
      const travel = el.offsetHeight - window.innerHeight;
      const at = el.id === "sanko-app" ? 0.2 : 0.62;
      return top + travel * at;
    }
    return top - 40;
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault();
    jumpTo(anchorTop(target));
  });

  // Gliding past several heavy scenes stutters, so a far jump hides the move
  // behind the wave: roll in, move while covered, roll on off the top.
  const jump = document.getElementById("jump");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Resolves when el's transform transition ends, or after ms at the latest.
  const settled = (el, ms) => new Promise((r) => {
    const done = (e) => { if (!e || e.propertyName === "transform") { el.removeEventListener("transitionend", done); r(); } };
    el.addEventListener("transitionend", done);
    setTimeout(done, ms);
  });

  async function jumpTo(y) {
    const top = clamp(y, 0, maxScroll());
    if (reduceMotion || !jump || Math.abs(top - window.scrollY) < window.innerHeight * 1.3) {
      glideTo(top);
      return;
    }
    if (jumping) return;
    jumping = true;
    gliding = false;
    jump.classList.remove("out");
    jump.classList.add("in");
    await settled(jump.querySelector(".d"), 900); // the dark sheet covers last
    window.scrollTo(0, top);
    scrollCur = scrollTgt = top;
    await wait(150); // let the scenes draw their new state under the cover
    jump.classList.replace("in", "out");
    await settled(jump.querySelector(".y"), 1000); // the yellow sheet leaves last
    jump.classList.remove("out");
    jumping = false;
  }

  /* ==================================================== 3. Frame loop */

  const bar = $("#bar");
  const hero = $(".hero");
  const heroLogo = $("#heroLogo");
  const heroLogoInner = $(".logo", heroLogo);
  const heroCopy = $("#heroCopy");
  // Where each tracked block sits in the page, read only when the layout
  // changes. The frame loop works from these and scrollY, so it never makes
  // the browser lay the page out again between two style writes.
  const boxes = new Map();
  function cacheBoxes() {
    const y = window.scrollY;
    boxes.forEach((b, el) => {
      const r = el.getBoundingClientRect();
      b.top = r.top + y;
      b.h = r.height;
    });
  }
  function track(el) { if (el && !boxes.has(el)) boxes.set(el, { top: 0, h: 0 }); return el; }
  let sy = window.scrollY;
  const rectOf = (el) => {
    const b = boxes.get(el);
    const top = b.top - sy;
    return { top, bottom: top + b.h, height: b.h };
  };

  const scenes = $$("[data-scene]").map((el) => ({ el, name: el.dataset.scene, p: -1, v: -1, vin: -1, pin: -1 }));
  const seaZones = $$("[data-sea]");
  const navLinks = $$(".bar-nav a");

  const layer = (name) => $(`[data-layer="${name}"]`);
  const L = {
    band: layer("band"),
    box: layer("box"),
    wave: layer("wave"),
    fourth: layer("fourth"),
    wordWave: layer("word-wave"),
    dot: layer("dot"),
  };
  const glow = $("#heroGlow");
  const waveFront = $(".hero-wave.front");
  const waveBack = $(".hero-wave.back");
  let waveKey = "";
  const horizonLine = $("#heroLine");
  const flash = $("#heroFlash");

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let narrow = vw <= 960;
  let heroBox;
  const RATIO = 2437 / 7010;

  function measure() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    narrow = vw <= 960;
    const gutter = clamp(vw * 0.04, 20, 64);
    const start = narrow
      ? { w: vw - gutter * 2, cx: vw / 2, cy: vh * 0.44 }
      : { w: Math.min(vw * 0.7, 1180), cx: vw / 2, cy: vh * 0.5 };
    let end;
    if (narrow) {
      // Phones: the headline fills the bottom, so the logo settles in the
      // room left between the top bar and the headline, never over it.
      const bar = parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 76;
      const top = bar + 8;
      const room = Math.max(0, heroCopy.offsetTop - 16 - top);
      const w = Math.max(120, Math.min(vw - gutter * 2, room / RATIO));
      end = { w, cx: vw / 2, cy: top + Math.max(room, w * RATIO) / 2 };
    } else {
      // Beside the wall: the logo settles on the left, just above the headline.
      const w = Math.min(vw * 0.24, 360);
      const bar = parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 76;
      end = { w, cx: gutter + w / 2, cy: Math.max(bar + 12 + (w * RATIO) / 2, heroCopy.offsetTop - 30 - (w * RATIO) / 2) };
    }
    heroBox = { start, end };
    heroLogo.style.width = `${start.w}px`;

    sizeSea();
    cacheBoxes();
  }

  /* ---- Hero */

  let mx = 0;
  let my = 0;
  let pmx = 0;
  let pmy = 0;

  /*
   * The intro, on its own clock (ms since the logo images have loaded):
   *
   *    0 -  950   a spark: the full stop lights up in the dark and beats twice
   *  850 - 1250   it tears open into a yellow horizon line over a calm sea
   * 1150 - 1650   the yellow plate unfolds out of that line
   * 1400 - 2200   the wave surges up from below and crashes onto the plate
   * 1950 - 2400   the blue block slices in from the left
   * 2250 - 2900   "fourth" and "wave" punch up out of the block
   * 2800 - 3250   the full stop flies back in an arc and lands: flash, shock, shine
   *
   * The logo's wave is the only wave: the sea stays calm until it lands, then
 * each landing sends a ring through it and shakes the logo.
   */
  const T_DOT = [0, 950];
  const T_LINE = [850, 1250];
  const T_BAND = [1150, 1650];
  const T_WAVE = [1400, 2200];
  const T_BOX = [1950, 2400];
  const T_FOURTH = [2250, 2750];
  const T_WORD = [2400, 2900];
  const T_LAND = [2800, 3250];
  const FINAL_AT = T_LAND[0] + (T_LAND[1] - T_LAND[0]) * 0.55;
  const INTRO_END = 3500;
  const DOT_X = 0.5 - (0.860485 + 0.0086305); // from its place to the logo centre, share of width
  const DOT_Y = 0.5 - (0.6627 + 0.024620);    // share of height

  let introStart = -1; // -1 waiting for images; 0 skipped
  let introT = 0;
  let assembled = 0;
  let shakeAmp = 0;
  let glowAmp = 0;
  let flashAmp = 0;
  let camera = 1;
  const hits = new Set();
  const shocks = [];

  const span = ([a, b]) => clamp((introT - a) / (b - a));
  // Damped spring 0 -> 1 with one clear overshoot.
  const spring = (t, k = 6.2, w = 10.5) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-k * t) * Math.cos(w * t));
  const expoOut = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

  function shock(strength, time, at = 0.5) {
    const { start } = heroBox;
    shocks.push({ t0: time, x: start.cx + (at - 0.5) * start.w, y: start.cy, s: strength });
    shakeAmp = Math.max(shakeAmp, 11 * strength);
    glowAmp = Math.max(glowAmp, 0.6 * strength);
  }

  // Fires once per name when the moment comes (only while the intro really plays).
  function hit(name, when, strength, time, at) {
    if (hits.has(name) || introT < when) return;
    hits.add(name);
    if (introStart > 0) shock(strength, time, at);
  }

  function renderHero(p, time) {
    const W = heroBox.start.w;
    const H = W * RATIO;
    pmx += (mx - pmx) * 0.05;
    pmy += (my - pmy) * 0.05;
    const ink = (el, away) => { el.style.filter = away > 0.002 ? `invert(${Math.min(0.92, away).toFixed(3)})` : ""; };

    // 1. Spark, then the dot flies home in an arc at the very end.
    const born = spring(span([0, 520]), 5, 9);
    const beat = Math.max(0, Math.sin(clamp((introT - 420) / 520) * Math.PI * 2)) * 0.45;
    const tear = easeInOut(span([780, 980]));         // the spark stretches into the line
    const home = spring(span(T_LAND), 5.5, 9.5);
    const arc = Math.sin(clamp(span(T_LAND) * 1.4) * Math.PI) * -0.55; // lifts on the way
    const waiting = introT < T_LAND[0];
    const dotX = waiting ? DOT_X * W : DOT_X * W * (1 - home);
    const dotY = waiting ? DOT_Y * H : (DOT_Y * H + arc * H) * (1 - home);
    const dotScale = waiting ? (born * 3.2 + beat * 2) * (1 - tear) : 0.4 + 0.6 * home;
    L.dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 40px) scale(${Math.max(0, dotScale).toFixed(3)})`;
    L.dot.style.opacity = waiting ? (1 - tear).toFixed(3) : clamp(span(T_LAND) * 6).toFixed(3);
    ink(L.dot, waiting ? 0.92 : 0.92 * (1 - home));

    // 2. The horizon line tears out of the spark, then becomes the plate.
    const lineOut = expoOut(span(T_LINE));
    const lineGone = easeOut(span([T_BAND[0] + 80, T_BAND[0] + 380]));
    horizonLine.style.transform = `scaleX(${lineOut.toFixed(4)})`;
    horizonLine.style.opacity = (Math.min(1, lineOut * 3) * (1 - lineGone)).toFixed(3);

    // 3. The plate unfolds from the line.
    const band = spring(span(T_BAND), 6.5, 11);
    L.band.style.transform = `scaleY(${Math.max(0.004, band).toFixed(4)}) scaleX(${(0.55 + 0.45 * easeOut(span(T_BAND))).toFixed(4)})`;
    L.band.style.opacity = introT > T_BAND[0] ? "1" : "0";

    // 4. The wave surges up from below and crashes into place.
    const surge = spring(span(T_WAVE), 5.2, 9);
    const wLeft = 1 - surge;
    // Never behind the plate, even when the spring overshoots (3D depth sorting).
    const wZ = 1 + Math.max(0, wLeft) * 260;
    L.wave.style.transform =
      `translate3d(${(wLeft * 0.12 * W).toFixed(1)}px, ${(wLeft * 1.1 * H).toFixed(1)}px, ${wZ.toFixed(1)}px) ` +
      `rotateZ(${(wLeft * -14).toFixed(2)}deg) scale(${(1 + wLeft * 0.9).toFixed(4)})`;
    L.wave.style.opacity = clamp(span(T_WAVE) * 5).toFixed(3);
    ink(L.wave, Math.max(0, wLeft) * 1.3);
    hit("wave", T_WAVE[0] + 220, 1.15, time, 0.6);

    // 5. The blue block slices in from the left.
    const cut = expoOut(span(T_BOX));
    const squash = spring(span(T_BOX), 7, 12);
    L.box.style.clipPath = `inset(0 ${((1 - cut) * 100).toFixed(2)}% 0 0)`;
    L.box.style.transform = `scaleY(${(0.6 + 0.4 * squash).toFixed(4)})`;
    L.box.style.opacity = introT > T_BOX[0] ? "1" : "0";
    hit("box", T_BOX[0] + 120, 0.55, time, 0.35);

    // 6. The words punch up out of the block.
    for (const [el, t, name, at] of [[L.fourth, T_FOURTH, "fourth", 0.33], [L.wordWave, T_WORD, "word", 0.68]]) {
      const u = spring(span(t), 6, 11);
      const lift = 1 - u;
      el.style.transform = `translate3d(0, ${(lift * 0.55 * H).toFixed(1)}px, 2px) skewY(${(lift * 9).toFixed(2)}deg) scale(${(1 + lift * 0.25).toFixed(4)})`;
      el.style.clipPath = `inset(${(Math.max(0, lift) * -40).toFixed(1)}% -10% ${(Math.max(0, lift) * 100).toFixed(1)}% -10%)`;
      el.style.opacity = clamp(span(t) * 6).toFixed(3);
      hit(name, t[0] + 140, 0.5, time, at);
    }

    // 7. Home: flash, the biggest ring, a sweep of light.
    if (!hits.has("final") && introT >= FINAL_AT) {
      hits.add("final");
      if (introStart > 0) {
        shock(1.6, time, 0.87);
        flashAmp = 0.55;
        heroLogoInner.classList.add("shine");
      }
    }
    const since = introT - FINAL_AT;
    const punch = since < 0 || introStart <= 0 ? 0 : 0.06 * Math.exp(-since / 240) * Math.cos(since / 62);

    // Camera: starts close and settles back while everything lands.
    camera = 1 + 0.16 * (1 - easeOut(clamp(introT / 3300)));
    shakeAmp *= 0.86;
    glowAmp *= 0.95;
    flashAmp *= 0.88;
    flash.style.opacity = flashAmp.toFixed(3);
    const shakeX = shakeAmp * Math.sin(time * 0.11);
    const shakeY = shakeAmp * 0.6 * Math.cos(time * 0.137);

    // The finished logo leans gently toward the pointer.
    const done = step(assembled, 0.93, 1);
    heroLogoInner.style.transform =
      `rotateY(${(pmx * 6 * done).toFixed(2)}deg) rotateX(${(-pmy * 4 * done).toFixed(2)}deg)`;

    // Scrolling moves it aside to make room for the headline.
    // Once the logo has landed it moves aside by itself and the wall and
    // the headline come in; no scrolling needed.
    const m = easeInOut(clamp((introT - (INTRO_END - 250)) / 1100));
    const { start, end } = heroBox;
    const w = lerp(start.w, end.w, m);
    const cx = lerp(start.cx, end.cx, m) + shakeX;
    const cy = lerp(start.cy, end.cy, m) + shakeY;
    const breathe = (1 + Math.sin(time * 0.0012) * 0.006 * done * (1 - m) + punch) * lerp(camera, 1, m);
    heroLogo.style.transform = `translate3d(${(cx - w / 2).toFixed(1)}px, ${(cy - (w * RATIO) / 2).toFixed(1)}px, 0) scale(${((w / start.w) * breathe).toFixed(4)})`;
    glow.style.opacity = ((glowAmp + 0.22 * done + born * 0.35 * (1 - tear)) * (1 - m * 0.7)).toFixed(3);

    // The live wave under the headline rises with the scroll and leans
    // toward the pointer.
    if (waveFront) {
      const key = `${m.toFixed(3)}|${pmx.toFixed(3)}|${pmy.toFixed(3)}`;
      if (key !== waveKey) {
        waveKey = key;
        waveFront.style.transform = `translate3d(${(pmx * -2.2).toFixed(3)}vw, ${((1 - m) * 7 + pmy * -1).toFixed(3)}vh, 0) scale(${(0.9 + m * 0.14).toFixed(4)})`;
        waveBack.style.transform = `scaleX(-1) translate3d(${(pmx * -1.2).toFixed(3)}vw, ${((1 - m) * 4).toFixed(3)}vh, 0)`;
      }
    }

    // On phones the logo passes through the headline's space, so the words
    // wait until it has nearly settled.
    if (m > (narrow ? 0.7 : 0.35)) heroCopy.classList.add("in");
  }

  /* ---- Scenes */

  function sceneProgress(r) {
    const travel = r.height - vh;
    return travel > 0 ? clamp(-r.top / travel) : r.top < 0 ? 1 : 0;
  }


  function renderScenes(time, dt) {
    const k = reduceMotion ? 1 : follow(9, dt);
    for (const s of scenes) {
      const r = rectOf(s.el);
      const target = reduceMotion ? 1 : sceneProgress(r);
      const enter = reduceMotion ? 1 : clamp(1 - r.top / vh);
      // A second, lighter smoothing on top of the scroll keeps every scene
      // silky, also when scrolling by touch or keyboard.
      s.v = s.v < 0 ? target : s.v + (target - s.v) * k;
      s.vin = s.vin < 0 ? enter : s.vin + (enter - s.vin) * k;
      if (Math.abs(target - s.v) < 0.0004) s.v = target;
      const p = s.v;
      if (s.name === "hero") { renderHero(p, time); continue; }
      if (Math.abs(p - s.p) < 0.0002 && Math.abs(s.vin - s.pin) < 0.0002) continue;
      s.p = p;
      s.pin = s.vin;
      s.el.style.setProperty("--p", p.toFixed(4));
      s.el.style.setProperty("--in", easeOut(s.vin).toFixed(4));

    }
  }

  /* ---- Fixed chrome, parallax */

  let currentNav = "";
  let currentSection = null;
  let chromePast = null;
  let lastRead = "";
  let pageMax = 1;
  const readBar = document.createElement("i");
  readBar.className = "read-bar";
  readBar.setAttribute("aria-hidden", "true");
  document.body.append(readBar);
  const navZones = {};
  ["services", "video", "sanko", "sanko-app", "contact"].forEach((id) => { navZones[id] = track(document.getElementById(id)); });

  function renderChrome() {
    const past = rectOf(hero).bottom < vh * 0.55;
    if (past !== chromePast) {
      chromePast = past;
      bar.classList.toggle("docked", reduceMotion || past);
      bar.classList.toggle("solid", past);
      document.body.classList.toggle("past-hero", past);
    }
    const read = (sy / Math.max(1, pageMax)).toFixed(4);
    if (read !== lastRead) { lastRead = read; readBar.style.transform = `scaleX(${read})`; }

    const mid = vh * 0.5;
    let section = "";
    for (const id of ["services", "video", "sanko", "sanko-app", "contact"]) {
      const r = rectOf(navZones[id]);
      if (r.top <= mid && r.bottom > mid) section = id;
    }
    const nav = section === "sanko-app" ? "sanko" : section;
    if (section !== currentSection) {
      currentSection = section;
      document.body.classList.toggle("at-contact", section === "contact");
    }
    if (nav !== currentNav) {
      currentNav = nav;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${nav}`));
    }
  }

  /* ---- The sea: wave lines in perspective, stirred by scroll and pointer */

  const sea = $("#sea");
  const ctx = sea.getContext("2d");
  let dpr = 1;
  let seaW = 0;
  let seaH = 0;
  let seaAlpha = 1;
  let phase = 0;
  let swell = 1;
  let lastY = window.scrollY;
  let px = -9999;
  let pEnergy = 0;
  let seaOp = "";

  function sizeSea() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    seaW = window.innerWidth;
    seaH = window.innerHeight;
    sea.width = Math.round(seaW * dpr);
    sea.height = Math.round(seaH * dpr);
  }

  function seaTarget() {
    const mid = vh * 0.5;
    for (const zone of seaZones) {
      const r = rectOf(zone);
      if (r.top <= mid && r.bottom > mid) return Number(zone.dataset.sea);
    }
    return 0.3;
  }

  function drawSea(time) {
    const y = sy;
    const v = y - lastY;
    lastY = y;
    phase += v * 0.0026;
    swell += (1 + Math.min(Math.abs(v) * 0.018, 1.3) - swell) * 0.05;
    pEnergy *= 0.97;
    seaAlpha += (seaTarget() - seaAlpha) * 0.05;
    const op = seaAlpha.toFixed(3);
    if (op !== seaOp) { seaOp = op; sea.style.opacity = op; }
    if (seaAlpha < 0.01) return;

    const T = time * 0.001;
    const W = seaW;
    const H = seaH;
    const rise = easeInOut(clamp((introT - 850) / 1600));
    const reveal = expoOut(clamp((introT - 900) / 900)) * W * 0.56;
    for (let j = shocks.length - 1; j >= 0; j--) if (time - shocks[j].t0 > 2400) shocks.splice(j, 1);
    const lines = narrow ? 26 : 36;
    const horizon = H * 0.5;
    const stepX = narrow ? 10 : 8;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;

    for (let i = 0; i < lines; i++) {
      const z = i / (lines - 1);
      const base = horizon + (H - horizon + 80) * Math.pow(z, 1.75);
      const amp = (3 + 52 * z * z) * swell * (0.08 + 0.92 * rise);
      const f = 0.0032 * (1.6 - z);
      const crest = i === Math.round(lines * 0.62);

      ctx.beginPath();
      let started = false;
      for (let x = -stepX; x <= W + stepX; x += stepX) {
        let n =
          Math.sin(x * f + T * 0.5 + i * 0.42 + phase) * 0.55 +
          Math.sin(x * f * 2.7 - T * 0.85 + i * 0.9 - phase * 0.6) * 0.28 +
          Math.sin(x * 0.0011 + T * 0.22 + i * 0.13) * 0.6;
        if (pEnergy > 0.01) {
          const d = x - px;
          n += Math.exp(-(d * d) / 26000) * Math.sin(T * 3 - Math.abs(d) * 0.028) * 1.1 * pEnergy * z;
        }
        // Rings spreading out from where the logo landed (squashed by perspective).
        for (const sh of shocks) {
          const age = time - sh.t0;
          const d = Math.hypot(x - sh.x, (base - sh.y) * 2.4);
          const ring = (d - age * 0.95) / 80;
          n += Math.exp(-ring * ring) * sh.s * 1.7 * Math.exp(-age / 850) * (0.35 + z);
        }
        const yy = base + n * amp;
        if (crest && Math.abs(x - W / 2) > reveal) { started = false; continue; }
        if (!started) { ctx.moveTo(x, yy); started = true; }
        else ctx.lineTo(x, yy);
      }
      if (crest) {
        ctx.strokeStyle = `rgba(255, 181, 0, ${(0.55 * z + 0.4 * glowAmp).toFixed(3)})`;
        ctx.lineWidth = 1.3;
      } else {
        ctx.strokeStyle = `rgba(0, 150, 255, ${((0.04 + 0.42 * Math.pow(z, 1.4)) * rise).toFixed(3)})`;
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    }
  }

  /* ---- The loop */

  let lastTime = 0;

  function frame(time) {
    const dt = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 1 / 60);
    lastTime = time;
    if (gliding) {
      scrollCur += (scrollTgt - scrollCur) * follow(6.5, dt);
      if (Math.abs(scrollTgt - scrollCur) < 0.4) { scrollCur = scrollTgt; gliding = false; }
      window.scrollTo(0, scrollCur);
    }
    if (introStart > 0) {
      introT = time - introStart;
      assembled = clamp(introT / INTRO_END);
      if (introRunning && introT >= INTRO_END - 200) {
        introRunning = false;
        root.style.overflow = "";
        // The logo is together: carry on down to where the headline is in.
        if (window.scrollY < 40) glideTo(heroTravel() * 0.8);
      }
    }
    sy = window.scrollY;
    renderScenes(time, dt);
    renderChrome();
    drawSea(time);
    if (!reduceMotion) requestAnimationFrame(frame);
  }

  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / vw) * 2 - 1;
    my = (e.clientY / vh) * 2 - 1;
    px = e.clientX;
    pEnergy = Math.min(1, pEnergy + 0.08);
  }, { passive: true });

  window.addEventListener("resize", () => {
    measure();
    recache();
    scenes.forEach((s) => { s.p = -1; });
    if (reduceMotion) frame(performance.now());
  });

  scenes.forEach((s) => track(s.el));
  seaZones.forEach(track);
  track(hero);
  const recache = () => { pageMax = maxScroll(); cacheBoxes(); };
  measure();
  recache();
  // Images, fonts and the language change the page height: read the layout
  // again then (once per frame at most).
  if ("ResizeObserver" in window) {
    let queued = false;
    new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; recache(); });
    }).observe(document.body);
  }
  window.addEventListener("load", recache);
  // The headline changes height with the language and once the fonts load;
  // the phone layout places the logo above it, so measure again then.
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => measure());
    ro.observe(heroCopy);
  }
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) window.scrollTo(0, anchorTop(target));
  }
  requestAnimationFrame(frame);
  playIntro();

  /* ---- Intro: the logo puts itself together while the page loads */

  // The loading screen stays at least a moment, fills its bar, then lifts.
  // Resolves when the lift is far enough along for the intro to start.
  function liftLoader() {
    const loader = $("#loader");
    if (!loader) return Promise.resolve();
    const hold = Math.max(0, 900 - performance.now());
    return new Promise((resolve) => {
      setTimeout(() => {
        loader.classList.add("full");
        setTimeout(() => {
          loader.classList.add("done");
          setTimeout(resolve, reduceMotion ? 0 : 420);
          setTimeout(() => loader.remove(), 1400);
        }, reduceMotion ? 0 : 260);
      }, hold);
    });
  }

  function playIntro() {
    const pieces = Object.values(L).filter((el) => el.tagName === "IMG");
    const loaded = Promise.all(pieces.map((img) => (img.decode ? img.decode().catch(() => {}) : Promise.resolve())));
    const timeout = new Promise((resolve) => setTimeout(resolve, 2500));

    const fonts = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    const ready = Promise.race([Promise.all([loaded, fonts]), timeout]);

    if (reduceMotion || window.scrollY > 40) {
      introStart = 0;
      introT = 1e9;
      assembled = 1;
      heroLogo.classList.add("ready");
      ready.then(liftLoader);
      return;
    }

    introRunning = true;
    root.style.overflow = "hidden";
    ready.then(liftLoader).then(() => {
      heroLogo.classList.add("ready");
      requestAnimationFrame((now) => { introStart = now; });
    });
  }

  /* ================================ 4. Reveals, service cards, the slider */

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  }, { threshold: 0, rootMargin: "0px 0px -9% 0px" });
  $$(".rv").forEach((el) => io.observe(el));

  /* ---- Services: split panels. Wide screens open the panel under the
     pointer or focus; on a phone each card lights up while on screen. A lit
     panel's device turns through its screens and plays its video. */
  const spPanels = $$("#sx .sp-panel");
  const spWide = window.matchMedia("(min-width: 961px)");
  let spSeen = false;

  function spLight(panel, on) {
    panel.classList.toggle("on", on);
    const video = $("video", panel);
    if (!video) return;
    if (on && spSeen && !reduceMotion) {
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    } else video.pause();
  }
  const spFocus = (i) => spPanels.forEach((panel, k) => spLight(panel, k === i));

  spPanels.forEach((panel, i) => {
    const open = () => { if (spWide.matches && !panel.classList.contains("on")) spFocus(i); };
    panel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") open(); });
    panel.addEventListener("focusin", open);
    panel.addEventListener("click", (e) => {
      if (panel.classList.contains("on")) return;
      e.preventDefault();
      spFocus(i);
    });
  });

  const spSection = $("#sx");
  if (spSection) {
    new IntersectionObserver(([e]) => {
      spSeen = e.isIntersecting;
      const lit = spPanels.find((panel) => panel.classList.contains("on"));
      if (lit) spLight(lit, true);
    }, { threshold: 0.1 }).observe(spSection);
  }

  // Phones: the strips. Every open strip gets the height of the tallest
  // one, so the section keeps one length whichever is open. While the
  // section is on screen the strips open one after another; a thin bar
  // across the open one runs out first (CSS), and when it does the next
  // strip opens. A tap opens any strip and starts its bar again.
  function spSize() {
    if (!spSection || spWide.matches) return;
    let h = 0;
    spPanels.forEach((panel) => {
      h = Math.max(h, $(".sp-device", panel).offsetHeight + $(".sp-info", panel).offsetHeight);
    });
    spSection.style.setProperty("--sp-open", `${h}px`);
  }
  if (spSection) {
    new IntersectionObserver(([e]) => {
      spSection.classList.toggle("run", e.isIntersecting && !reduceMotion);
    }, { rootMargin: "-30% 0px -30% 0px" }).observe(spSection);
    spSection.addEventListener("animationend", (e) => {
      if (e.animationName !== "sp-timer" || spWide.matches) return;
      const at = spPanels.findIndex((panel) => panel.classList.contains("on"));
      spFocus((at + 1) % spPanels.length);
    });
  }
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => spSize());
    spPanels.forEach((panel) => ro.observe($(".sp-info", panel)));
  }
  spSize();
  spWide.addEventListener("change", () => {
    if (spWide.matches) spFocus(0);
    else spSize();
  });

  if (!reduceMotion) {
    setInterval(() => {
      if (document.hidden || !spSeen) return;
      $$("#sx .sp-panel.on [data-cycle]").forEach((box) => {
        const all = [...box.children].filter((el) => el.tagName === "IMG");
        const at = all.findIndex((el) => el.classList.contains("on"));
        all[at].classList.remove("on");
        all[(at + 1) % all.length].classList.add("on");
      });
      $$("#sx .sp-panel.on [data-stack]").forEach((stack) => {
        const figs = [...stack.children];
        figs.forEach((f) => f.style.setProperty("--k", (Number(f.style.getPropertyValue("--k")) - 1 + figs.length) % figs.length));
      });
    }, 2600);
  }

  /* ---- Šanko: the laptop and phone go through the app's screens */
  const prStage = $(".pr-stage");
  if (prStage && !reduceMotion) {
    let prSeen = false;
    new IntersectionObserver(([e]) => { prSeen = e.isIntersecting; }).observe(prStage);
    setInterval(() => {
      if (document.hidden || !prSeen) return;
      $$("[data-cycle]", prStage).forEach((box) => {
        const all = [...box.children];
        const at = all.findIndex((el) => el.classList.contains("on"));
        all[at].classList.remove("on");
        all[(at + 1) % all.length].classList.add("on");
      });
    }, 3200);
  }

  /* ---- The photo slider: a 3D carousel that turns on its own every few
     seconds, pauses under the pointer or when off screen, and follows
     arrows, swipes, a click on a side photo and the arrow keys. */
  $$("[data-slider]").forEach((slider) => {
    const slides = $$(".foto-slide", slider);
    const count = $(".foto-count b", slider);
    const bar = $(".foto-bar i", slider);
    const n = slides.length;
    const DELAY = 3200;
    let at = 0;
    let started = performance.now();
    let paused = false;
    let visible = false;

    function show(i) {
      at = (i + n) % n;
      slides.forEach((el, k) => {
        let d = k - at;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        el.style.setProperty("--d", d);
        el.style.setProperty("--ad", Math.abs(d));
        el.classList.toggle("on", d === 0);
        el.classList.toggle("far", Math.abs(d) > 3);
      });
      count.textContent = String(at + 1).padStart(2, "0");
      started = performance.now();
    }

    let ticking = false;
    function tick(now) {
      if (!visible) { ticking = false; return; }
      if (!paused && !reduceMotion) {
        const f = (now - started) / DELAY;
        bar.style.transform = `scaleX(${Math.min(1, f).toFixed(4)})`;
        if (f >= 1) show(at + 1);
      } else {
        started = now - (parseFloat(bar.style.transform.slice(7)) || 0) * DELAY;
      }
      requestAnimationFrame(tick);
    }

    $$(".foto-arrow", slider).forEach((b) => b.addEventListener("click", () => show(at + Number(b.dataset.dir))));
    slides.forEach((el, k) => el.addEventListener("click", () => { if (k !== at) show(k); }));
    slider.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") paused = true; });
    slider.addEventListener("pointerleave", () => { paused = false; });
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(at + 1);
      if (e.key === "ArrowLeft") show(at - 1);
    });
    let downX = null;
    slider.addEventListener("pointerdown", (e) => { downX = e.clientX; });
    slider.addEventListener("pointerup", (e) => {
      if (downX === null) return;
      const dx = e.clientX - downX;
      downX = null;
      if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
    });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !ticking) {
        ticking = true;
        const f = parseFloat(bar.style.transform.slice(7)) || 0;
        started = performance.now() - f * DELAY;
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 }).observe(slider);
    show(0);
  });

  $("#year").textContent = new Date().getFullYear();



  /* ===================================================== 5. Dialogs */

  function openDialog(dialog) {
    gliding = false;
    root.style.overflow = "hidden";
    dialog.showModal();
  }

  $$("dialog:not(#videoDialog)").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      root.style.overflow = "";
      $("video", dialog)?.pause();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
  });

  /* ---- Magnetic buttons: with a mouse, buttons lean toward the pointer
     and spring back when it leaves. */
  if (finePointer && !reduceMotion) {
    $$(".btn, .reach-card, .wa-float, .spot-call-btn").forEach((el) => {
      const pull = el.matches(".reach-card") ? 0.12 : 0.28;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.setProperty("--mag", `${(dx * pull).toFixed(1)}px ${(dy * pull).toFixed(1)}px`);
        el.classList.add("mag");
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--mag", "0px 0px");
        el.classList.toggle("mag", false);
      });
    });
  }

  /* ---- The reel in four cards. Each plays its part while on screen; a
     click grows the card into the whole reel with sound, and closing
     shrinks it back into the card. */
  const reelDialog = $("#videoDialog");
  const reelBox = $(".reel-box", reelDialog);
  const reelShade = $(".reel-shade", reelDialog);
  const reelPlayer = $("#videoPlayer");
  const vxCards = $$(".vx-card");
  let reelFrom = null;
  let vxPlaying = 0;
  let vxRaf = 0;

  function vxTick() {
    vxCards.forEach((card) => {
      const v = $("video", card);
      if (!v.paused && v.duration) card.style.setProperty("--q", (v.currentTime / v.duration).toFixed(4));
    });
    vxRaf = vxPlaying > 0 ? requestAnimationFrame(vxTick) : 0;
  }
  vxCards.forEach((card) => {
    const v = $("video", card);
    v.addEventListener("play", () => { vxPlaying++; if (!vxRaf) vxRaf = requestAnimationFrame(vxTick); });
    v.addEventListener("pause", () => { vxPlaying = Math.max(0, vxPlaying - 1); });
  });
  const vxSeen = new Set();
  const vxIo = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = $("video", e.target);
      if (e.isIntersecting) vxSeen.add(e.target); else vxSeen.delete(e.target);
      if (e.isIntersecting && !reelDialog.open) { v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    }
  }, { threshold: 0.35 });
  vxCards.forEach((card) => vxIo.observe(card));

  const boxAt = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  function reelTarget() {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const w = Math.min(W - 32, ((H - 110) * 4) / 3, 1280);
    const hh = (w * 3) / 4;
    return { left: (W - w) / 2, top: (H - hh) / 2, width: w, height: hh };
  }

  function openReel(card) {
    if (reelDialog.open) return;
    reelFrom = card;
    vxCards.forEach((c) => $("video", c).pause());
    const from = card.getBoundingClientRect();
    reelPlayer.poster = $("video", card).poster;
    reelPlayer.controls = false;
    gliding = false;
    root.style.overflow = "hidden";
    reelDialog.showModal();
    const to = reelTarget();
    Object.assign(reelBox.style, boxAt(to));
    const time = reduceMotion ? 1 : 750;
    reelShade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: time * 0.7, fill: "both" });
    const grow = reelBox.animate([boxAt(from), boxAt(to)], { duration: time, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
    reelPlayer.currentTime = 0;
    reelPlayer.play().catch(() => {});
    grow.finished.then(() => {
      reelPlayer.controls = true;
      reelDialog.classList.add("shown");
    }).catch(() => {});
  }

  function closeReel() {
    if (!reelDialog.open || reelDialog.classList.contains("closing")) return;
    reelDialog.classList.add("closing");
    reelDialog.classList.remove("shown");
    reelPlayer.controls = false;
    reelPlayer.pause();
    const from = reelBox.getBoundingClientRect();
    const to = reelFrom ? reelFrom.getBoundingClientRect() : from;
    const time = reduceMotion ? 1 : 620;
    reelShade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: time, fill: "both" });
    reelBox.animate([boxAt(from), boxAt(to)], { duration: time, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" })
      .finished.then(() => {
        reelDialog.close();
        reelDialog.classList.remove("closing");
        reelBox.getAnimations().forEach((an) => an.cancel());
        reelShade.getAnimations().forEach((an) => an.cancel());
        root.style.overflow = "";
        vxSeen.forEach((c) => $("video", c).play().catch(() => {}));
      }).catch(() => {});
  }

  reelDialog.addEventListener("cancel", (e) => { e.preventDefault(); closeReel(); });
  reelDialog.addEventListener("click", (e) => {
    if (e.target === reelDialog || e.target === reelShade || e.target.closest("[data-close]")) closeReel();
  });
  vxCards.forEach((card) => card.addEventListener("click", () => openReel(card)));
  $("[data-video]").addEventListener("click", () => openReel(vxCards[0]));
  window.addEventListener("resize", () => {
    if (reelDialog.open && !reelDialog.classList.contains("closing")) Object.assign(reelBox.style, boxAt(reelTarget()));
  });

})();
