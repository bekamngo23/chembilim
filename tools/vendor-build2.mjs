import * as esbuild from 'esbuild';
const ext = { name: 'g', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'g' })); b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.THREE', loader: 'js' })); } };
for (const [e, o] of [['pp', 'pp.js'], ['fx', 'fx.js']])
  await esbuild.build({ entryPoints: ['tools/' + e + '-entry.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: 'out/' + o, plugins: [ext], legalComments: 'eof', logLevel: 'warning' });
