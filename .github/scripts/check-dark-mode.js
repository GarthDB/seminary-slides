// Guards against dark-mode regressions (light box + light text = unreadable).
// Run: npm run check-dark-mode   (also runs at the start of build-all)
//
// Fails when a lesson:
//   1. doesn't load the shared addon (addons: - ../addons/seminary), or
//   2. uses a light surface color the shared CSS doesn't cover, or
//   3. uses a hard-coded light background (inline style / arbitrary bg-[#...]),
//      which the shared CSS can't see.
const fs = require('fs');
const path = require('path');

const lessonsDir = path.join(__dirname, '../../lessons');
const cssPath = path.join(__dirname, '../../addons/seminary/styles/index.css');
const css = fs.readFileSync(cssPath, 'utf-8');

const ADDON_LINE = /^\s*-\s*\.\.\/addons\/seminary\s*$/m;
const SURFACE = /\b(?:bg|from|to|via)-([a-z]+)-(50|100)\b/g;
const HARDCODED = /style="[^"]*background(?:-color)?\s*:\s*(?:#(?:[ef][0-9a-f]{5}|[ef][0-9a-f]{2})\b|white|rgb\(2[0-9]{2})|\bbg-\[#/gi;

const problems = [];
const dirs = fs.readdirSync(lessonsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
for (const d of dirs) {
  const file = path.join(lessonsDir, d.name, 'slides.md');
  const tpl = path.join(lessonsDir, d.name, 'lesson-template.md');
  const target = fs.existsSync(file) ? file : fs.existsSync(tpl) ? tpl : null;
  if (!target) continue;
  const src = fs.readFileSync(target, 'utf-8');
  const frontmatter = src.split(/^---\s*$/m)[1] || '';
  if (!ADDON_LINE.test(frontmatter)) {
    problems.push(`${d.name}: frontmatter is missing "addons:\\n  - ../addons/seminary"`);
  }
  const missing = new Set();
  for (const [, color, shade] of src.matchAll(SURFACE)) {
    if (!css.includes(`.bg-${color}-${shade}`)) missing.add(`${color}-${shade}`);
  }
  if (missing.size) {
    problems.push(`${d.name}: light surface colors not covered in addons/seminary/styles/index.css: ${[...missing].join(', ')}`);
  }
  // Markdown on the line right after an opening HTML tag is NOT parsed (shows literal **).
  const lines = src.split('\n');
  const unparsed = lines.reduce((n, l, i) => n + (i > 0 && /^<(div|p|span|li)[^>]*>\s*$/.test(lines[i - 1]) && !/^</.test(l) && /\*\*|`|\[[^\]]+\]\(/.test(l) ? 1 : 0), 0);
  if (unparsed) {
    problems.push(`${d.name}: ${unparsed} line(s) of markdown directly after an opening HTML tag won't render; add a blank line after the tag`);
  }
  if (HARDCODED.test(src)) {
    problems.push(`${d.name}: hard-coded light background (inline style or bg-[#...]); use a bg-*-50 class instead`);
  }
}

if (problems.length) {
  console.error('❌ Dark-mode check failed:\n' + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}
console.log(`✅ Dark-mode check passed (${dirs.length} lesson dirs)`);
