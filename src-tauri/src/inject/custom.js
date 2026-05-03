window.addEventListener('DOMContentLoaded', (_event) => {
        const css = ":root {\n  --pake-accent: #f4b35e;\n  --pake-accent-strong: #ffcf7d;\n  --pake-bg: #120b07;\n  --pake-panel: rgba(35, 19, 12, 0.9);\n  --pake-text: #fff3df;\n}\n\nhtml,\nbody#body.body_def,\nhtml .body_def {\n  background:\n    radial-gradient(circle at top, rgba(244, 179, 94, 0.22), transparent 38rem),\n    linear-gradient(135deg, #100905 0%, #2b160b 48%, #070402 100%) !important;\n  color: var(--pake-text) !important;\n}\n\nbody::before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  z-index: 2147482000;\n  box-shadow: inset 0 0 110px rgba(0, 0, 0, 0.72);\n}\n\n#divDeviceLoad.device_load {\n  background:\n    radial-gradient(\n      circle at 50% 18%,\n      rgba(255, 218, 145, 0.2),\n      transparent 22rem\n    ),\n    rgba(18, 11, 7, 0.82) !important;\n  backdrop-filter: blur(4px);\n}\n\n#divAll_comp,\n#divAll_mob,\n#modalMaster_content,\n.modal-content,\n.panel,\n.card,\n.table,\n.container,\n.container-fluid {\n  border-radius: 18px !important;\n}\n\na,\n.pointer,\nbutton,\n.btn,\ninput[type=\"button\"],\ninput[type=\"submit\"] {\n  transition:\n    transform 160ms ease,\n    filter 160ms ease,\n    box-shadow 160ms ease !important;\n}\n\na:hover,\n.pointer:hover,\nbutton:hover,\n.btn:hover,\ninput[type=\"button\"]:hover,\ninput[type=\"submit\"]:hover {\n  filter: brightness(1.13) saturate(1.08) !important;\n  transform: translateY(-1px);\n}\n\n.btn,\n.btn-primary,\n.btn-success,\n.btn-warning,\ninput[type=\"button\"],\ninput[type=\"submit\"] {\n  border: 1px solid rgba(255, 211, 128, 0.55) !important;\n  border-radius: 12px !important;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.24) !important;\n}\n\ninput,\nselect,\ntextarea,\n.form-control {\n  border-radius: 12px !important;\n}\n\nimg[src*=\"maintitle\"],\nimg[src*=\"50_maintitle\"] {\n  filter: drop-shadow(0 16px 26px rgba(0, 0, 0, 0.48));\n}\n\n::-webkit-scrollbar {\n  width: 10px;\n  height: 10px;\n}\n\n::-webkit-scrollbar-track {\n  background: rgba(18, 11, 7, 0.65);\n}\n\n::-webkit-scrollbar-thumb {\n  background: linear-gradient(180deg, var(--pake-accent-strong), #9c6429);\n  border: 2px solid rgba(18, 11, 7, 0.8);\n  border-radius: 999px;\n}\n\n.pake-custom-toolbar {\n  position: fixed;\n  top: 16px;\n  right: 16px;\n  z-index: 2147483000;\n  display: flex;\n  gap: 8px;\n  padding: 8px;\n  border: 1px solid rgba(255, 218, 145, 0.34);\n  border-radius: 999px;\n  background: rgba(19, 10, 5, 0.74);\n  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.34);\n  backdrop-filter: blur(10px);\n}\n\n.pake-custom-toolbar button {\n  min-width: 38px;\n  height: 34px;\n  border: 0;\n  border-radius: 999px;\n  background: linear-gradient(180deg, #ffd789, #b97730);\n  color: #211006;\n  cursor: pointer;\n  font-weight: 800;\n  line-height: 1;\n}\n\nbody.pake-compact .pake-custom-toolbar {\n  opacity: 0.42;\n}\n\nbody.pake-compact .pake-custom-toolbar:hover {\n  opacity: 1;\n}\n\nbody.pake-compact #divAll_comp,\nbody.pake-compact #divAll_mob {\n  transform: scale(0.94);\n  transform-origin: top center;\n}\n\nbody.pake-hidden-toolbar .pake-custom-toolbar {\n  display: none;\n}\n";
        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
      });
window.addEventListener('DOMContentLoaded', (_event) => { (() => {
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
 });