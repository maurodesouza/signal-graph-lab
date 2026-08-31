// Prepares the SPA build output for GitHub Pages.
//
// TanStack Start SPA mode emits `_shell.html` as the app shell. GitHub Pages
// requires `index.html` as the default entry point and `404.html` as the
// fallback for direct access / refresh on client-side routes (since GH Pages
// has no server-side rewrite support).
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const clientDir = join(process.cwd(), 'dist', 'client');
const shellPath = join(clientDir, '_shell.html');

if (!existsSync(shellPath)) {
  console.error('[prepare-pages]: _shell.html not found in dist/client/. Did the build run?');
  process.exit(1);
}

copyFileSync(shellPath, join(clientDir, 'index.html'));
copyFileSync(shellPath, join(clientDir, '404.html'));

console.log('[prepare-pages]: Copied _shell.html -> index.html and 404.html');
