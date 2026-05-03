(() => {
  const STORAGE_KEY = "doors-treasures-pake-settings";

  function readSettings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (_error) {
      return {};
    }
  }

  function writeSettings(settings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }

  function toast(message) {
    if (typeof window.pakeToast === "function") {
      window.pakeToast(message);
    }
  }

  function applySettings(settings) {
    document.body.classList.toggle("pake-compact", Boolean(settings.compact));
    document.body.classList.toggle(
      "pake-hidden-toolbar",
      Boolean(settings.hiddenToolbar),
    );
  }

  function toggleSetting(name, label) {
    const settings = readSettings();
    settings[name] = !settings[name];
    writeSettings(settings);
    applySettings(settings);
    toast(`${label}: ${settings[name] ? "включено" : "выключено"}`);
  }

  function addToolbar() {
    if (document.querySelector(".pake-custom-toolbar")) return;

    const toolbar = document.createElement("div");
    toolbar.className = "pake-custom-toolbar";
    toolbar.innerHTML = `
      <button type="button" data-action="compact" title="Компактный режим">⤢</button>
      <button type="button" data-action="reload" title="Обновить игру">↻</button>
      <button type="button" data-action="hide" title="Скрыть панель">×</button>
    `;

    toolbar.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;

      if (button.dataset.action === "compact") {
        toggleSetting("compact", "Компактный режим");
      }

      if (button.dataset.action === "reload") {
        window.location.reload();
      }

      if (button.dataset.action === "hide") {
        toggleSetting("hiddenToolbar", "Панель");
      }
    });

    document.body.appendChild(toolbar);
  }

  function addShortcuts() {
    if (window.__doorsTreasuresPakeShortcuts) return;
    window.__doorsTreasuresPakeShortcuts = true;

    document.addEventListener("keydown", (event) => {
      if (!event.altKey) return;

      const key = event.key.toLowerCase();
      if (key === "r") {
        event.preventDefault();
        window.location.reload();
      }

      if (key === "c") {
        event.preventDefault();
        toggleSetting("compact", "Компактный режим");
      }

      if (key === "h") {
        event.preventDefault();
        toggleSetting("hiddenToolbar", "Панель");
      }
    });
  }

  function init() {
    applySettings(readSettings());
    addToolbar();
    addShortcuts();
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
