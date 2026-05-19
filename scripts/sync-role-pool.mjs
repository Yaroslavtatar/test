/**
 * Копирует все *.png из `Exports` в `public/export/`:
 * — с оригинальным именем (для привязки к роли по названию);
 * — дубликаты `pool-0.png` … (резерв, если имя не совпало с ролью).
 * Запуск: npm run sync-roles
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const srcDir = path.join(root, 'Exports');
const dstDir = path.join(root, 'public', 'export');

if (!fs.existsSync(srcDir)) {
  console.warn('Папка Exports не найдена:', srcDir);
  process.exit(0);
}

fs.mkdirSync(dstDir, { recursive: true });
const files = fs
  .readdirSync(srcDir)
  .filter((f) => /\.png$/i.test(f))
  .sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }));

let i = 0;
for (const name of files) {
  const from = path.join(srcDir, name);
  const named = path.join(dstDir, name);
  fs.copyFileSync(from, named);
  const to = path.join(dstDir, `pool-${i}.png`);
  fs.copyFileSync(from, to);
  i += 1;
}
console.log(`Скопировано ${i} PNG → public/export/<имя файла>.png и pool-*.png`);
