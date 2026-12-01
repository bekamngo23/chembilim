import * as esbuild from 'esbuild';
const ext = { name: 'g', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'g' })); b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.THREE', loader: 'js' })); } };
for (const [e, o, pl] of [['ocl', 'ocl.js', []], ['pp', 'pp.js', [ext]], ['rapier', 'rapier.js', []]])
  await esbuild.build({ entryPoints: ['tools/' + e + '-entry.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: 'out/' + o, plugins: pl, legalComments: 'eof', logLevel: 'warning' });
