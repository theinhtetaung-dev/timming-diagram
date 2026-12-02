import { readFileSync } from "node:fs";
import path from "node:path";
import ClientBootstrap from "./ClientBootstrap";

const routes = {
  dashboard: { path: "/", file: "index.html" },
  visualizer: { path: "/visualizer", file: "visualizer.html" },
  instructions: { path: "/instructions", file: "instructions.html" },
  references: { path: "/references", file: "references.html" },
  settings: { path: "/settings", file: "settings.html" },
};

function getMarkup(page) {
  const source = readFileSync(path.join(process.cwd(), "index.html"), "utf8");
  const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
  let markup = body.replace(/<script[\s\S]*?<\/script>/gi, "");

  for (const [name, route] of Object.entries(routes)) {
    markup = markup.replaceAll(`href="${route.file}"`, `href="${route.path}"`);
    markup = markup.replace(
      `class="nav-${name}" aria-current="page"`,
      `class="nav-${name}"`,
    );
  }

  markup = markup.replace(
    `class="nav-${page}"`,
    `class="nav-${page}" aria-current="page"`,
  );

  return markup;
}

export default function AppShell({ page }) {
  return (
    <>
      <ClientBootstrap page={page} />
      <div dangerouslySetInnerHTML={{ __html: getMarkup(page) }} />
    </>
  );
}
