import { ConfirmModal, Field, Toggle, showModal } from "@steambrew/client";
import { useEffect, useRef, useState } from "react";
import { getLanguageKey, TEXT } from "./i18n";

export interface ActionSettings {
  showReload: boolean;
  showRestart: boolean;
}

export const DEFAULT_SETTINGS: ActionSettings = {
  showReload: true,
  showRestart: true,
};

interface SettingsModalState {
  phase: "idle" | "scheduled" | "open";
}

interface ModalHostWindow extends Window {
  __easyRestartReloadSettingsModalStateV15?: SettingsModalState;
}

const SETTINGS_KEY =
  "easy-restart-reload-for-steam.settings.v1.5";

const MODAL_STYLE_ID =
  "easy-restart-reload-confirm-modal-style";

export function readSettings(): ActionSettings {
  try {
    const stored =
      window.localStorage.getItem(SETTINGS_KEY);

    if (!stored) {
      return { ...DEFAULT_SETTINGS };
    }

    const parsed =
      JSON.parse(stored) as Partial<ActionSettings>;

    return {
      showReload:
        typeof parsed.showReload === "boolean"
          ? parsed.showReload
          : DEFAULT_SETTINGS.showReload,

      showRestart:
        typeof parsed.showRestart === "boolean"
          ? parsed.showRestart
          : DEFAULT_SETTINGS.showRestart,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings: ActionSettings): void {
  try {
    window.localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(settings),
    );
  } catch {
    // Keep the plugin usable even if persistent storage is unavailable.
  }
}

function getModalHost(): ModalHostWindow {
  try {
    return (window.top || window) as ModalHostWindow;
  } catch {
    return window as ModalHostWindow;
  }
}

function getModalState(
  host: ModalHostWindow,
): SettingsModalState {
  if (host.__easyRestartReloadSettingsModalStateV15) {
    return host.__easyRestartReloadSettingsModalStateV15;
  }

  const state: SettingsModalState = {
    phase: "idle",
  };

  host.__easyRestartReloadSettingsModalStateV15 =
    state;

  return state;
}

function ensureModalStyles(
  host: ModalHostWindow,
): void {
  const hostDocument = host.document;

  if (hostDocument.getElementById(MODAL_STYLE_ID)) {
    return;
  }

  const style = hostDocument.createElement("style");

  style.id = MODAL_STYLE_ID;
  style.textContent = `
    .easy-restart-reload-modal-position
      > .ModalPosition_Content {
      height: auto !important;
      min-height: 0 !important;
      max-height: calc(100vh - 64px) !important;
    }

    .easy-restart-reload-modal-position
      .DialogContentTransition {
      flex: 0 0 auto !important;
      height: auto !important;
      min-height: 0 !important;
      max-height: calc(100vh - 64px) !important;
    }

    .easy-restart-reload-modal-position
      .DialogContentTransition
      > .easy-restart-reload-modal-content {
      position: relative !important;
      inset: auto !important;
    }

    .easy-restart-reload-modal-content {
      flex: none !important;
      height: auto !important;
      min-height: 0 !important;
      max-height: calc(100vh - 64px) !important;
    }

    .easy-restart-reload-modal-content
      > .DialogContent_InnerWidth {
      flex: none !important;
      height: auto !important;
      min-height: 0 !important;
      overflow: visible !important;
    }

    .easy-restart-reload-modal-content
      > .DialogContent_InnerWidth
      > form {
      flex: none !important;
      height: auto !important;
      min-height: 0 !important;
    }

    .easy-restart-reload-modal-content
      .DialogBody {
      flex: none !important;
      height: auto !important;
      min-height: 0 !important;
      overflow: visible !important;
    }

    .easy-restart-reload-modal-content
      .DialogFooter {
      margin-top: 16px !important;
      padding-top: 0 !important;
    }
  `;

  hostDocument.head.appendChild(style);
}

function queueReloadConfirmation(): void {
  const host = getModalHost();
  const state = getModalState(host);

  if (state.phase !== "idle") {
    return;
  }

  state.phase = "scheduled";
  host.setTimeout(() => {
    void getLanguageKey(host.document).then((language) => {
      if (state.phase !== "scheduled") {
        return;
      }

      state.phase = "open";
      const labels = TEXT[language] || TEXT.english;
      const close = () => {
        state.phase = "idle";
      };

      ensureModalStyles(host);
      showModal(
        <ConfirmModal
          className="easy-restart-reload-modal-content"
          modalClassName="easy-restart-reload-modal-position"
          strTitle={labels.reloadRequiredTitle}
          strDescription={labels.reloadRequiredDescription}
          strOKButtonText={labels.reloadNow}
          strCancelButtonText={labels.cancel}
          onOK={() => {
            close();
            host.location.reload();
          }}
          onCancel={close}
        />,
        host,
        { strTitle: labels.reloadRequiredTitle, fnOnClose: close },
      );
    });
  }, 50);
}

export function SettingsPanel() {
  const [settings, setSettings] = useState(readSettings);
  const [language, setLanguage] = useState("english");
  const latestSettingsRef = useRef(settings);
  const changedRef = useRef(false);
  const labels = TEXT[language] || TEXT.english;

  useEffect(() => {
    let mounted = true;
    void getLanguageKey(document).then((languageKey) => {
      if (mounted) {
        setLanguage(languageKey);
      }
    });

    return () => {
      mounted = false;
      if (changedRef.current) {
        queueReloadConfirmation();
      }
    };
  }, []);

  const update = (key: keyof ActionSettings, value: boolean) => {
    if (latestSettingsRef.current[key] === value) {
      return;
    }

    const next = { ...latestSettingsRef.current, [key]: value };
    latestSettingsRef.current = next;
    changedRef.current = true;
    setSettings(next);
    saveSettings(next);
  };

  return (
    <div>
      <Field
        label={labels.reload}
        description={labels.reloadDescription}
      >
        <Toggle
          value={settings.showReload}
          onChange={(checked) =>
            update("showReload", checked)
          }
        />
      </Field>

      <Field
        label={labels.restart}
        description={labels.restartDescription}
      >
        <Toggle
          value={settings.showRestart}
          onChange={(checked) =>
            update("showRestart", checked)
          }
        />
      </Field>
    </div>
  );
}
