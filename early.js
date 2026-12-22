// Runs before the first paint: the visitor's own choice comes first, then the browser's language
// and the system's light or dark setting.
(() => {
  const root = document.documentElement;
  const recall = (name) => { try { return localStorage.getItem(name); } catch { return null; } };
  const wanted = [recall("holdnote-lang"), ...(navigator.languages || [navigator.language])];
  const known = wanted.map((l) => String(l).slice(0, 2).toLowerCase()).find((l) => l === "ar" || l === "en");
  root.lang = known || "en";
  root.dir = root.lang === "ar" ? "rtl" : "ltr";
  const theme = recall("holdnote-theme");
  root.classList.toggle("night", theme ? theme === "night" : matchMedia("(prefers-color-scheme: dark)").matches);
  // The page is written in Arabic; it waits a moment while the English text is put in.
  if (root.lang === "en") {
    root.classList.add("wait");
    setTimeout(() => root.classList.remove("wait"), 1500);
  }
})();
