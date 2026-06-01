import { spawn } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const nodePath = process.execPath;
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const viteConfig = path.join(root, 'frontend', 'vite.config.js');
const serverPath = path.join(root, 'backend', 'server', 'index.js');

const children = [
  spawn(nodePath, [viteBin, '--config', viteConfig, '--configLoader', 'runner', '--host', '127.0.0.1', '--port', '5173'], {
    stdio: 'inherit',
    cwd: root,
    shell: false
  }),
  spawn(nodePath, [serverPath], {
    stdio: 'inherit',
    cwd: root,
    shell: false
  })
];

const shutdown = () => {
  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  }
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

for (const child of children) {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown();
    }
  });
}
