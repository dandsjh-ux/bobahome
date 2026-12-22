// node tools/build.mjs [--watch] [--dev]   → build/game.js and build/style.css. No server needed to play the result.
import esbuild from 'esbuild'; import { fileURLToPath } from 'node:url'; import path from 'node:path';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), dev = process.argv.includes('--dev'), watch = process.argv.includes('--watch');
const common = { bundle: true, minify: !dev, legalComments: 'eof', logLevel: 'info', absWorkingDir: root };
const js = { ...common, entryPoints: ['src/main.js'], outfile: 'build/game.js', format: 'iife', target: ['es2022', 'safari16'], loader: { '.css': 'text' }, charset: 'utf8' };
const css = { ...common, entryPoints: ['src/ui/style.css'], outfile: 'build/style.css', external: ['../fonts/*'] };
if (watch) { for (const o of [js, css]) (await esbuild.context(o)).watch(); } else await Promise.all([esbuild.build(js), esbuild.build(css)]);
