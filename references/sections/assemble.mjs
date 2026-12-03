#!/usr/bin/env node
// Turns a page into one self-contained HTML file: every local <link rel="stylesheet"> becomes a <style> block and every
// local <script src> an inline <script>, so the page works opened on its own and nobody has to paste the CSS by hand.
// Remote files (https://, //) stay links. Plain Node 18 or later, no dependencies.
//   node assemble.mjs page.html index.html
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, posix, relative, resolve, sep } from "node:path";

const [from, to] = process.argv.slice(2);
if (!from || !to) {
  console.error("usage: node assemble.mjs <page.html> <out.html>\n  inlines every local stylesheet and script of page.html into out.html");
  process.exit(2);
}
const page = resolve(from);
const pageDir = dirname(page);
const outDir = dirname(resolve(to));
const html = readFileSync(page, "utf8");

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))?.slice(1).find((v) => v !== undefined);
const has = (tag, name) => new RegExp(`\\s${name}(?=[\\s=>/])`, "i").test(tag);
const isLocal = (url) => !!url && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url);
const fileOf = (url) => {
  const p = resolve(pageDir, decodeURIComponent(url.split(/[?#]/)[0]));
  if (!existsSync(p)) throw new Error(`${url}: no such file next to ${from} (looked for ${p})`);
  return p;
};
const toPosix = (p) => p.split(sep).join(posix.sep);

let count = 0, bytes = 0;
const read = (file) => { const s = readFileSync(file, "utf8"); count++; bytes += s.length; return s; };

// url(...) in an inlined stylesheet is relative to that stylesheet: make it relative to the output file instead.
const rebase = (css, cssFile) => css.replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/g, (m, q, url) => {
  if (!isLocal(url)) return m;
  const target = resolve(dirname(cssFile), url);
  return `url(${q}${toPosix(relative(outDir, target)) || "."}${q})`;
});

let out = html.replace(/<link\b[^>]*>/gi, (tag) => {
  const rel = (attr(tag, "rel") ?? "").toLowerCase().split(/\s+/);
  const href = attr(tag, "href");
  if (!rel.includes("stylesheet") || !isLocal(href)) return tag;
  const file = fileOf(href);
  const media = attr(tag, "media");
  const css = rebase(read(file), file).replace(/<\/style/gi, "<\\/style");
  return `<style data-from="${href}"${media && media !== "all" ? ` media="${media}"` : ""}>\n${css.trim()}\n</style>`;
});

out = out.replace(/<script\b([^>]*)>\s*<\/script>/gi, (tag, attrs) => {
  const src = attr(` ${attrs}`, "src");
  if (!isLocal(src)) return tag;
  const js = read(fileOf(src)).replace(/<\/script/gi, "<\\/script").trim();
  const type = attr(` ${attrs}`, "type");
  if (type === "module") return `<script type="module" data-from="${src}">\n${js}\n</script>`;
  // an inline script ignores defer: keep its timing by running it once the document is parsed
  const body = has(` ${attrs}`, "defer") || has(` ${attrs}`, "async")
    ? `(function () { var run = function () {\n${js}\n}; if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run(); })();`
    : js;
  return `<script data-from="${src}">\n${body}\n</script>`;
});

writeFileSync(resolve(to), out);
console.log(`assembled ${to}: ${count} local file${count === 1 ? "" : "s"} inlined (${(bytes / 1024).toFixed(1)} KB), ${(out.length / 1024).toFixed(1)} KB in all`);
