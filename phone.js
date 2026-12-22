// A working copy of the app's screens, shown inside the phone. The notes are samples, and nothing
// typed here is stored or sent.

const TEXT = {
  ar: {
    all: "كل الملاحظات", archive: "الأرشيف", trash: "سلة المهملات", folders: "المجلدات", settings: "الإعدادات", about: "حول التطبيق", hi: "أهلًا، سارة",
    menu: "القائمة", gridOn: "عرض شبكي", listOn: "عرض قائمة", sort: "الترتيب والتصفية", updated: "آخر تعديل", created: "تاريخ الإنشاء", byTitle: "العنوان", byColor: "التصفية حسب اللون", any: "أي لون",
    search: "ابحث في الملاحظات", clear: "مسح البحث", none: "لا توجد نتائج", noneBody: "جرّب كلمة أخرى أو ألغِ تصفية اللون.",
    empty: "لا توجد ملاحظات بعد", emptyBody: "اضغط + واكتب أول ملاحظة.", archiveEmpty: "الأرشيف فارغ", archiveBody: "ما تؤرشفه يبقى هنا بعيدًا عن قائمتك، وتعيده متى شئت.",
    trashEmpty: "سلة المهملات فارغة", trashBody: "تُحذف الملاحظات هنا نهائيًا بعد 30 يومًا.",
    add: "ملاحظة جديدة", close: "إغلاق", note: "ملاحظة", list: "قائمة مهام", locked: "ملاحظة مقفلة",
    back: "رجوع", title: "العنوان", hint: "اكتب هنا", noFolder: "بلا مجلد", color: "اللون", image: "صورة", undo: "تراجع", redo: "إعادة", format: "التنسيق", pin: "تثبيت", unpin: "إلغاء التثبيت", more: "المزيد",
    fmt: { h1: "عنوان 1", h2: "عنوان 2", normal: "عادي", bold: "غامق", italic: "مائل", strike: "مشطوب", cover: "تغطية", clear: "محو التنسيق" },
    reading: "وضع القراءة", reminder: "تذكير", history: "النسخ السابقة", send: "إرسال", toArchive: "أرشفة", unarchive: "إخراج من الأرشيف", lock: "قفل الملاحظة", unlock: "إزالة القفل", toTrash: "نقل إلى سلة المهملات", restore: "استعادة",
    stats: (w, c) => `${count(w, "كلمة واحدة", "كلمتان", "كلمات", "كلمة")} · ${count(c, "حرف واحد", "حرفان", "أحرف", "حرفًا")}`, edited: (d) => `آخر تعديل ${d}`,
    item: "اكتب عنصرًا…", addItem: "إضافة عنصر", removeItem: "حذف العنصر", done: (n) => `المكتملة (${n})`, tick: (s) => `تعليم: ${s}`,
    trashed: "نُقلت الملاحظة إلى سلة المهملات", archived: "نُقلت الملاحظة إلى الأرشيف", restored: "استُعيدت النسخة السابقة",
    noHistory: "لا توجد نسخ سابقة بعد. تُحفظ نسخة كلما عُدّلت الملاحظة وأُغلقت.", cancel: "إلغاء", next: "التالي", lockIt: "قفل",
    aliasTitle: "قفل هذه الملاحظة", aliasBody: "اختر اسماً بديلاً يظهر في القائمة مكان عنوان الملاحظة ونصها، ولا يجدها البحث إلا بهذا الاسم.", alias: "الاسم البديل",
    pinTitle: "اختر رمزاً للملاحظات المقفلة", pinBody: "رمز واحد يفتح كل ملاحظة تقفلها، وهو مستقل عن رمز التطبيق، ويُطلب رمز جديد بعد إزالة القفل عن آخر ملاحظة.",
    again: "أدخله مرة أخرى", againBody: "للتأكد من أنه الرمز الذي اخترته.", weak: "هذا الرمز سهل التخمين. تجنّب التكرار والتسلسل مثل 111111 أو 123456.", mismatch: "الرمزان غير متطابقين. ابدأ من جديد.",
    open: "أدخل رمز الملاحظة", remove: "أدخل الرمز لإزالة القفل", finger: "استخدام البصمة", erase: "حذف رقم",
    wrong: (n) => `الرمز غير صحيح. ${n === 1 ? "بقيت محاولة واحدة" : n === 2 ? "بقيت محاولتان" : `بقيت ${n} محاولات`} قبل الانتظار`, wait: (s) => `محاولات خاطئة كثيرة. حاول بعد ${s} ثانية`,
    general: "عام", name: "اسمك", sara: "سارة", language: "اللغة", theme: "المظهر", themes: { system: "حسب النظام", light: "فاتح", dark: "داكن", black: "أسود" }, size: "حجم النص",
    privacy: "الخصوصية", changePin: "تغيير الرمز", bio: "الفتح بالبصمة", auto: "القفل التلقائي", autoV: "بعد 30 ثانية", removePin: "إزالة الرمز",
    lockedNotes: "الملاحظات المقفلة", lockMode: "رمز الملاحظات المقفلة", lockModeV: "رمز واحد لكل الملاحظات", lockBio: "الفتح بالبصمة", lockBioBody: "فتح الملاحظات المقفلة بالبصمة أو الوجه أيضاً",
    backup: "النسخ الاحتياطي والاستعادة", exp: "تصدير نسخة احتياطية", expBody: "حفظ كل الملاحظات في ملف واحد محمي بكلمة مرور", imp: "استيراد نسخة احتياطية", impBody: "استعادة ملاحظاتك من نسخة سابقة بالدمج أو الاستبدال",
    langName: "العربية", locale: "ar-u-nu-latn-ca-gregory",
    folderNames: { travel: "السفر", home: "البيت" },
    notes: {
      trip: ["رحلة إسطنبول", "# قبل السفر\nالوصول مساء الخميس، والفندق قرب محطة القطار.\nرمز باب الشقة 4719\n\n# ما لا أنساه\nجواز السفر وشاحن الهاتف."],
      shop: ["مشتريات الأسبوع", ["خبز", "حليب", "بيض", "طماطم", "*قهوة"]],
      gift: ["هدية أحمد", "يحب القهوة، ويحتاج إلى مطحنة جديدة. أسأل أخته عن المقاس."],
      clinic: ["موعد الطبيب", "مستشفى الأمل، الطابق الثاني، العاشرة صباحًا."],
      books: ["كتب للقراءة", "الأيام لطه حسين\nموسم الهجرة إلى الشمال للطيب صالح"],
      party: ["حفلة ليلى المفاجئة", "يوم الجمعة في الثامنة. لا تخبروها!"],
      bread: ["خميرة أمي", "تُغذّى كل صباح."],
      speech: ["كلمة التخرّج", "أصدقائي،\nالتقينا هنا قبل أربع سنوات ولم يعرف أحدنا الآخر. واليوم نخرج من الباب نفسه ونحن أهل.\nشكرًا لمن علّمنا، ولمن انتظرنا كل مساء."],
      idea: ["فكرة الليلة", "دفتر صغير لوصفات جدتي."],
    },
    breadAlias: "وصفة الخبز", speechCut: "أصدقائي،\n", speechOld: "أصدقائي،\nالتقينا هنا قبل أربع سنوات.\nشكرًا لمن علّمنا.", cover: "4719",
  },
  en: {
    all: "All notes", archive: "Archive", trash: "Trash", folders: "Folders", settings: "Settings", about: "About", hi: "Hi, Sara",
    menu: "Menu", gridOn: "Grid view", listOn: "List view", sort: "Sort and filter", updated: "Last edited", created: "Date created", byTitle: "Title", byColor: "Filter by color", any: "Any color",
    search: "Search notes", clear: "Clear search", none: "No results", noneBody: "Try another word, or clear the color filter.",
    empty: "No notes yet", emptyBody: "Tap + and write your first one.", archiveEmpty: "The archive is empty", archiveBody: "Notes you archive wait here, out of your list, until you bring them back.",
    trashEmpty: "The trash is empty", trashBody: "Notes here are deleted for good after 30 days.",
    add: "New note", close: "Close", note: "Note", list: "Checklist", locked: "Locked note",
    back: "Back", title: "Title", hint: "Write here", noFolder: "No folder", color: "Color", image: "Picture", undo: "Undo", redo: "Redo", format: "Format", pin: "Pin", unpin: "Unpin", more: "More",
    fmt: { h1: "Heading 1", h2: "Heading 2", normal: "Normal", bold: "Bold", italic: "Italic", strike: "Strikethrough", cover: "Cover", clear: "Clear formatting" },
    reading: "Reading mode", reminder: "Reminder", history: "Earlier versions", send: "Send", toArchive: "Archive", unarchive: "Unarchive", lock: "Lock note", unlock: "Remove lock", toTrash: "Move to trash", restore: "Restore",
    stats: (w, c) => `${w} ${w === 1 ? "word" : "words"} · ${c} ${c === 1 ? "character" : "characters"}`, edited: (d) => `Last edited ${d}`,
    item: "Write an item…", addItem: "Add item", removeItem: "Remove item", done: (n) => `Completed (${n})`, tick: (s) => `Tick: ${s}`,
    trashed: "Note moved to the trash", archived: "Note moved to the archive", restored: "Earlier version restored",
    noHistory: "No earlier versions yet. One is kept each time the note is changed and closed.", cancel: "Cancel", next: "Next", lockIt: "Lock",
    aliasTitle: "Lock this note", aliasBody: "Choose a cover name. It is shown in the list instead of the note’s title and text, and search finds the note only by this name.", alias: "Cover name",
    pinTitle: "Choose a PIN for locked notes", pinBody: "One PIN opens every note you lock. It is separate from the app’s PIN, and a new one is asked once no note is locked any more.",
    again: "Enter it once more", againBody: "To make sure it is the one you meant.", weak: "This PIN is too easy to guess. Avoid repeats and runs such as 111111 or 123456.", mismatch: "The two PINs did not match. Start again.",
    open: "Enter the note’s PIN", remove: "Enter the PIN to remove the lock", finger: "Use fingerprint", erase: "Delete digit",
    wrong: (n) => `Wrong PIN. ${n} ${n === 1 ? "attempt" : "attempts"} left before a delay`, wait: (s) => `Too many wrong attempts. Try again in ${s} s`,
    general: "General", name: "Your name", sara: "Sara", language: "Language", theme: "Theme", themes: { system: "Follow system", light: "Light", dark: "Dark", black: "Black" }, size: "Text size",
    privacy: "Privacy", changePin: "Change PIN", bio: "Unlock with fingerprint", auto: "Auto-lock", autoV: "After 30 seconds", removePin: "Remove PIN",
    lockedNotes: "Locked notes", lockMode: "PIN for locked notes", lockModeV: "One PIN for all notes", lockBio: "Open with fingerprint", lockBioBody: "Locked notes also open with your fingerprint or face",
    backup: "Backup & restore", exp: "Export backup", expBody: "Save all notes to one password-protected file", imp: "Import backup", impBody: "Bring back notes from an earlier backup, merged or replacing",
    langName: "English", locale: "en-GB",
    folderNames: { travel: "Travel", home: "Home" },
    notes: {
      trip: ["Istanbul trip", "# Before we go\nWe land on Thursday evening. The hotel is near the train station.\nFlat door code 4719\n\n# Don't forget\nPassport and phone charger."],
      shop: ["This week's shopping", ["Bread", "Milk", "Eggs", "Tomatoes", "*Coffee"]],
      gift: ["A gift for Ahmed", "He loves coffee and needs a new grinder. Ask his sister about the size."],
      clinic: ["Doctor's appointment", "Hope Hospital, second floor, ten in the morning."],
      books: ["Books to read", "Season of Migration to the North, Tayeb Salih\nThe Days, Taha Hussein"],
      party: ["Layla's surprise party", "Friday at eight. Don't tell her!"],
      bread: ["Mom's starter", "Feed it every morning."],
      speech: ["Graduation speech", "Friends,\nWe met here four years ago without knowing each other. Today we leave by the same door as family.\nThank you to those who taught us, and to those who waited for us every evening."],
      idea: ["Tonight's idea", "A small notebook for grandma's recipes."],
    },
    breadAlias: "Bread recipe", speechCut: "Friends,\n", speechOld: "Friends,\nWe met here four years ago.\nThank you to those who taught us.", cover: "4719",
  },
};
function count(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : `${n} ${n % 100 >= 3 && n % 100 <= 10 ? few : many}`; }

// Text styles, one set of bits per character.
const BOLD = 1, ITALIC = 2, STRIKE = 4, COVER = 8, H1 = 16, H2 = 32, PICKED = 64, SHOWN = 128;
const STYLES = { bold: BOLD, italic: ITALIC, strike: STRIKE, cover: COVER };
const CLASSES = [[BOLD, "b"], [ITALIC, "it"], [STRIKE, "st"], [COVER, "cv"], [H1, "h1"], [H2, "h2"], [PICKED, "pk"], [SHOWN, "sh"]];
const ALIAS_MAX = 60;
const SIZES = [0.85, 0.9, 1, 1.1, 1.2, 1.3];

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EMPHASIZED = "cubic-bezier(.2, 0, 0, 1)";
const icon = (name) => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const btn = (act, ic, label, cls = "", extra = "") => `<button type="button" class="ib ${cls}" data-act="${act}" aria-label="${esc(label)}" ${extra}>${icon(ic)}</button>`;

// Arabic letter variants match each other and vowel marks are ignored, as in the app's search.
function foldChar(c) {
  if ("أإآٱ".includes(c)) return "ا";
  if (c === "ة") return "ه";
  if (c === "ى" || c === "ئ") return "ي";
  if (c === "ؤ") return "و";
  return /[ـً-ٰٟ]/.test(c) ? "" : c.toLowerCase();
}
const fold = (s) => [...s].map(foldChar).join("");
const terms = (q) => q.split(/\s+/).map(fold).filter(Boolean);
function highlighted(text, query) {
  const list = terms(query);
  if (!list.length) return esc(text);
  const chars = [...text];
  let folded = "";
  const origin = [];
  chars.forEach((c, i) => { for (const f of foldChar(c)) { folded += f; origin.push(i); } });
  const on = new Set();
  for (const t of list) {
    for (let at = folded.indexOf(t); at >= 0; at = folded.indexOf(t, at + t.length)) {
      for (let i = origin[at]; i <= origin[at + t.length - 1]; i++) on.add(i);
    }
  }
  let out = "";
  chars.forEach((c, i) => {
    if (on.has(i) && !on.has(i - 1)) out += "<mark>";
    out += esc(c);
    if (on.has(i) && !on.has(i + 1)) out += "</mark>";
  });
  return out;
}

// Turns sample text into characters and styles; a line that starts with "# " is a heading.
function styled(source) {
  let text = "";
  const bits = [];
  source.split("\n").forEach((line, i) => {
    if (i) { text += "\n"; bits.push(0); }
    const heading = line.startsWith("# ");
    if (heading) line = line.slice(2);
    text += line;
    for (let k = 0; k < line.length; k++) bits.push(heading ? H2 : 0);
  });
  return { text, bits };
}
function runs(text, bits) {
  let out = "";
  for (let i = 0; i < text.length;) {
    let j = i + 1;
    while (j < text.length && bits[j] === bits[i]) j++;
    const cls = CLASSES.filter(([b]) => bits[i] & b).map(([, c]) => c).join(" ");
    out += cls ? `<span class="${cls}">${esc(text.slice(i, j))}</span>` : esc(text.slice(i, j));
    i = j;
  }
  return out;
}

// Moves the children of a list from where they were to where a change puts them.
export function glide(box, selector, change) {
  const nodes = () => [...box.querySelectorAll(selector)];
  const key = (n) => n.dataset.id;
  const before = new Map(nodes().map((n) => [key(n), n.getBoundingClientRect()]));
  change();
  if (REDUCED) return;
  for (const n of nodes()) {
    const a = before.get(key(n));
    const b = n.getBoundingClientRect();
    if (!a) n.animate({ opacity: [0, 1], scale: [0.94, 1] }, { duration: 320, easing: EMPHASIZED });
    else if (Math.abs(a.top - b.top) > 1 || Math.abs(a.left - b.left) > 1) {
      n.animate({ translate: [`${a.left - b.left}px ${a.top - b.top}px`, "0 0"] }, { duration: 460, easing: EMPHASIZED });
    }
  }
}

function easyPin(pin) {
  const d = [...pin].map(Number);
  const steps = new Set(d.slice(1).map((n, i) => n - d[i]));
  if (steps.size === 1 && (steps.has(1) || steps.has(-1))) return true;
  return [1, 2, 3].some((n) => d.every((x, i) => x === d[i % n]));
}

export class Phone {
  constructor(el) {
    this.el = el;
    this.start = el.dataset.name;
    this.run = 0; // raised to stop the demonstration in progress
    this.night = false;
    el.addEventListener("click", (e) => this.click(e));
    el.addEventListener("input", (e) => this.input(e));
    el.addEventListener("keydown", (e) => this.key(e));
    el.addEventListener("pointerdown", (e) => {
      this.takeOver();
      // The format bar and the ticks leave the text selection where it is.
      if (e.target.closest(".strip")) e.preventDefault();
    });
    el.addEventListener("submit", (e) => e.preventDefault());
    document.addEventListener("selectionchange", () => this.syncStrip());
  }
  q(s) { return this.el.querySelector(s); }
  takeOver() {
    this.run++;
    this.touched = true;
    this.q(".body")?.classList.remove("writing");
    if (this.open?.bits?.some((b) => b & PICKED)) { this.open.bits = this.open.bits.map((b) => b & ~PICKED); this.drawBody(); }
  }

  reset(lang = this.lang) {
    this.run++;
    clearInterval(this.waiting);
    this.lang = lang;
    const t = this.t = TEXT[lang];
    this.touched = false;
    Object.assign(this, { view: "active", folder: null, query: "", color: 0, colors: false, grid: false, sort: "updated", theme: "system", size: 1, pin: null, fails: 0, until: 0, open: null, covered: false, bio: true, lockBio: true });
    const make = (id, color, days, extra = {}) => {
      const [title, body] = t.notes[id];
      const isList = Array.isArray(body);
      return {
        id, title, color, days, made: days + 1, versions: [], ...(isList ? { list: body.map((s, i) => ({ id: i, text: s.replace("*", ""), done: s.startsWith("*") })) } : styled(body)), ...extra,
      };
    };
    this.next = 100;
    this.notes = [
      make("trip", 2, 1, { pinned: true, folder: "travel" }),
      make("shop", 3, 0, { folder: "home" }),
      make("clinic", 5, 2, { alarm: true }),
      make("bread", 0, 4, { alias: t.breadAlias }),
      make("gift", 1, 6),
      make("books", 6, 9),
    ];
    if (this.start === "lock") this.notes = [make("party", 4, 0), ...this.notes.filter((n) => n.id !== "bread")];
    if (this.start === "past") {
      const speech = make("speech", 5, 0);
      speech.versions = [
        { days: 0, hour: 9, title: speech.title, text: speech.text, bits: speech.bits },
        { days: 2, hour: 21, title: speech.title, ...styled(t.speechOld) },
      ];
      this.notes.unshift(speech);
    }
    if (this.start === "find") this.colors = true;
    this.draw();
    if (this.start === "write") { this.openNote("trip", false); this.strip(true); }
    if (this.start === "list") this.openNote("shop", false);
    if (this.start === "past") this.openNote("speech", false);
    if (this.start === "set") this.openSettings(false);
  }

  setNight(on) { this.night = on; this.look(); }
  look() {
    this.el.dataset.theme = this.theme === "system" ? (this.night ? "dark" : "light") : this.theme;
    this.el.style.setProperty("--size", this.size);
  }
  date(days, hour) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    if (hour !== undefined) d.setHours(hour, 24);
    return new Intl.DateTimeFormat(this.t.locale, hour === undefined ? { dateStyle: "medium" } : { dateStyle: "medium", timeStyle: "short" }).format(d);
  }

  // ----- Notes list
  draw() {
    const t = this.t;
    const item = (act, ic, label, cls = "") => `<button type="button" class="d-item ${cls}" data-act="${act}">${icon(ic)}${label}</button>`;
    this.el.innerHTML = `
      <div class="home">
        <div class="bar">${btn("drawer", "menu", t.menu)}<b class="bar-title"></b>${btn("grid", "grid", t.gridOn)}${btn("sort", "sort", t.sort)}</div>
        <div class="search">${icon("search")}<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" spellcheck="false" maxlength="60" placeholder="${t.search}" aria-label="${t.search}">${btn("clear", "close", t.clear, "sm")}</div>
        <div class="colors"><button type="button" class="chip" data-act="color" data-n="0">${t.any}</button>${this.swatches("color")}</div>
        <div class="cards"></div>
        <div class="dim" data-act="shut"></div>
        <div class="new"><button type="button" class="choice" data-act="newlist">${icon("list")}${t.list}</button><button type="button" class="choice" data-act="newnote">${icon("notes")}${t.note}</button><button type="button" class="fab" data-act="fab" aria-label="${t.add}">${icon("plus")}</button></div>
        <div class="menu sorts">${[["updated", t.updated], ["created", t.created], ["title", t.byTitle]].map(([k, l]) => `<button type="button" data-act="sortby" data-n="${k}"><i class="radio"></i>${l}</button>`).join("")}<hr><button type="button" data-act="colors">${t.byColor}</button></div>
        <div class="drawer"><div class="d-top"><span class="logo">${icon("logo")}</span><span><b>HoldNote</b><small>${t.hi}</small></span></div>
          ${item("view-active", "notes", t.all)}${item("view-archive", "archive", t.archive)}${item("view-trash", "trash", t.trash)}
          <p>${t.folders}</p>${item("folder-travel", "folder", t.folderNames.travel, "n2")}${item("folder-home", "folder", t.folderNames.home, "n3")}<hr>
          <span class="d-item">${icon("folderplus")}${t.folders}</span>${item("settings", "gear", t.settings)}<span class="d-item">${icon("info")}${t.about}</span></div>
      </div>
      <div class="note" hidden></div><div class="setts" hidden></div><div class="over" hidden></div>
      <div class="toast" role="status"></div>`;
    this.look();
    this.home();
  }
  swatches(act, chosen) {
    return [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button type="button" class="dot n${n}" data-act="${act}" data-n="${n}" aria-label="${this.t.color} ${n}" aria-pressed="${chosen === n}"></button>`).join("");
  }
  shown() {
    const words = terms(this.query);
    const key = { updated: (a, b) => a.days - b.days, created: (a, b) => a.made - b.made, title: (a, b) => a.title.localeCompare(b.title, this.lang) }[this.sort];
    return this.notes.filter((n) => {
      if ((n.where || "active") !== this.view) return false;
      if (this.folder && n.folder !== this.folder) return false;
      if (this.color && n.color !== this.color) return false;
      const text = fold(n.alias ? n.alias : `${n.title} ${n.list ? n.list.map((i) => i.text).join(" ") : n.text}`);
      return words.every((w) => text.includes(w));
    }).sort((a, b) => (b.pinned || 0) - (a.pinned || 0) || key(a, b));
  }
  preview(n) {
    if (n.alias) return "";
    if (n.list) return [...n.list.filter((i) => !i.done), ...n.list.filter((i) => i.done)].map((i) => `${i.done ? "☑" : "☐"} ${i.text}`).join("\n");
    // Covered text stays hidden in the list too.
    return n.text.split("").map((c, i) => (n.bits[i] & COVER && /\S/.test(c) ? "•" : c)).join("").split("\n").filter((l) => l.trim()).join("\n");
  }
  card(n) {
    const t = this.t;
    const title = n.alias || n.title;
    const text = this.preview(n);
    return `<button type="button" class="card n${n.color}" data-act="open" data-id="${n.id}">
      ${title ? `<b>${highlighted(title, this.query)}</b>` : ""}${n.alias ? `<span class="is-locked">${icon("lock")}${t.locked}</span>` : ""}${text ? `<span class="text">${highlighted(text, this.query)}</span>` : ""}
      <span class="foot">${n.color ? "<i></i>" : ""}<span>${this.date(n.days)}</span>${n.alarm ? icon("alarm") : ""}${n.pinned ? icon("pin") : ""}</span></button>`;
  }
  home() {
    const t = this.t;
    const list = this.shown();
    const q = (s) => this.q(s);
    q(".home .bar-title").textContent = this.folder ? t.folderNames[this.folder] : { active: t.all, archive: t.archive, trash: t.trash }[this.view];
    const g = q('[data-act="grid"]');
    g.innerHTML = icon(this.grid ? "rows" : "grid");
    g.setAttribute("aria-label", this.grid ? t.listOn : t.gridOn);
    const input = q(".search input");
    if (input.value !== this.query) input.value = this.query;
    q(".search .ib").hidden = !this.query;
    q(".colors").hidden = !this.colors && !this.color;
    this.el.querySelectorAll(".colors button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.n === this.color));
    this.el.querySelectorAll("[data-act=sortby]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.n === this.sort));
    this.el.querySelectorAll(".drawer .d-item").forEach((b) => b.classList.toggle("on", b.dataset.act === (this.folder ? `folder-${this.folder}` : `view-${this.view}`)));
    q(".new").hidden = this.view !== "active";
    const cards = q(".cards");
    cards.classList.toggle("grid", this.grid);
    glide(cards, ".card", () => {
      if (list.length) { cards.innerHTML = list.map((n) => this.card(n)).join(""); return; }
      const [ic, a, b] = this.query || this.color ? ["search", t.none, t.noneBody] : { active: ["notes", t.empty, t.emptyBody], archive: ["archive", t.archiveEmpty, t.archiveBody], trash: ["trash", t.trashEmpty, t.trashBody] }[this.view];
      cards.innerHTML = `<div class="empty"><span>${icon(ic)}</span><b>${a}</b><p>${b}</p></div>`;
    });
  }
  mode(name, on) {
    const h = this.q(".home");
    h.classList.toggle(name, on ?? !h.classList.contains(name));
    const fab = this.q(".fab");
    fab.setAttribute("aria-label", h.classList.contains("adding") ? this.t.close : this.t.add);
  }
  shut() { this.q(".home").classList.remove("adding", "drawing", "sorting"); this.q(".fab").setAttribute("aria-label", this.t.add); }
  search(text) { this.query = text; this.home(); }

  // ----- Note
  find(id) { return this.notes.find((n) => String(n.id) === String(id)); }
  grow(layer, from, out = false) {
    if (REDUCED || !from) return null;
    const a = from.getBoundingClientRect();
    const b = layer.getBoundingClientRect();
    if (!b.width || !a.width) return null;
    const small = { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0 };
    const full = { transform: "none", opacity: 1 };
    return layer.animate(out ? [full, small] : [small, { ...full, offset: 0.45, transform: undefined }, full].map(({ transform, ...k }) => (transform ? { transform, ...k } : k)), { duration: out ? 300 : 340, easing: EMPHASIZED });
  }
  openNote(id, animate = true, from) {
    const n = this.find(id);
    this.open = n;
    this.before = structuredClone({ title: n.title, text: n.text, bits: n.bits, list: n.list });
    this.undo = []; this.redo = [];
    this.drawNote();
    const layer = this.q(".note");
    layer.hidden = false;
    this.q(".home").inert = true;
    if (animate) this.grow(layer, from || this.q(`.card[data-id="${n.id}"]`));
  }
  drawNote() {
    const { t, open: n } = this;
    const layer = this.q(".note");
    const menu = (act, ic, label, cls = "") => (act ? `<button type="button" class="${cls}" data-act="${act}">${icon(ic)}${label}</button>` : `<span>${icon(ic)}${label}</span>`);
    const text = n.list ? n.list.map((i) => i.text).join(" ") : n.text;
    layer.innerHTML = `
      <div class="bar">${btn("back", "back", t.back, "flip")}<span class="grow"></span>
        ${n.list ? "" : `${btn("undo", "undo", t.undo, "flip")}${btn("redo", "redo", t.redo, "flip")}${btn("strip", "format", t.format, "", 'aria-pressed="false"')}`}
        ${btn("pin", n.pinned ? "pinned" : "pin", n.pinned ? t.unpin : t.pin)}${btn("more", "more", t.more)}</div>
      ${n.list ? "" : `<div class="strip-box"><div class="strip" role="group" aria-label="${t.format}">${["h1", "h2", "normal"].map((f) => `<button type="button" data-act="fmt" data-n="${f}" aria-label="${t.fmt[f]}">${{ h1: "H1", h2: "H2", normal: "Aa" }[f]}</button>`).join("")}<hr>${["bold", "italic", "strike", "cover", "clear"].map((f) => `<button type="button" class="on-sel" data-act="fmt" data-n="${f}" aria-label="${t.fmt[f]}">${icon(f)}</button>`).join("")}</div></div>`}
      <div class="page">
        <div class="meta"><span class="chip">${n.folder ? `<span class="n${{ travel: 2, home: 3 }[n.folder]}">${icon("folder")}</span>${t.folderNames[n.folder]}` : `${icon("folder")}${t.noFolder}`}</span><button type="button" class="chip" data-act="palette">${n.color ? `<i class="dot n${n.color}"></i>` : icon("palette")}${t.color}</button><span class="chip">${icon("image")}${t.image}</span></div>
        <input class="title" type="text" maxlength="120" autocomplete="off" placeholder="${t.title}" aria-label="${t.title}" value="${esc(n.title)}">
        ${n.list ? `<div class="items"></div>` : `<div class="body" contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-label="${t.note}" data-hint="${t.hint}" spellcheck="false"></div>`}
      </div>
      <div class="menu note-menu">${menu("", "reading", t.reading)}${menu("", "alarm", t.reminder)}${menu("history", "history", t.history)}${menu("", "send", t.send)}${n.where === "trash" ? menu("restore", "history", t.restore) : menu("archive", "archive", n.where === "archive" ? t.unarchive : t.toArchive)}${n.alias ? menu("unlock", "unlock", t.unlock) : menu("lock", "lock", t.lock)}<hr>${menu("trash", "trash", t.toTrash, "danger")}<hr><small>${icon("notes")}<span class="stats">${t.stats((text.match(/\S+/g) || []).length, text.replace(/\s/g, "").length)}</span></small><small>${icon("clock")}${t.edited(this.date(n.days))}</small></div>`;
    if (n.list) this.drawItems(); else this.drawBody();
  }
  drawBody() {
    const b = this.q(".body");
    if (!b) return;
    b.innerHTML = runs(this.open.text, this.open.bits);
    b.classList.toggle("blank", !this.open.text);
    this.q('[data-act="undo"]').hidden = this.q('[data-act="redo"]').hidden = !this.undo.length && !this.redo.length;
    this.q('[data-act="undo"]').disabled = !this.undo.length;
    this.q('[data-act="redo"]').disabled = !this.redo.length;
    this.syncStrip();
  }
  closeNote() {
    const n = this.open;
    if (!n) return;
    const b = this.before;
    n.bits &&= n.bits.map((x) => x & ~(SHOWN | PICKED)); // covered again
    if (n.list) n.list = n.list.filter((i) => i.text.trim());
    const empty = !n.title.trim() && !(n.list ? n.list.length : n.text.trim());
    if (empty) this.notes = this.notes.filter((x) => x !== n);
    else if (b.title !== n.title || b.text !== n.text || JSON.stringify(b.list) !== JSON.stringify(n.list)) {
      n.days = 0;
      if (b.title || b.text || b.list?.length) n.versions.unshift({ days: 0, hour: new Date().getHours(), ...b });
    }
    this.open = null;
    const layer = this.q(".note");
    this.q(".home").inert = false;
    this.home();
    const back = this.grow(layer, this.q(`.card[data-id="${n.id}"]`), true);
    const hide = () => { if (!this.open) layer.hidden = true; };
    if (back) back.onfinish = hide; else hide();
  }
  create(list) {
    const n = { id: this.next++, title: "", color: 0, days: 0, made: 0, versions: [], ...(list ? { list: [{ id: 0, text: "", done: false }] } : { text: "", bits: [] }) };
    this.notes.unshift(n);
    this.shut();
    this.openNote(n.id, true, this.q(".fab"));
    return n;
  }

  // Selected characters in the open note: the visitor's, or the demonstration's.
  picked() {
    const n = this.open;
    const b = this.q(".body");
    if (!n || !b) return null;
    const first = n.bits.findIndex((x) => x & PICKED);
    if (first >= 0) return [first, n.bits.findLastIndex((x) => x & PICKED) + 1];
    const s = getSelection();
    if (!s.rangeCount || !b.contains(s.anchorNode) || !b.contains(s.focusNode)) return null;
    const r = s.getRangeAt(0);
    const start = document.createRange();
    start.selectNodeContents(b);
    start.setEnd(r.startContainer, r.startOffset);
    const a = start.toString().length;
    return [a, a + r.toString().length];
  }
  select(a, b) {
    const body = this.q(".body");
    const at = (n) => {
      const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      for (let node; (node = walk.nextNode());) { if (n <= node.length) return [node, n]; n -= node.length; }
      return [body, body.childNodes.length];
    };
    const r = document.createRange();
    r.setStart(...at(a));
    r.setEnd(...at(b));
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  syncStrip() {
    const strip = this.q(".strip");
    if (!strip || !this.open || this.open.list) return;
    const p = this.picked();
    strip.classList.toggle("has", !!p && p[1] > p[0]);
  }
  strip(on) {
    const b = this.q('[data-act="strip"]');
    on ??= b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    this.q(".strip-box").classList.toggle("on", on);
    this.q(".strip").inert = !on;
  }
  remember() {
    this.undo.push({ text: this.open.text, bits: [...this.open.bits] });
    if (this.undo.length > 100) this.undo.shift();
    this.redo = [];
  }
  step(from, to) {
    if (!from.length) return;
    to.push({ text: this.open.text, bits: this.open.bits });
    Object.assign(this.open, from.pop());
    this.drawBody();
  }
  format(f, keep = true) {
    const n = this.open;
    let p = this.picked();
    if (!p) return;
    const [a, b] = p;
    if (f in STYLES || f === "clear") {
      if (a === b) return;
      this.remember();
      const s = STYLES[f];
      const all = s && n.bits.slice(a, b).every((x, i) => x & s || n.text[a + i] === "\n");
      for (let i = a; i < b; i++) n.bits[i] = f === "clear" ? n.bits[i] & (H1 | H2) : all ? n.bits[i] & ~s : (n.bits[i] | s) & ~SHOWN;
    } else {
      this.remember();
      const from = n.text.lastIndexOf("\n", a - 1) + 1;
      const end = n.text.indexOf("\n", Math.max(a, b - 1));
      for (let i = from; i < (end < 0 ? n.text.length : end); i++) n.bits[i] = (n.bits[i] & ~(H1 | H2)) | { h1: H1, h2: H2, normal: 0 }[f];
    }
    n.bits = n.bits.map((x) => x & ~PICKED);
    this.drawBody();
    if (keep) this.select(a, b);
  }
  typed() {
    const n = this.open;
    const now = this.q(".body").textContent;
    const old = n.text;
    if (now === old) return;
    if (Date.now() - (this.typedAt || 0) > 1000) this.remember();
    this.typedAt = Date.now();
    let a = 0;
    while (a < old.length && a < now.length && old[a] === now[a]) a++;
    let z = 0;
    while (z < old.length - a && z < now.length - a && old[old.length - 1 - z] === now[now.length - 1 - z]) z++;
    const left = a && old[a - 1] !== "\n" ? n.bits[a - 1] & (BOLD | ITALIC | STRIKE | H1 | H2) : 0;
    const added = [...now.slice(a, now.length - z)].flatMap((c) => Array(c.length).fill(c === "\n" ? 0 : left));
    n.bits = [...n.bits.slice(0, a), ...added, ...n.bits.slice(old.length - z)];
    n.text = now;
    this.q(".body").classList.toggle("blank", !now);
    const u = this.q('[data-act="undo"]');
    u.hidden = this.q('[data-act="redo"]').hidden = false;
    u.disabled = false;
    this.q('[data-act="redo"]').disabled = true;
  }

  // ----- Checklist
  drawItems() {
    const t = this.t;
    const row = (i) => `<div class="item ${i.done ? "done" : ""}" data-id="${i.id}"><button type="button" class="box" role="checkbox" aria-checked="${i.done}" data-act="tick" aria-label="${esc(t.tick(i.text))}">${icon("check")}</button><input type="text" maxlength="200" autocomplete="off" placeholder="${t.item}" aria-label="${t.item}" value="${esc(i.text)}">${btn("drop", "close", t.removeItem, "sm")}</div>`;
    const list = this.open.list;
    const done = list.filter((i) => i.done);
    this.q(".items").innerHTML = `${list.filter((i) => !i.done).map(row).join("")}<button type="button" class="add-item" data-act="additem">${icon("plus")}${t.addItem}</button>${done.length ? `<hr><p>${t.done(done.length)}</p>${done.map(row).join("")}` : ""}`;
  }
  change(edit, focus) {
    glide(this.q(".items"), ".item", () => { edit(); this.drawItems(); });
    if (focus !== undefined) this.q(`.item[data-id="${focus}"] input`)?.focus({ preventScroll: true });
  }
  tick(id) {
    this.change(() => {
      const list = this.open.list;
      const i = list.findIndex((x) => x.id === id);
      const [it] = list.splice(i, 1);
      it.done = !it.done;
      list.push(it);
    });
  }
  addItem(after) {
    const it = { id: this.next++, text: "", done: false };
    const list = this.open.list;
    this.change(() => {
      const at = after === undefined ? list.filter((i) => !i.done).length : list.findIndex((i) => i.id === after) + 1;
      if (after === undefined) { const open = list.filter((i) => !i.done); this.open.list = [...open, it, ...list.filter((i) => i.done)]; } else list.splice(at, 0, it);
    }, it.id);
  }
  dropItem(id) {
    const open = this.open.list.filter((i) => !i.done);
    const i = open.findIndex((x) => x.id === id);
    const near = open[i - 1] || open[i + 1];
    this.change(() => { this.open.list = this.open.list.filter((x) => x.id !== id); }, near?.id);
  }

  // ----- Dialogs, sheets and PINs
  over(html, kind) {
    const o = this.q(".over");
    o.className = `over ${kind}`;
    const focused = this.el.contains(document.activeElement);
    // One dialog may take another's place; what lies under them stays the same.
    if (o.hidden) this.under = [this.q(".home"), this.q(".note"), this.q(".setts")].filter((x) => !x.inert);
    o.innerHTML = html;
    o.hidden = false;
    this.under.forEach((x) => { x.inert = true; });
    // Keys reach the dialog once the visitor is inside the phone.
    if (focused) o.querySelector("[role=dialog]").focus({ preventScroll: true });
  }
  closeOver() {
    const o = this.q(".over");
    if (o.hidden) return;
    o.hidden = true;
    o.innerHTML = "";
    this.under.forEach((x) => { x.inert = false; });
    clearInterval(this.waiting);
  }
  dialog(title, body, buttons, ic = "") {
    this.over(`<div class="dialog" role="dialog" tabindex="-1" aria-label="${esc(title)}">${ic ? icon(ic) : ""}<b>${esc(title)}</b>${body}<div class="d-btns">${buttons.map(([act, label]) => `<button type="button" data-act="${act}">${label}</button>`).join("")}</div></div>`, "center");
  }
  askPin(title, sub, check, finger = true) {
    this.pad = { check, digits: "" };
    const t = this.t;
    const key = (n) => `<button type="button" class="key" data-act="digit" data-n="${n}">${n}</button>`;
    this.over(`<div class="pad" role="dialog" tabindex="-1" aria-label="${esc(title)}">${btn("closeover", "close", t.cancel, "x")}<span class="lock-round">${icon("lock")}</span><b class="pad-title">${esc(title)}</b><p class="pad-sub">${esc(sub)}</p><div class="dots">${"<i></i>".repeat(6)}</div><p class="pad-msg" role="status"></p>
      <div class="keys" dir="ltr">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(key).join("")}${finger ? btn("finger", "finger", t.finger, "key bare") : "<span></span>"}${key(0)}${btn("erase", "erase", t.erase, "key bare")}</div></div>`, "full");
  }
  digit(n) {
    const p = this.pad;
    if (!p || p.digits.length >= 6 || this.q(".pad").classList.contains("off")) return;
    p.digits += n;
    this.padDots();
    if (p.digits.length < 6) return;
    const pin = p.digits;
    setTimeout(() => {
      if (this.pad !== p || !this.q(".pad")) return;
      p.digits = "";
      const error = p.check(pin);
      if (this.pad !== p || !this.q(".pad")) return;
      this.padDots(!!error);
      this.q(".pad-msg").textContent = error || "";
    }, 220);
  }
  padDots(bad = false) {
    const d = this.q(".dots");
    d.classList.toggle("bad", bad);
    [...d.children].forEach((x, i) => x.classList.toggle("on", i < this.pad.digits.length));
    if (!bad) this.q(".pad-msg").textContent = "";
  }
  // Until the visitor locks a note with a PIN of their own, any six digits open the sample.
  tryPin(done) {
    return (pin) => {
      if (!this.pin || pin === this.pin) { this.fails = this.until = 0; this.closeOver(); done(); return null; }
      this.fails++;
      if (this.fails < 5) return this.t.wrong(5 - this.fails);
      this.until = Date.now() + 30000 * 2 ** (this.fails - 5);
      return this.pause();
    };
  }
  // After five wrong PINs the pad waits, also when it is closed and opened again.
  pause() {
    const pad = this.q(".pad");
    const left = () => Math.ceil((this.until - Date.now()) / 1000);
    pad.classList.add("off");
    this.waiting = setInterval(() => {
      if (left() > 0) { this.q(".pad-msg").textContent = this.t.wait(left()); return; }
      clearInterval(this.waiting);
      pad.classList.remove("off");
      this.padDots();
    }, 1000);
    return this.t.wait(left());
  }
  askAlias() {
    const t = this.t;
    this.dialog(t.aliasTitle, `<p>${t.aliasBody}</p><label class="field"><small>${t.alias}</small><input type="text" class="alias" maxlength="${ALIAS_MAX}" autocomplete="off"></label>`, [["closeover", t.cancel], ["alias", this.pin ? t.lockIt : t.next]], "lock");
    this.q('[data-act="alias"]').disabled = true;
    this.q(".alias").focus({ preventScroll: true });
  }
  aliasDone() {
    const alias = this.q(".alias").value.trim();
    if (!alias) return;
    const { t, open: n } = this;
    const finish = () => { this.closeOver(); n.alias = alias; this.closeNote(); };
    if (this.pin) { finish(); return; }
    const first = () => {
      this.askPin(t.pinTitle, t.pinBody, (pin) => {
        if (easyPin(pin)) return t.weak;
        this.askPin(t.again, t.againBody, (second) => {
          if (second === pin) { this.pin = pin; finish(); return null; }
          first();
          this.padDots(true);
          this.q(".pad-msg").textContent = t.mismatch;
          return null;
        }, false);
        return null;
      }, false);
    };
    first();
  }
  history() {
    const { t, open: n } = this;
    const rows = n.versions.map((v, i) => `<button type="button" data-act="version" data-n="${i}"><b>${this.date(v.days, v.hour)}</b><small>${esc([v.title, this.preview(v)].filter(Boolean).join(" · "))}</small></button>`).join("");
    this.over(`<div class="veil" data-act="closeover"></div><div class="sheet" role="dialog" tabindex="-1" aria-label="${t.history}"><i class="grip"></i><b>${t.history}</b>${rows || `<p>${t.noHistory}</p>`}</div>`, "low");
  }
  version(i) {
    const { t, open: n } = this;
    const v = n.versions[i];
    this.dialog(this.date(v.days, v.hour), `<div class="old"><b>${esc(v.title)}</b><p>${esc(this.preview(v))}</p></div>`, [["closeover", t.cancel], ["bringback", t.restore]]);
    this.chosen = v;
  }
  bringBack() {
    const n = this.open;
    Object.assign(n, structuredClone({ title: this.chosen.title, text: this.chosen.text, bits: this.chosen.bits, list: this.chosen.list }));
    this.closeOver();
    this.drawNote();
    const page = this.q(".body, .items");
    if (!REDUCED) page.animate({ clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] }, { duration: 700, easing: EMPHASIZED });
    this.toast(this.t.restored);
  }
  toast(text, undo) {
    const n = this.q(".toast");
    n.innerHTML = `<span>${text}</span>${undo ? `<button type="button" data-act="undotrash">${this.t.undo}</button>` : ""}`;
    this.undoTrash = undo;
    n.classList.add("on");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => n.classList.remove("on"), 3000);
  }
  put(where, text) {
    const n = this.open;
    const was = n.where;
    n.where = where;
    this.closeNote();
    if (text) this.toast(text, () => { n.where = was; this.home(); });
  }

  // ----- Settings
  openSettings(animate = true) {
    this.shut();
    this.drawSettings();
    const s = this.q(".setts");
    s.hidden = false;
    s.scrollTop = 0;
    this.q(".home").inert = true;
    if (animate && !REDUCED) s.animate({ opacity: [0, 1], translate: ["0 6%", "0 0"] }, { duration: 260, easing: EMPHASIZED });
  }
  drawSettings() {
    const t = this.t;
    const row = (ic, title, sub, end = "") => `<div class="set">${icon(ic)}<span class="grow">${title}${sub ? `<small>${sub}</small>` : ""}</span>${end}</div>`;
    const value = (v) => `<span class="value">${v}${icon("chevron")}</span>`;
    const flip = (ic, title, sub, key) => `<button type="button" class="set" role="switch" aria-checked="${this[key]}" data-act="switch" data-n="${key}">${icon(ic)}<span class="grow">${title}${sub ? `<small>${sub}</small>` : ""}</span><i class="switch"></i></button>`;
    const group = (title, ...rows) => `<p class="g-title">${title}</p><div class="group">${rows.join("")}</div>`;
    this.q(".setts").innerHTML = `<div class="bar">${btn("setback", "back", t.back, "flip")}<b class="bar-title">${t.settings}</b></div><div class="s-page">
      ${group(t.general, row("person", t.name, "", value(t.sara)), row("globe", t.language, "", value(t.langName)),
        `<button type="button" class="set" data-act="theme">${icon("moon")}<span class="grow">${t.theme}</span>${value(t.themes[this.theme])}</button>`,
        `<div class="set tall">${icon("size")}<span class="grow"><span class="size-top">${t.size}<b>${Math.round(this.size * 100)}%</b></span><span class="sizes" role="group" aria-label="${t.size}" dir="ltr">${SIZES.map((s, i) => `<button type="button" class="s${i}" data-act="size" data-n="${s}" aria-pressed="${s === this.size}" aria-label="${Math.round(s * 100)}%">A</button>`).join("")}</span></span></div>`)}
      ${group(t.privacy, row("dial", t.changePin), flip("finger", t.bio, "", "bio"), row("timer", t.auto, "", value(t.autoV)), row("unlock", t.removePin))}
      ${group(t.lockedNotes, row("lock", t.lockMode, t.lockModeV), flip("finger", t.lockBio, t.lockBioBody, "lockBio"))}
      ${group(t.backup, row("up", t.exp, t.expBody), row("down", t.imp, t.impBody))}</div>`;
  }

  // ----- Events
  click(e) {
    const cover = e.target.closest(".body .cv:not(.sh)");
    if (cover) {
      let at = 0;
      for (let p = cover.previousSibling; p; p = p.previousSibling) at += p.textContent.length;
      const b = this.open.bits;
      while (at > 0 && b[at - 1] & COVER) at--;
      for (; b[at] & COVER; at++) b[at] |= SHOWN;
      this.drawBody();
      return;
    }
    const b = e.target.closest("[data-act]");
    this.el.querySelectorAll(".note.menued").forEach((n) => { if (!b || b.dataset.act !== "more") n.classList.remove("menued"); });
    if (!b) { if (this.q(".home").classList.contains("sorting")) this.shut(); return; }
    const { act, n } = b.dataset;
    const note = this.open;
    const id = Number(b.closest(".item")?.dataset.id);
    if (act.startsWith("view-") || act.startsWith("folder-")) {
      const [kind, name] = act.split("-");
      this.view = kind === "view" ? name : "active";
      this.folder = kind === "folder" ? name : null;
      this.shut();
      this.home();
      return;
    }
    const acts = {
      drawer: () => this.mode("drawing"), sort: () => this.mode("sorting"), fab: () => this.mode("adding"), shut: () => this.shut(),
      grid: () => { this.grid = !this.grid; this.home(); },
      sortby: () => { this.sort = n; this.shut(); this.home(); },
      colors: () => { this.colors = !this.colors; if (!this.colors) this.pickColor(0); this.shut(); this.home(); },
      color: () => this.pickColor(+n === this.color ? 0 : +n),
      clear: () => { this.search(""); this.q(".search input").focus({ preventScroll: true }); },
      newnote: () => { this.create(false); this.q(".body").focus({ preventScroll: true }); },
      newlist: () => { this.create(true); this.q(".item input").focus({ preventScroll: true }); },
      settings: () => this.openSettings(),
      open: () => {
        const it = this.find(b.dataset.id);
        if (!it.alias) { this.openNote(it.id); return; }
        const go = () => this.openNote(it.id);
        this.askPin(this.t.open, it.alias, this.tryPin(go));
        this.afterFinger = go;
        if (this.until > Date.now()) this.q(".pad-msg").textContent = this.pause();
      },
      back: () => this.closeNote(),
      undo: () => this.step(this.undo, this.redo), redo: () => this.step(this.redo, this.undo),
      strip: () => this.strip(), fmt: () => this.format(n),
      pin: () => { note.pinned = !note.pinned; b.innerHTML = icon(note.pinned ? "pinned" : "pin"); b.setAttribute("aria-label", note.pinned ? this.t.unpin : this.t.pin); },
      more: () => this.q(".note").classList.toggle("menued"),
      palette: () => this.dialog(this.t.color, `<div class="palette"><button type="button" class="dot n0" data-act="paint" data-n="0" aria-label="∅" aria-pressed="${!note.color}">∅</button>${this.swatches("paint", note.color)}</div>`, [["closeover", this.t.cancel]]),
      paint: () => { note.color = +n; this.closeOver(); this.q('[data-act="palette"]').innerHTML = `${note.color ? `<i class="dot n${note.color}"></i>` : icon("palette")}${this.t.color}`; },
      history: () => this.history(), version: () => this.version(+n), bringback: () => this.bringBack(),
      archive: () => (note.where === "archive" ? this.put("active") : this.put("archive", this.t.archived)),
      trash: () => this.put("trash", this.t.trashed), restore: () => this.put("active"),
      undotrash: () => { this.undoTrash?.(); this.q(".toast").classList.remove("on"); },
      lock: () => this.askAlias(), alias: () => this.aliasDone(),
      unlock: () => { delete note.alias; if (!this.notes.some((x) => x.alias)) this.pin = null; this.drawNote(); },
      tick: () => this.tick(id), additem: () => this.addItem(), drop: () => this.dropItem(id),
      digit: () => this.digit(n), erase: () => { if (this.q(".pad").classList.contains("off")) return; this.pad.digits = this.pad.digits.slice(0, -1); this.padDots(); },
      finger: () => { this.fails = this.until = 0; this.closeOver(); this.afterFinger?.(); },
      closeover: () => this.closeOver(),
      setback: () => { this.q(".setts").hidden = true; this.q(".home").inert = false; },
      theme: () => this.dialog(this.t.theme, `<div class="radios">${["system", "light", "dark", "black"].map((k) => `<button type="button" data-act="settheme" data-n="${k}" aria-pressed="${k === this.theme}"><i class="radio"></i>${this.t.themes[k]}</button>`).join("")}</div>`, [["closeover", this.t.cancel]]),
      settheme: () => { this.theme = n; this.closeOver(); this.look(); this.redrawSettings(); },
      size: () => { this.size = +n; this.look(); this.redrawSettings(); },
      switch: () => { this[n] = !this[n]; b.setAttribute("aria-checked", this[n]); },
    };
    acts[act]?.();
  }
  redrawSettings() {
    const s = this.q(".setts");
    const at = s.scrollTop;
    this.drawSettings();
    s.scrollTop = at;
  }
  pickColor(n) {
    this.color = n;
    this.home();
    this.el.dispatchEvent(new CustomEvent("notecolor", { bubbles: true, detail: n }));
  }
  input(e) {
    const f = e.target;
    if (f.closest(".search")) this.search(f.value);
    else if (f.classList.contains("title")) this.open.title = f.value;
    else if (f.classList.contains("body")) this.typed();
    else if (f.classList.contains("alias")) this.q('[data-act="alias"]').disabled = !f.value.trim();
    else if (f.closest(".item")) this.open.list.find((i) => i.id === +f.closest(".item").dataset.id).text = f.value;
  }
  key(e) {
    this.takeOver();
    if (e.isComposing) return;
    const item = e.target.closest(".item");
    if (e.key === "Escape") { this.closeOver(); this.shut(); this.q(".note").classList.remove("menued"); }
    else if (e.key === "Enter" && e.target.classList.contains("title")) { e.preventDefault(); this.q(".body, .item input")?.focus({ preventScroll: true }); }
    else if (e.key === "Enter" && e.target.classList.contains("alias")) this.aliasDone();
    else if (item && e.target.tagName === "INPUT") {
      if (e.key === "Enter") { e.preventDefault(); this.addItem(+item.dataset.id); }
      else if (e.key === "Backspace" && !e.target.value && this.open.list.length > 1) { e.preventDefault(); this.dropItem(+item.dataset.id); }
    } else if (e.target.closest(".pad") && /^\d$/.test(e.key)) this.digit(e.key);
  }

  // ----- Demonstrations, played when the section is reached and stopped by the first touch
  async tap(selector) {
    const b = this.q(selector);
    if (!b) return;
    b.classList.add("hit");
    await sleep(190);
    b.classList.remove("hit");
  }
  async play() {
    if (REDUCED || this.touched) return;
    if (this.start === "home") { if (this.played) return; this.played = true; } else if (this.start !== "set") this.reset();
    const me = ++this.run;
    const pause = async (ms) => { await sleep(ms); if (me !== this.run) throw 0; };
    try { await this[`demo_${this.start}`]?.(pause); } catch (x) { if (x !== 0) throw x; }
  }
  async demo_home(pause) {
    const [title, text] = this.t.notes.idea;
    await pause(2600);
    await this.tap(".fab"); await pause(0);
    this.mode("adding", true);
    await pause(750);
    await this.tap('[data-act="newnote"]'); await pause(0);
    const n = this.create(false);
    await pause(500);
    const field = this.q(".title");
    for (let i = 1; i <= title.length; i++) { n.title = field.value = title.slice(0, i); await pause(55); }
    await pause(200);
    for (let i = 1; i <= text.length; i++) { n.text = text.slice(0, i); n.bits = Array(i).fill(0); this.drawBody(); this.q(".body").classList.add("writing"); await pause(42); }
    await pause(700);
    this.closeNote();
  }
  async demo_write(pause) {
    const n = this.open;
    const at = n.text.indexOf(this.t.cover);
    await pause(1100);
    for (let i = 0; i < this.t.cover.length; i++) { n.bits[at + i] |= PICKED; this.drawBody(); await pause(110); }
    await pause(500);
    await this.tap('[data-n="cover"]'); await pause(0);
    this.format("cover", false);
  }
  async demo_list(pause) {
    await pause(1100);
    this.tick(0);
    await pause(1300);
    this.tick(2);
  }
  async demo_find(pause) {
    const word = this.word;
    if (!word) return;
    await pause(700);
    for (let i = 1; i <= word.length; i++) { this.search(word.slice(0, i)); await pause(120); }
  }
  async demo_lock(pause) {
    await pause(1300);
    this.cover();
  }
  // Shows the first note under the cover name written on the page.
  cover(name = this.name) {
    const n = this.find("party");
    if (!n) return;
    this.name = name;
    n.alias = name.trim() || this.t.locked;
    this.home();
    const c = this.q(`.card[data-id="party"]`);
    if (!REDUCED && !this.covered) c.animate({ clipPath: ["inset(0 0 0 100% round 1em)", "inset(0 0 0 0 round 1em)"] }, { duration: 620, easing: EMPHASIZED });
    this.covered = true;
  }
  async demo_past(pause) {
    const n = this.open;
    await pause(1000);
    const keep = this.t.speechCut.length;
    for (let i = keep; i < n.text.length; i++) n.bits[i] |= PICKED;
    this.drawBody();
    await pause(800);
    n.text = n.text.slice(0, keep);
    n.bits = n.bits.slice(0, keep).map(() => 0);
    this.drawBody();
    await pause(1300);
    await this.tap('[data-act="more"]'); await pause(0);
    this.q(".note").classList.add("menued");
    await pause(800);
    await this.tap('[data-act="history"]'); await pause(0);
    this.q(".note").classList.remove("menued");
    this.history();
    await pause(1300);
    await this.tap('[data-act="version"]'); await pause(0);
    this.version(0);
    await pause(1300);
    await this.tap('[data-act="bringback"]'); await pause(0);
    this.bringBack();
  }
}
export const WORDS = { ar: ["احمد", "مستشفي", "للقراءه"], en: ["ahmed", "hospital", "read"] };
