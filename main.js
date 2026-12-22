import { Phone, WORDS, glide } from "./phone.js";
import { startInk } from "./ink.js";

const REPO = "elmjjz/HoldNote-releases";
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// English text. The Arabic is in index.html.
const EN = {
  skip: "Skip to content",
  title: "Write what's on your mind. It stays yours alone.",
  lead: "A notebook for Android that works without the internet. Your notes are encrypted on your phone, with no account and no ads.",
  requires: "For Android 8 or newer.",
  try: "The phone works. Tap the add button and write your first note.",
  writeTitle: "Cover what you don't want read",
  writeBody: "Select a word and tap the cover button, and it hides under a bar. Tap the bar to show it. It is covered again when you close the note.",
  writeBody2: "The format bar also has two heading sizes, bold, italic and strikethrough. Select any text on the phone and try them.",
  listTitle: "What's done moves out of your way",
  listBody: "Each task has its own line. Tick it and it moves down to Completed, and what is waiting for you stays on top.",
  findTitle: "Find it by a word or a color",
  findBody: "Search looks in titles and text as you type. In Arabic it finds the word with or without hamza and vowel marks.",
  findBody2: "Your notes can take eight colors. Tap one on the phone and the whole page takes it.",
  lockTitle: "One name for the list, one for you",
  lockBody: "Lock any note, and the list shows a cover name in place of its title and text. Even search finds it only by that name.",
  aliasLabel: "Write the cover name",
  lockBody2: "Then open it on the phone. In the app only its PIN or your fingerprint opens it. Here any six digits will do.",
  pastTitle: "What you deleted by mistake comes back",
  pastBody: "The app keeps the last fifteen versions of each note, for up to sixty days. Open the earlier versions, read what was there and bring it back.",
  setTitle: "Your PIN on the door, your backup with you",
  setBody: "Open the app with a 6-digit PIN or your fingerprint, and it locks by itself when you leave. The PIN is tied to your phone, so copying the app's files to another device won't open them.",
  setBody2: "A backup is one file you lock with a password and restore on any phone.",
  setTry: "Try the theme and the text size on the phone.",
  linesTitle: "Three lines meant for you",
  linesTry: "Touch a bar to read what is under it. As in the app, it is covered again when you leave.",
  foldTitle: "Ready for your first note",
  insTitle: "Installing",
  ins1: "Download the file on your phone:",
  ins2: "Open it. If the phone asks to allow installs from your browser, allow it.",
  ins3: "If Google Play Protect shows a warning, tap \"More details\", then \"Install anyway\".",
  ins4: "Write the name the app should greet you by. The PIN is optional, and you can set it later in Settings.",
  allReleases: "All versions", repo: "Repository on GitHub", by: "Developed by",
};
const AR = {};
$$("[data-i18n]").forEach((el) => { AR[el.dataset.i18n] = el.textContent; });

// Text that changes with the release or the page state. In "lines", a bracket opens the covered words.
const UI = {
  ar: {
    page: document.title, other: "English", otherLang: "en", nav: "أقسام الصفحة", words: "كلمات للبحث", alias: "وصفة الكعك",
    latest: "تحميل أحدث إصدار", version: (v) => `تحميل الإصدار ${v}`,
    meta: (size, date) => `${size} ميغابايت، صدر في ${date}.`,
    failed: "تعذّر جلب رقم الإصدار، فالزر يفتح صفحة أحدث إصدار.",
    locale: "ar-u-nu-latn-ca-gregory", toNight: "وضع الليل", toDay: "وضع النهار",
    covered: "نص مغطّى، المسه لتقرأه", done: (n) => `المكتملة (${n})`,
    lines: [
      "رمزك لا يُحفظ في أي مكان ولا يستعيده لك أحد، [فاختر رمزًا لا تنساه.",
      "إن ضاع هاتفك ضاعت ملاحظاتك معه، [إلا إن حفظت نسخة احتياطية خارجه.",
      "من يمسك هاتفك وهو مفتوح يقرأ ما يقرأ صاحبه، [فضع رمزًا للتطبيق واقفل ما يهمّك.",
    ],
  },
  en: {
    page: "HoldNote: an encrypted notebook for Android that works offline", other: "العربية", otherLang: "ar", nav: "Page sections", words: "Words to search for", alias: "Cake recipe",
    latest: "Download the latest version", version: (v) => `Download version ${v}`,
    meta: (size, date) => `${size} MB, released ${date}.`,
    failed: "The version number could not be loaded, so the button opens the latest release page.",
    locale: "en-GB", toNight: "Night mode", toDay: "Day mode",
    covered: "Covered text, touch to read it", done: (n) => `Completed (${n})`,
    lines: [
      "Your PIN is not stored anywhere and no one can bring it back, [so pick one you won't forget.",
      "If you lose your phone, your notes go with it, [unless you keep a backup somewhere else.",
      "Anyone holding your unlocked phone can read what you can, [so set a PIN for the app and lock the notes that matter.",
    ],
  },
};

// Language and night mode are remembered between visits.
const remember = (name, value) => { try { localStorage.setItem(name, value); } catch { /* storage is off */ } };
const recall = (name) => { try { return localStorage.getItem(name); } catch { return null; } };

let lang = "ar"; // early.js has read the visitor's language and theme
let release = null; // null while loading, false if it failed
let night = false;
let active = 0;
let tone = "amber";
const screens = $$(".screen");
const chapters = $$(".chapter");
const phones = screens.map((s) => new Phone(s));
const phone = (name) => phones.find((p) => p.start === name);
const wide = matchMedia("(min-width: 900px)");
const root = document.documentElement;
const CHECK = '<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>';

// Splits a heading into words that are written one after another.
function writeWords(el, text) {
  el.replaceChildren(...text.split(" ").flatMap((word, i) => {
    const w = document.createElement("span");
    const inner = document.createElement("span");
    w.className = "w";
    w.style.setProperty("--i", i);
    inner.textContent = word;
    w.append(inner);
    return i ? [" ", w] : [w];
  }));
}

function render() {
  const t = UI[lang];
  const words = lang === "ar" ? AR : EN;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.page;
  $$("[data-i18n]").forEach((el) => {
    const text = words[el.dataset.i18n];
    if ("write" in el.dataset) writeWords(el, text); else el.textContent = text;
  });
  $("#lang").textContent = t.other;
  $("#lang").lang = t.otherLang;
  $("#ticks").setAttribute("aria-label", t.nav);
  $("#words").setAttribute("aria-label", t.words);
  chapters.forEach((c, i) => $("#ticks").children[i].setAttribute("aria-label", words[c.querySelector("h1, h2").dataset.i18n]));
  phones.forEach((p) => p.reset(lang));
  $("#words").replaceChildren(...WORDS[lang].map((word) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = word;
    return b;
  }));
  pickWord(WORDS[lang][0], false);
  $("#alias").value = phone("lock").name = t.alias;
  if (REDUCED) phone("lock").cover();
  renderLines();
  renderDone();
  renderRelease();
  renderNight();
}

// ----- Release
function renderRelease() {
  const t = UI[lang];
  $$("[data-download-label]").forEach((el) => { el.textContent = release ? t.version(release.version) : t.latest; });
  if (release) {
    const date = new Intl.DateTimeFormat(t.locale, { dateStyle: "long" }).format(new Date(release.date));
    $$("[data-meta]").forEach((el) => { el.textContent = t.meta((release.size / 1e6).toFixed(1), date); });
    $$("[data-download]").forEach((el) => { el.href = release.url; });
    $("[data-file]").textContent = release.file;
  } else if (release === false) {
    $("[data-meta]").textContent = t.failed;
  }
}
// Reads the latest release. If this fails, the buttons keep their link to the release page.
async function loadRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    // Accept download links from this repository only.
    const apk = data.assets.find((a) => a.name.endsWith(".apk") && a.browser_download_url.startsWith(`https://github.com/${REPO}/releases/download/`));
    release = { version: data.tag_name.replace(/^v/, ""), date: data.published_at, url: apk.browser_download_url, file: apk.name, size: apk.size };
  } catch {
    release = false;
  }
  renderRelease();
}

// ----- Sections
// Wide windows share one phone; on narrow ones each section has its own.
function place() {
  screens.forEach((s, i) => (wide.matches ? $("#phone .glass") : chapters[i].querySelector(".glass")).append(s));
  show(active);
}
function show(i) {
  active = i;
  screens.forEach((s, n) => {
    s.classList.toggle("on", n === i);
    s.classList.toggle("past", n < i);
    s.inert = wide.matches && n !== i;
  });
}
const ticks = $("#ticks");
chapters.forEach((c) => {
  const a = document.createElement("a");
  a.href = `#${c.id || "top"}`;
  a.innerHTML = CHECK;
  ticks.append(a);
});

function paint() {
  // A color picked on the phone colors the page while its section is in view.
  const picked = chapters[active].id === "find" && tone === "n2" && phone("find").color;
  document.body.dataset.tone = picked ? `n${picked}` : tone;
}
// The section in the middle of the window sets the color, the phone screen and the ticks.
const sections = $$("main [data-tone]");
let current = null;
function locate() {
  const at = sections.find((s) => s.getBoundingClientRect().bottom > innerHeight / 2) || sections.at(-1);
  if (at === current) return;
  current = at;
  tone = at.dataset.tone;
  const i = chapters.indexOf(at);
  [...ticks.children].forEach((a, n) => {
    a.classList.toggle("done", i < 0 || n < i);
    if (n === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
  ticks.classList.toggle("away", i < 0);
  if (i >= 0) { show(i); phones[i].play(); }
  paint();
}
document.addEventListener("notecolor", paint);

const writer = new IntersectionObserver((list) => {
  for (const e of list) if (e.isIntersecting) { e.target.classList.add("written"); writer.unobserve(e.target); }
}, { threshold: 0.6 });

// The phone settles as you leave the top; the amber sheet folds into the app's icon.
const fold = $(".fold");
let queued = false;
function onScroll() {
  queued = false;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  $("#phone").style.setProperty("--turn", 1 - clamp(scrollY / (innerHeight * 0.8)));
  const top = fold.getBoundingClientRect().top;
  const p = clamp(-top / (fold.offsetHeight - innerHeight) * 1.15);
  fold.style.setProperty("--fold", clamp(p / 0.72));
  fold.style.setProperty("--cut", clamp((p - 0.7) / 0.28));
  document.body.classList.toggle("on-sheet", top < 40 && p < 0.45);
}
if (!REDUCED) {
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
}

// ----- Search words and the cover name
function pickWord(word, search = true) {
  $$("#words button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === word));
  const p = phone("find");
  p.word = word;
  if (search) { p.takeOver(); p.closeOver(); p.closeNote(); p.pickColor(0); p.search(word); } else if (REDUCED) p.search(word);
}
$("#words").addEventListener("click", (e) => { if (e.target.closest("button")) pickWord(e.target.textContent); });
$("#alias").addEventListener("input", (e) => {
  const p = phone("lock");
  p.takeOver();
  p.closeOver();
  p.closeNote();
  p.cover(e.target.value);
});

// ----- Covered lines
function cover(bar, on) {
  bar.classList.toggle("off", !on);
  if (on) {
    bar.setAttribute("role", "button");
    bar.setAttribute("tabindex", "0");
    bar.setAttribute("aria-label", UI[lang].covered);
  } else for (const a of ["role", "tabindex", "aria-label"]) bar.removeAttribute(a);
}
function renderLines() {
  $("#covered").replaceChildren(...UI[lang].lines.map((line) => {
    const [plain, hidden] = line.split("[");
    const p = document.createElement("p");
    const bar = document.createElement("span");
    bar.className = "bar-text";
    bar.textContent = hidden;
    p.append(plain, bar);
    cover(bar, true);
    return p;
  }));
}
const uncover = (e) => { if (e.target.matches(".bar-text:not(.off)")) { e.preventDefault(); cover(e.target, false); } };
$("#covered").addEventListener("click", uncover);
$("#covered").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") uncover(e); });
new IntersectionObserver(([e]) => { if (!e.isIntersecting) $$(".bar-text").forEach((b) => cover(b, true)); }).observe($("#lines"));

// ----- Installation, a checklist like the app's
function renderDone() {
  const n = $("#done").children.length;
  $("#doneBox").hidden = !n;
  $("#doneCount").textContent = UI[lang].done(n);
}
$$(".tick").forEach((b) => {
  b.innerHTML = CHECK;
  b.addEventListener("click", () => {
    const li = b.closest("li");
    const on = b.getAttribute("aria-checked") !== "true";
    glide($("#steps"), "li", () => {
      b.setAttribute("aria-checked", on);
      if (on) $("#done").append(li);
      // Steps keep their order when they come back.
      else $("#open").insertBefore(li, [...$("#open").children].find((x) => x.dataset.id > li.dataset.id) || null);
      renderDone();
    });
    b.focus({ preventScroll: true });
  });
});

// ----- Night: ink runs down over the page behind a wavy edge
function renderNight() { $("#nightLabel").textContent = night ? UI[lang].toDay : UI[lang].toNight; }
function setNight(on) {
  night = on;
  root.classList.toggle("night", on);
  $("meta[name=theme-color]").content = on ? "#2E230B" : "#FFB81C";
  phones.forEach((p) => p.setNight(on));
  renderNight();
}
function inkEdge(k) {
  const swell = innerHeight * 0.11;
  const y = k * (innerHeight + swell * 2) - swell;
  const edge = Array.from({ length: 41 }, (_, i) => {
    const x = i / 40;
    const drop = Math.sin(x * Math.PI * 2.2 + k * 4) * 0.6 + Math.sin(x * Math.PI * 5.4 - k * 6) * 0.4;
    return `${(x * 100).toFixed(1)}% ${(y + drop * swell).toFixed(1)}px`;
  });
  return `polygon(0% -400px, ${edge.join(", ")}, 100% -400px)`;
}
let turning = false;
async function turn() {
  if (turning) return;
  if (REDUCED || !document.startViewTransition) { setNight(!night); return; }
  turning = true;
  root.classList.add("turning");
  const change = document.startViewTransition(() => setNight(!night));
  change.ready.then(() => root.animate(
    { clipPath: Array.from({ length: 25 }, (_, i) => inkEdge(i / 24)) },
    { duration: 1150, easing: "cubic-bezier(.5, .05, .3, 1)", pseudoElement: "::view-transition-new(root)" },
  ), () => { /* effect skipped */ });
  await change.finished.catch(() => {});
  root.classList.remove("turning");
  turning = false;
}
$("#night").addEventListener("click", async () => { await turn(); remember("holdnote-theme", night ? "night" : "day"); });

// Until the visitor picks one, the page follows the system's setting.
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => { if (!recall("holdnote-theme")) setNight(e.matches); });

$("#lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  remember("holdnote-lang", lang);
  render();
  paint();
  dispatchEvent(new Event("resize")); // the line of ink changes sides
  if (!ticks.classList.contains("away")) phones[active].play();
});

if (root.lang === "en") lang = "en";
render();
root.classList.remove("wait");
if (root.classList.contains("night")) {
  root.classList.add("turning"); // starts dark without a fade
  setNight(true);
  setTimeout(() => root.classList.remove("turning"), 100);
}
place();
wide.addEventListener("change", place);
locate();
addEventListener("scroll", locate, { passive: true });
addEventListener("resize", locate);
if (!REDUCED) {
  document.body.classList.add("moving");
  onScroll();
  $$("[data-write]").forEach((el) => writer.observe(el));
}
startInk($("#ink"), chapters, fold);
loadRelease();
