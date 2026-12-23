/*
 * Šanko page: texts (EN / BS, shared language choice with the home page) and
 * the video tutorials with their chapters.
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
    "page.back": "FourthWave home",
    "footer.line": "A small studio for web, mobile, video and marketing.",
    "footer.explore": "Pages",
    "footer.follow": "Follow (soon)",
    "footer.top": "Back to top",

    "book.run": "Tutorials",
    "book.kicker": "Video tutorials for the app",
    "book.title": "How to use Šanko.",
    "book.lede": "Šanko is a digital bar book for cafés and restaurants. The waiter enters orders and runs the shift, the bar sees what to prepare, and the owner follows the settlement and the stock. The videos below show every step, from the first login to closing the shift. They are in Bosnian.",
    "book.demo": "Get in touch",

    "tu.choose": "Which video is for you?",
    "tu.choose.d": "Šanko works in one of two modes, chosen when your café is set up. Look at what you do at the end of a shift:",
    "tu.mode": "Mode",
    "tu.unsure": 'Not sure which mode you have? Ask the owner, or <a href="#kontakt">get in touch</a>.',
    "tu.play": "Play the video",
    "tu.chapters": "Jump to the part you need",
    "tu.only.kasa": "Only in Kasa",
    "tu.only.obracun": "Only in Obračun",

    "kasa.q": "You don't count the stock. You only check it and hand over the money.",
    "kasa.p1": "Every order takes the goods off the stock straight away.",
    "kasa.p2": "In “Stanje”, the number sold is already filled in.",
    "kasa.pick": "Tutorial for Kasa",
    "kasa.title": "Orders take the goods off the stock by themselves.",
    "kasa.lede": "At the end of the shift the stock is only checked and the money handed over. The video covers the waiter, the bar and the owner.",
    "kasa.other": "Do you count the goods at the end of a shift?",
    "kasa.go": "Your video is Obračun",

    "obracun.q": "You count the goods and enter how much of everything is left.",
    "obracun.p1": "Orders go to the bar but don't change the stock.",
    "obracun.p2": "From your count, the app works out what was sold and how much money to hand over.",
    "obracun.pick": "Tutorial for Obračun",
    "obracun.title": "The goods are counted at the end of the shift.",
    "obracun.lede": "The waiter enters what is left, and the app works out what was sold and how much to hand over. The video covers the waiter, the bar and the owner.",
    "obracun.other": "Is the number sold already filled in for you?",
    "obracun.go": "Your video is Kasa",

    "ex.title": "Extras, if your café uses them.",
    "ex.lede": "Two short videos. Watch them after the main tutorial.",
    "sef-smjene.title": "Several waiters in one shift",
    "sef-smjene.lede": "How the shift leader opens the shift, how the others join it, and how the money is handed over at the end.",
    "kuhinja.title": "The kitchen",
    "kuhinja.lede": "How to enter the ingredients of a dish, what the cook sees, and how to switch off a dish you don't have today.",

    "ad.title": "New to Šanko? <em>Watch the ad.</em>",
    "book.call.kicker": "Call or message",
    "book.call.note": "Call, or send a message on WhatsApp: for help with the app, or for a demo and an offer.",
    "book.call.call": "Call",
    "book.e.kicker": "Contact",
    "book.e.title": "Something not clear, or want Šanko in your café?",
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
    "page.back": "Početna FourthWave",
    "footer.line": "Mali studio za web, mobilne aplikacije, video i marketing.",
    "footer.explore": "Stranice",
    "footer.follow": "Pratite nas (uskoro)",
    "footer.top": "Na vrh",

    "book.run": "Uputstva",
    "book.kicker": "Video uputstva za aplikaciju",
    "book.title": "Kako se koristi Šanko.",
    "book.lede": "Šanko je digitalna knjiga šanka za kafiće i restorane. Konobar kuca narudžbe i vodi smjenu, šank vidi šta treba spremiti, a gazda prati obračun i stanje robe. Videi ispod pokazuju svaki korak, od prve prijave do zaključenja smjene.",
    "book.demo": "Javite se",

    "tu.choose": "Koji video je za vas?",
    "tu.choose.d": "Šanko radi na jedan od dva načina, koji se bira kad se lokal otvori u aplikaciji. Prepoznat ćete ga po tome šta radite na kraju smjene:",
    "tu.mode": "Način rada",
    "tu.unsure": 'Niste sigurni koji način imate? Pitajte gazdu ili <a href="#kontakt">nas kontaktirajte</a>.',
    "tu.play": "Pusti video",
    "tu.chapters": "Preskočite na dio koji vam treba",
    "tu.only.kasa": "Samo u načinu Kasa",
    "tu.only.obracun": "Samo u načinu Obračun",

    "kasa.q": "Ne brojite robu. Samo provjerite stanje i predate novac.",
    "kasa.p1": "Svaka narudžba odmah skida robu sa stanja.",
    "kasa.p2": "Pod „Stanje” je prodano već popunjeno.",
    "kasa.pick": "Uputstvo za Kasu",
    "kasa.title": "Narudžba sama skida robu sa stanja.",
    "kasa.lede": "Na kraju smjene stanje se samo pregleda i preda se novac. Video je za konobara, šank i gazdu.",
    "kasa.other": "Na kraju smjene brojite robu?",
    "kasa.go": "Vaš video je Obračun",

    "obracun.q": "Prebrojite robu i upišete koliko je čega ostalo.",
    "obracun.p1": "Narudžbe idu na šank, ali ne skidaju robu sa stanja.",
    "obracun.p2": "Iz vašeg brojanja aplikacija izračuna šta je prodano i koliko novca treba predati.",
    "obracun.pick": "Uputstvo za Obračun",
    "obracun.title": "Roba se broji na kraju smjene.",
    "obracun.lede": "Konobar upiše koliko je ostalo, a aplikacija izračuna šta je prodano i koliko treba predati. Video je za konobara, šank i gazdu.",
    "obracun.other": "Kod vas je prodano već popunjeno?",
    "obracun.go": "Vaš video je Kasa",

    "ex.title": "Dodaci, ako ih vaš lokal koristi.",
    "ex.lede": "Dva kratka videa. Pogledajte ih poslije glavnog uputstva.",
    "sef-smjene.title": "Više konobara u jednoj smjeni",
    "sef-smjene.lede": "Kako šef smjene otvara smjenu, kako ostali ulaze u nju i kako se na kraju predaje novac.",
    "kuhinja.title": "Kuhinja",
    "kuhinja.lede": "Kako se za jelo upisuje normativ, šta vidi kuhar i kako se isključi jelo kojeg danas nema.",

    "ad.title": "Tek upoznajete Šanko? <em>Pogledajte reklamu.</em>",
    "book.call.kicker": "Pozovite ili pišite",
    "book.call.note": "Pozovite ili pošaljite poruku na WhatsApp: za pomoć oko aplikacije, ili za demo i ponudu.",
    "book.call.call": "Pozovi",
    "book.e.kicker": "Kontakt",
    "book.e.title": "Nešto nije jasno, ili želite Šanko u svom lokalu?",
  },
};

/*
 * Chapters: start time, title BS, title EN, and "only" for what works
 * differently in the other mode. The times are the narrator's, from the .srt
 * files next to the source videos (SANKO/marketing/tutorijal); a new cut of a
 * video needs new times here.
 */
const only = true;
const CHAPTERS = {
  kasa: [
    ["Prvi koraci", "First steps", [
      ["0:00", "Šta je Kasa", "What Kasa is"],
      ["0:19", "Ko šta koristi", "Who uses what"],
      ["0:39", "Prijava kodom i PIN-om", "Logging in with the code and PIN"],
      ["0:59", "Započni smjenu", "Starting a shift"],
    ]],
    ["Konobar: narudžbe", "Waiter: orders", [
      ["1:16", "Početni ekran", "The home screen"],
      ["1:36", "Nova narudžba", "A new order"],
      ["1:56", "Slanje i stanje robe", "Sending it, and the stock", only],
      ["2:15", "Ako nestane interneta", "If the internet goes down"],
      ["2:27", "Moje narudžbe", "My orders"],
      ["2:41", "Storno", "Cancelling an order"],
    ]],
    ["Šank", "Bar", [
      ["2:56", "Narudžbe na šanku", "Orders at the bar"],
      ["3:18", "Kašnjenje i greška", "Late orders and mistakes"],
    ]],
    ["Konobar: roba i kraj smjene", "Waiter: goods and closing", [
      ["3:28", "Ulaz robe", "Goods received"],
      ["3:47", "Rashod", "Expenses"],
      ["4:03", "Pregled stanja", "Checking the stock", only],
      ["4:23", "Predaja novca", "Handing over the money"],
      ["4:45", "Zaključenje smjene", "Closing the shift"],
    ]],
    ["Gazda", "Owner", [
      ["5:08", "Prijava i meni", "Login and menu"],
      ["5:27", "Obračun dana", "The day's settlement"],
      ["6:10", "Ispravke", "Corrections"],
      ["6:30", "Nezaključena smjena i PDF", "An unclosed shift, and PDF"],
      ["6:46", "Mjesečni izvještaj", "Monthly report"],
      ["7:05", "Prosjek", "Averages"],
      ["7:21", "Stanje robe", "Stock"],
      ["7:37", "Novi artikal", "A new item"],
      ["8:01", "Dodavanje robe i Excel", "Adding goods, and Excel"],
      ["8:22", "Radnici i statistika", "Staff and statistics"],
      ["9:00", "Stolovi", "Tables"],
    ]],
    ["Za kraj", "To finish", [
      ["9:12", "Četiri pravila protiv grešaka", "Four rules that prevent mistakes"],
    ]],
  ],
  obracun: [
    ["Prvi koraci", "First steps", [
      ["0:00", "Šta je Obračun", "What Obračun is"],
      ["0:20", "Ko šta koristi", "Who uses what"],
      ["0:41", "Prijava kodom i PIN-om", "Logging in with the code and PIN"],
      ["1:01", "Započni smjenu", "Starting a shift"],
    ]],
    ["Konobar: narudžbe", "Waiter: orders", [
      ["1:18", "Početni ekran", "The home screen"],
      ["1:38", "Nova narudžba", "A new order"],
      ["1:58", "Slanje na šank", "Sending it to the bar", only],
      ["2:16", "Ako nestane interneta", "If the internet goes down"],
      ["2:28", "Moje narudžbe", "My orders"],
      ["2:42", "Storno", "Cancelling an order"],
    ]],
    ["Šank", "Bar", [
      ["2:57", "Narudžbe na šanku", "Orders at the bar"],
      ["3:18", "Kašnjenje i greška", "Late orders and mistakes"],
    ]],
    ["Konobar: roba i kraj smjene", "Waiter: goods and closing", [
      ["3:28", "Ulaz robe", "Goods received"],
      ["3:48", "Rashod", "Expenses"],
      ["4:04", "Brojanje stanja", "Counting the stock", only],
      ["4:20", "Kafa i točeno piće", "Coffee and draught drinks", only],
      ["4:41", "Predaja novca", "Handing over the money"],
      ["5:02", "Poređenje sa narudžbama", "Comparing with the orders", only],
      ["5:21", "Zaključenje smjene", "Closing the shift"],
    ]],
    ["Gazda", "Owner", [
      ["5:45", "Prijava i meni", "Login and menu"],
      ["6:03", "Obračun dana", "The day's settlement"],
      ["6:47", "Ispravke", "Corrections"],
      ["7:07", "Nezaključena smjena i PDF", "An unclosed shift, and PDF"],
      ["7:23", "Mjesečni izvještaj", "Monthly report"],
      ["7:42", "Prosjek", "Averages"],
      ["7:58", "Stanje robe", "Stock"],
      ["8:14", "Novi artikal", "A new item"],
      ["8:37", "Dodavanje robe i Excel", "Adding goods, and Excel"],
      ["8:59", "Radnici i statistika", "Staff and statistics"],
      ["9:36", "Stolovi", "Tables"],
    ]],
    ["Za kraj", "To finish", [
      ["9:49", "Četiri pravila protiv grešaka", "Four rules that prevent mistakes"],
    ]],
  ],
};

(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Tutorials */

  const players = $$("[data-tutorial]").map((box) => {
    const id = box.dataset.tutorial;
    const v = $("video", box);
    const p = { id, box, v, marks: [], now: null };

    // Play, from a chapter if one was asked for. With preload="none" the
    // length is unknown until the first play, so the jump may have to wait.
    p.play = (at) => {
      box.classList.add("started");
      v.controls = true;
      if (at !== undefined) {
        if (v.readyState) v.currentTime = at;
        else v.addEventListener("loadedmetadata", () => { v.currentTime = at; }, { once: true });
      }
      v.play().catch(() => {}); // refused or interrupted: the controls are there
    };
    $(".tu-play", box).addEventListener("click", () => { p.play(); v.focus({ preventScroll: true }); });

    // Only one talks at a time.
    v.addEventListener("play", () => {
      for (const other of document.querySelectorAll("video")) if (other !== v) other.pause();
    });
    v.addEventListener("timeupdate", () => mark(p));
    return p;
  });

  const seconds = (time) => time.split(":").reduce((m, s) => m * 60 + Number(s), 0);

  // Builds the chapter list of each main video once; setLang fills the texts.
  for (const p of players) {
    const list = $(`[data-chapters="${p.id}"]`);
    if (!list) continue;
    CHAPTERS[p.id].forEach(([bs, en, items], i) => {
      const group = document.createElement("details");
      group.className = "tu-group";
      group.name = `chapters-${p.id}`; // the browser keeps one open at a time
      group.open = i === 0;
      const title = document.createElement("summary");
      const ol = document.createElement("ol");
      p.marks.push({ el: title, bs, en });
      for (const [time, itemBs, itemEn, special] of items) {
        const button = document.createElement("button");
        button.type = "button";
        button.innerHTML = '<span class="mono"></span><span></span>';
        button.firstChild.textContent = time;
        p.marks.push({ el: button.lastChild, bs: itemBs, en: itemEn, at: seconds(time), button, group });
        if (special) {
          const tag = document.createElement("em");
          tag.dataset.i18n = `tu.only.${p.id}`;
          button.append(tag);
        }
        button.addEventListener("click", () => {
          p.play(seconds(time));
          // On a phone the list is under the video: bring the video back.
          const r = p.box.getBoundingClientRect();
          const bar = $("#bar").offsetHeight;
          if (r.top < bar) {
            window.scrollBy({ top: r.top - bar - 12, behavior: reduceMotion ? "auto" : "smooth" });
          }
        });
        const li = document.createElement("li");
        li.append(button);
        ol.append(li);
      }
      group.append(title, ol);
      list.append(group);
    });
  }

  // The chapter being shown is marked, and its group opens when it starts.
  function mark(p) {
    const steps = p.marks.filter((m) => m.button);
    const now = steps.filter((m) => m.at <= p.v.currentTime + 0.3).pop();
    if (!now || now === p.now) return;
    const groupChanged = !p.now || p.now.group !== now.group;
    p.now = now;
    for (const m of steps) {
      m.button.classList.toggle("on", m === now);
      if (m === now) m.button.setAttribute("aria-current", "true");
      else m.button.removeAttribute("aria-current");
    }
    if (groupChanged) now.group.open = true;
  }

  /* ---- Texts and the language switch (same choice as the home page) */

  let lang = "bs";
  const t = (key) => TEXT[lang][key] ?? TEXT.en[key] ?? "";

  function setLang(next) {
    lang = TEXT[next] ? next : "bs";
    root.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    for (const p of players) for (const m of p.marks) m.el.textContent = m[lang];
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("fw-lang", lang); } catch {}
  }

  let saved = null;
  try { saved = localStorage.getItem("fw-lang"); } catch {}
  // Bosnian first; a visitor who picks EN keeps it on the next visit.
  setLang(saved || "bs");
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $("#year").textContent = new Date().getFullYear();

  // The texts and chapters above change the height of the page, so a link to
  // one part (sanko/#obracun) is lined up again once they are in.
  const target = /^#[\w-]+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
})();
