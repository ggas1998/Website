/* Runs before first paint so the page never flashes the wrong theme. */
try { const t = localStorage.getItem("theme"); if (t === "dark" || t === "light") document.documentElement.dataset.theme = t; } catch {}
document.documentElement.classList.add("js");
/* If the main script fails to load or to start, fall back to the layout that needs no script. */
addEventListener("load", () => { if (!document.documentElement.classList.contains("ready")) document.documentElement.classList.remove("js"); });
