import { spawn, spawnSync } from "node:child_process";

const port = process.env.PORT || "3005";
const baseUrl = `http://127.0.0.1:${port}`;
const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";
const npxCmd = isWin ? "npx.cmd" : "npx";

function runSync(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: "inherit", shell: isWin });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {
      // server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Servidor não respondeu em ${url} dentro de ${timeoutMs}ms`);
}

function stopServer(child) {
  if (!child || child.exitCode !== null) return;
  if (isWin) {
    spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    });
  } else {
    child.kill("SIGTERM");
  }
}

runSync(npmCmd, ["run", "build"]);

const server = spawn(npxCmd, ["next", "start", "-p", port, "-H", "127.0.0.1"], {
  stdio: "inherit",
  shell: isWin,
});

let exitCode = 0;

try {
  await waitForServer(baseUrl);
  const result = spawnSync(npxCmd, ["vitest", "run"], {
    stdio: "inherit",
    shell: isWin,
    env: { ...process.env, VITE_BASE_URL: baseUrl },
  });
  exitCode = result.status ?? 1;
} finally {
  stopServer(server);
}

process.exit(exitCode);
