import { Millennium, definePlugin } from "@steambrew/client";
import {
  SettingsPanel,
  readAppliedDeveloperRestartSetting,
  readSettings,
} from "./settings";
import { translate } from "./i18n";

const ROOT_MENU_TITLE = "Steam Root Menu";
const MENU_ITEM_SELECTOR =
  "div#popup_target div[role='menuitem']";
const ITEM_MARKER =
  "data-restart-steam-root-item";

interface SteamWindowInfo {
  m_strTitle?: string;
  m_popup?: {
    document?: Document;
  };
}

interface SteamClientWindow extends Window {
  SteamClient?: {
    User?: {
      StartRestart?: (force: boolean) => void;
    };
  };
}

const steamWindow = window as SteamClientWindow;

function createMenuItem(
  template: Element,
  label: string,
  marker: string,
  onClick: () => void,
): Element {
  const item =
    template.cloneNode(true) as Element;

  item.setAttribute(ITEM_MARKER, marker);
  item.textContent = label;
  item.addEventListener("click", onClick);

  return item;
}

async function waitForMenuItems(
  documentRef: Document,
): Promise<NodeListOf<Element> | Element[]> {
  for (
    let attempt = 0;
    attempt < 20;
    attempt += 1
  ) {
    const items =
      documentRef.querySelectorAll(
        MENU_ITEM_SELECTOR,
      );

    if (items.length > 0) {
      return items;
    }

    await new Promise<void>((resolve) =>
      setTimeout(resolve, 50),
    );
  }

  return [];
}

async function restartSteam(): Promise<void> {
  const settings = readSettings();

  const developerRestartEnabled =
    readAppliedDeveloperRestartSetting();

  try {
    if (developerRestartEnabled) {
      if (settings.alwaysDeveloperRestart) {
        await Millennium.callServerMethod(
          "restart_developer_mode",
          {},
        );
      } else {
        await Millennium.callServerMethod(
          "restart_normal",
          {},
        );
      }
    } else {
      if (
        navigator.platform
          .toLowerCase()
          .startsWith("win") &&
        steamWindow.SteamClient?.User
          ?.StartRestart
      ) {
        steamWindow.SteamClient.User.StartRestart(
          true,
        );
        return;
      }

      await Millennium.callServerMethod(
        "restart_current_session",
        {},
      );
    }
  } catch (error: unknown) {
    console.error(
      "Unable to restart Steam:",
      error,
    );
  }
}

async function restartDeveloperMode(): Promise<void> {
  try {
    await Millennium.callServerMethod(
      "restart_developer_mode",
      {},
    );
  } catch (error: unknown) {
    console.error(
      "Unable to restart Steam in developer mode:",
      error,
    );
  }
}

async function injectRootMenuItems(
  windowInfo: SteamWindowInfo,
  trackedDocuments: Set<Document>,
): Promise<void> {
  // Keep the v1.3 menu lookup behavior unchanged.
  const documentRef =
    windowInfo.m_popup?.document || document;

  trackedDocuments.add(documentRef);

  if (
    documentRef.querySelector(
      `[${ITEM_MARKER}]`,
    )
  ) {
    return;
  }

  const menuItems =
    await waitForMenuItems(documentRef);

  if (menuItems.length === 0) {
    return;
  }

  const quitItem =
    menuItems[menuItems.length - 1];

  const parent = quitItem.parentNode;

  if (!parent) {
    return;
  }

  const settings = readSettings();

  const developerRestartEnabled =
    readAppliedDeveloperRestartSetting();

  const injectedItems: Element[] = [];

  // Preserve v1.3 ordering and behavior for the existing actions.
  if (settings.showRestart) {
    injectedItems.push(
      createMenuItem(
        quitItem,
        await translate(
          "restart",
          documentRef,
        ),
        "restart",
        () => void restartSteam(),
      ),
    );
  }

  if (settings.showReload) {
    injectedItems.push(
      createMenuItem(
        quitItem,
        await translate(
          "reload",
          documentRef,
        ),
        "reload",
        () => window.location.reload(),
      ),
    );
  }

  if (developerRestartEnabled) {
    injectedItems.push(
      createMenuItem(
        quitItem,
        await translate(
          "developerRestart",
          documentRef,
        ),
        "developer-restart",
        () =>
          void restartDeveloperMode(),
      ),
    );
  }

  injectedItems.forEach((item) => {
    parent.insertBefore(item, quitItem);
  });

  if (injectedItems.length > 0) {
    const separator =
      documentRef.createElement("div");

    separator.setAttribute(
      ITEM_MARKER,
      "separator",
    );

    separator.style.height = ".5px";
    separator.style.background =
      "#67707b";

    separator.style.pointerEvents =
      "none";

    parent.insertBefore(
      separator,
      quitItem,
    );
  }
}

export default definePlugin(() => {
  let active = true;

  const trackedDocuments =
    new Set<Document>();

  // Intentionally preserve the v1.3 hook instead of carrying experimental
  // popup/menu fixes into v1.4.
  Millennium.AddWindowCreateHook?.(
    (windowInfo: SteamWindowInfo) => {
      if (
        !active ||
        windowInfo.m_strTitle !==
          ROOT_MENU_TITLE
      ) {
        return;
      }

      void injectRootMenuItems(
        windowInfo,
        trackedDocuments,
      ).catch((error: unknown) => {
        console.error(
          "Unable to inject the Steam root menu items:",
          error,
        );
      });
    },
  );

  return {
    title:
      "Easy Restart / Reload for Steam",
    icon: (
    <svg width="16" height="16" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
        <path d="M21 3v5h-5"/>
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
        <path d="M8 16H3v5"/>
    </svg>
	),
    content: <SettingsPanel />,
    onDismount: () => {
      active = false;

      trackedDocuments.forEach(
        (documentRef) => {
          documentRef
            .querySelectorAll(
              `[${ITEM_MARKER}]`,
            )
            .forEach((item) =>
              item.remove(),
            );
        },
      );

      trackedDocuments.clear();
    },
  };
});
