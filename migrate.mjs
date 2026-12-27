import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(root, p), s, "utf8");

function replaceOnce(source, before, after, label) {
  if (!source.includes(before)) throw new Error(`Nie znaleziono fragmentu: ${label}`);
  return source.replace(before, after);
}

let index = read("frontend/index.tsx");
index = replaceOnce(
  index,
  'import { Millennium, definePlugin } from "@steambrew/client";',
  'import { Millennium, definePlugin } from "millennium";',
  "import w frontend/index.tsx"
);
index = index.replace(
  /await Millennium\.callServerMethod\(\s*"restart_developer_mode",\s*\{\},?\s*\)/g,
  "await restart_developer_mode()"
);
index = index.replace(
  /await Millennium\.callServerMethod\(\s*"restart_normal",\s*\{\},?\s*\)/g,
  "await restart_normal()"
);
index = index.replace(
  /await Millennium\.callServerMethod\(\s*"restart_current_session",\s*\{\},?\s*\)/g,
  "await restart_current_session()"
);
if (index.includes("Millennium.callServerMethod")) {
  throw new Error("Nie wszystkie wywołania backendu zostały zamienione w frontend/index.tsx");
}
write("frontend/index.tsx", index);

let settings = read("frontend/settings.tsx");
settings = replaceOnce(
  settings,
  'import { ConfirmModal, Field, Millennium, Toggle, showModal } from "@steambrew/client";',
  'import { ConfirmModal, Field, Toggle, showModal } from "millennium";',
  "import w frontend/settings.tsx"
);
settings = settings.replace(
  /await Millennium\.callServerMethod\(\s*"restart_developer_mode",\s*\{\},?\s*\)/g,
  "await restart_developer_mode()"
);
settings = settings.replace(
  /await Millennium\.callServerMethod\(\s*"restart_normal",\s*\{\},?\s*\)/g,
  "await restart_normal()"
);
if (settings.includes("Millennium.callServerMethod")) {
  throw new Error("Nie wszystkie wywołania backendu zostały zamienione w frontend/settings.tsx");
}
write("frontend/settings.tsx", settings);

let rpc = read("backend/rpc_functions.lua");
for (const fn of ["restart_normal", "restart_developer_mode", "restart_current_session"]) {
  const declaration = `function ${fn}(`;
  if (!rpc.includes(declaration)) throw new Error(`Nie znaleziono backendowej funkcji ${fn}`);
  if (!rpc.includes(`---@ffi\n${declaration}`)) {
    rpc = rpc.replace(declaration, `---@ffi\n${declaration}`);
  }
}
for (const filename of ["restart-normal.ps1", "restart-dev.ps1"]) {
  const oldPath = new RegExp(
    `local helper =\\s*steam_path[\\s\\S]*?${filename.replaceAll(".", "\\.")}"`,
    "m"
  );
  if (!oldPath.test(rpc)) {
    throw new Error(`Nie znaleziono starej ścieżki Windows dla ${filename}`);
  }
  const replacement =
    `local backend_path = utils.get_backend_path()\n` +
    `    if not backend_path or backend_path == "" then\n` +
    `        return false\n` +
    `    end\n\n` +
    `    local helper = fs.join(backend_path, "${filename}")`;
  rpc = rpc.replace(oldPath, replacement);
}
write("backend/rpc_functions.lua", rpc);

const packageJson = {
  name: "easy-restart-reload-for-steam",
  version: "1.7.0",
  private: true,
  description: "Adds restart and reload actions to the Steam root menu.",
  scripts: {
    dev: "starlight watch",
    build: "starlight pack --release -o .millennium"
  },
  devDependencies: {
    "@steambrew/starlight": "1.1.7",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    typescript: "^7.1.2"
  }
};
write("package.json", JSON.stringify(packageJson, null, 2) + "\n");

write("millennium.toml", `[plugin]
id = "easy-restart-reload-for-steam"
name = "Easy Restart / Reload for Steam"
version = "1.7.0"
author = "SaiyajinK"
description = "Adds configurable Restart, Reload UI, and Developer Mode restart actions to the Steam root menu."

[backend]
entry = "backend/main.lua"
sources = ["backend/**/*.lua"]

[frontend]
entry = "frontend/index.tsx"

[assets]
resources = ["backend/**/*.ps1", "backend/**/*.sh"]

[compiler]
output_path = "auto"

[dev]
auto_restart = true
reload_steamui_when = "both"
`);

write("tsconfig.json", `{
  "$schema": "https://json.schemastore.org/tsconfig.json",
  "include": ["frontend", ".millennium/types"],
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "noEmit": true,
    "paths": {
      "millennium": ["./.millennium/lsp/ts"]
    },
    "typeRoots": ["./.millennium/types", "./node_modules/@types"]
  }
}
`);

write("frontend/ffi.d.ts", `export {};

declare global {
  function restart_normal(): Promise<boolean>;
  function restart_developer_mode(): Promise<boolean>;
  function restart_current_session(): Promise<boolean>;
}
`);

console.log("Migracja Starlight zastosowana. Teraz uruchom: pnpm install");
