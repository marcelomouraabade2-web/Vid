// re-renderiza quadros avulsos em PNG (1 aba, sem concorrência): node scripts/fix-frames.mjs <pasta> <f,f,...>
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
const [dir, frames] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const browserExecutable = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";
const chromiumOptions = { gl: "swangle" };
const serveUrl = process.env.SERVE || await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable, chromiumOptions });
const composition = await selectComposition({ serveUrl, id: "JoaoShort", puppeteerInstance, chromiumOptions });
for (const f of frames.split(",").filter(Boolean).map(Number)) {
  const out = path.join(dir, `f${String(f).padStart(4, "0")}.png`);
  if (fs.existsSync(out)) continue;
  const t0 = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: out, imageFormat: "png", puppeteerInstance, chromiumOptions, timeoutInMilliseconds: 180000 });
  console.log("ok", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
await puppeteerInstance.close({ silent: true });
console.log("FIM");
