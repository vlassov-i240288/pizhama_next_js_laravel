// Render an HTML post to PNG, or an animated HTML reel to MP4 (frame-by-frame, deterministic).
// node render.mjs post  post-price.html  out/post-price.png
// node render.mjs wide  cover-gbp.html  out/cover-gbp.png   (1600x900)
// node render.mjs video reel-price.html  out/reel-price.mp4  [seconds=15.5] [fps=30]
// node render.mjs frame reel-price.html  out/frame.png  <second>
import puppeteer from 'puppeteer-core';
import ffmpegPath from 'ffmpeg-static';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [mode, html, out, a1, a2] = process.argv.slice(2);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
const isPost = mode === 'post';
await page.setViewport({ width: mode === 'wide' ? 1600 : 1080, height: isPost ? 1350 : (mode === 'wide' ? 900 : 1920), deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.resolve(html)).href, { waitUntil: 'networkidle0' });
await page.evaluate(async () => { await document.fonts.ready; });

const seek = (t) => page.evaluate((ms) => {
  for (const a of document.getAnimations()) { a.pause(); a.currentTime = ms; }
}, t * 1000);

if (isPost || mode === 'wide') {
  await page.screenshot({ path: out });
} else if (mode === 'frame') {
  await seek(Number(a1)); await page.screenshot({ path: out });
} else {
  const secs = Number(a1 || 15.5), fps = Number(a2 || 30), n = Math.round(secs * fps);
  const ff = spawn(ffmpegPath, ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '18', '-movflags', '+faststart', out], { stdio: ['pipe', 'ignore', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await seek(i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
}
await browser.close();
console.log('saved', out);
