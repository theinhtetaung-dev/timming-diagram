import { readFile, writeFile } from 'node:fs/promises';

const templateUrl = new URL('../index.html', import.meta.url);
const template = (await readFile(templateUrl, 'utf8')).replaceAll(' aria-current="page"', '');
const pages = [
  ['visualizer', 'Visualizer'],
  ['instructions', 'Instruction Explorer'],
  ['references', 'References'],
  ['settings', 'Settings & Shortcuts']
];

for (const [page, title] of pages) {
  let html = template
    .replace('<body class="page-dashboard">', `<body class="page-${page}">`)
    .replace('<title>8085 Timing Lab</title>', `<title>${title} · 8085 Timing Lab</title>`);
  html = html.replace(`class="nav-${page}"`, `class="nav-${page}" aria-current="page"`);
  await writeFile(new URL(`../${page}.html`, import.meta.url), html);
}

const dashboard = template.replace('class="nav-dashboard"', 'class="nav-dashboard" aria-current="page"');
await writeFile(templateUrl, dashboard);
