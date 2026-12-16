import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const require = createRequire(import.meta.url);

function loadPlaywrightBrowsers() {
  let corePkgPath;
  try {
    corePkgPath = require.resolve('playwright-core/package.json');
  } catch {
    const playwrightPkg = require.resolve('playwright/package.json');
    const pwRequire = createRequire(playwrightPkg);
    corePkgPath = pwRequire.resolve('playwright-core/package.json');
  }
  const browsersJsonPath = path.join(path.dirname(corePkgPath), 'browsers.json');
  const data = JSON.parse(fs.readFileSync(browsersJsonPath, 'utf8'));
  return data.browsers ?? [];
}

function isExecutable(filePath) {
  try {
    fs.accessSync(filePath, fs.constants.X_OK);
    return fs.statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function findNativeBrowser() {
  const override = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  if (override && isExecutable(override)) {
    return override;
  }

  const user = process.env.USER || '';
  const home = process.env.HOME || '';
  const names = ['chromium', 'chromium-browser', 'google-chrome-stable', 'brave'];

  const fixedDirs = [
    '/run/current-system/sw/bin',
    user ? `/etc/profiles/per-user/${user}/bin` : '',
    home ? `${home}/.nix-profile/bin` : '',
    '/nix/var/nix/profiles/default/bin',
  ].filter(Boolean);

  for (const dir of fixedDirs) {
    for (const name of names) {
      const candidate = path.join(dir, name);
      if (isExecutable(candidate)) {
        return candidate;
      }
    }
  }

  const pathDirs = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of pathDirs) {
    if (dir.startsWith('/usr/bin')) continue;
    for (const name of names) {
      const candidate = path.join(dir, name);
      if (isExecutable(candidate)) {
        return candidate;
      }
    }
  }

  return undefined;
}

function ensureSymlink(target, linkPath) {
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  try {
    const current = fs.readlinkSync(linkPath);
    if (current === target) return;
    fs.unlinkSync(linkPath);
  } catch {
    if (fs.existsSync(linkPath)) {
      fs.rmSync(linkPath, { force: true });
    }
  }
  fs.symlinkSync(target, linkPath);
}

function isNixOSHost() {
  if (fs.existsSync('/etc/NIXOS') || fs.existsSync('/run/current-system/sw/bin')) {
    return true;
  }
  try {
    return fs.readFileSync('/etc/os-release', 'utf8').includes('ID=nixos');
  } catch {
    return false;
  }
}

function preparePlaywrightEnv(env) {
  const isNixOS = isNixOSHost();
  const explicitExecutable = Boolean(env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH);

  if (env.PLAYWRIGHT_BROWSERS_PATH || (!isNixOS && !explicitExecutable)) {
    return env;
  }

  const browserPath = findNativeBrowser();
  if (!browserPath) {
    return env;
  }

  const browsers = loadPlaywrightBrowsers();
  const headlessRev = browsers.find((b) => b.name === 'chromium-headless-shell')?.revision;
  const chromiumRev = browsers.find((b) => b.name === 'chromium')?.revision;

  const browsersRoot = path.join(ROOT_DIR, '.astro', 'playwright-browsers');

  if (headlessRev) {
    ensureSymlink(
      browserPath,
      path.join(browsersRoot, `chromium_headless_shell-${headlessRev}`, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
    );
  }
  if (chromiumRev) {
    ensureSymlink(
      browserPath,
      path.join(browsersRoot, `chromium-${chromiumRev}`, 'chrome-linux64', 'chrome'),
    );
  }

  return {
    ...env,
    PLAYWRIGHT_BROWSERS_PATH: browsersRoot,
  };
}

const astroBin = path.join(ROOT_DIR, 'node_modules', '.bin', 'astro');
const astroArgs = process.argv.slice(2);
const env = preparePlaywrightEnv(process.env);

const child = spawn(astroBin, astroArgs, {
  stdio: 'inherit',
  env,
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
