import fs from 'node:fs';
import { execSync } from 'node:child_process';

/**
 * Portable Chrome/Chromium executable resolver for local QA and screenshot scripts.
 *
 * Resolution order:
 * 1. Explicit CHROME_PATH environment variable.
 * 2. Common platform-specific Chrome, Chromium, or Edge installation paths.
 * 3. PATH lookup (`where` on Windows, `which` on POSIX).
 *
 * Throws a clear error explaining how to set CHROME_PATH if none is found.
 */
export function findChrome() {
  const envPath = process.env.CHROME_PATH;
  if (envPath) {
    if (fs.existsSync(envPath)) return envPath;
    throw new Error(
      `CHROME_PATH is set to "${envPath}", but that file does not exist. ` +
      'Please verify CHROME_PATH points to a valid Chrome or Chromium executable.'
    );
  }

  const candidates = [];
  if (process.platform === 'win32') {
    const programFiles = process.env.ProgramFiles;
    const programFilesX86 = process.env['ProgramFiles(x86)'];
    const localAppData = process.env.LOCALAPPDATA;
    if (programFiles) {
      candidates.push(
        `${programFiles}\\Google\\Chrome\\Application\\chrome.exe`,
        `${programFiles}\\Microsoft\\Edge\\Application\\msedge.exe`
      );
    }
    if (programFilesX86) {
      candidates.push(
        `${programFilesX86}\\Google\\Chrome\\Application\\chrome.exe`,
        `${programFilesX86}\\Microsoft\\Edge\\Application\\msedge.exe`
      );
    }
    if (localAppData) {
      candidates.push(
        `${localAppData}\\Google\\Chrome\\Application\\chrome.exe`,
        `${localAppData}\\Chromium\\Application\\chrome.exe`
      );
    }
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser'
    );
  }

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate;
  }

  const lookupCmd = process.platform === 'win32'
    ? ['where chrome', 'where msedge']
    : ['which google-chrome', 'which chromium', 'which chromium-browser'];

  for (const cmd of lookupCmd) {
    try {
      const out = execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] })
        .toString()
        .trim()
        .split(/\r?\n/)[0];
      if (out && fs.existsSync(out)) return out;
    } catch {
      // Ignore lookup failures and try the next candidate
    }
  }

  throw new Error(
    'No Chrome or Chromium executable was found on this machine. ' +
    'Please install Google Chrome / Chromium or set the CHROME_PATH environment variable ' +
    'to the full path of your browser executable.'
  );
}
