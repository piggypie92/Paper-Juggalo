import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'assets_staged', 'runtime_assets');
const TARGET_DIR = path.join(ROOT, 'public', 'assets', 'carnival');

function copyRecursive(src, dst) {
  let count = 0;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === 'style_refs' || entry.name.startsWith('.')) continue;
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      count += copyRecursive(srcPath, dstPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
      count += 1;
    }
  }
  return count;
}

if (!fs.existsSync(SOURCE_DIR)) {
  console.error(`Source directory missing: ${SOURCE_DIR}`);
  process.exit(1);
}

const copied = copyRecursive(SOURCE_DIR, TARGET_DIR);
console.log(`Synced ${copied} staged runtime assets -> ${path.relative(ROOT, TARGET_DIR)}`);
