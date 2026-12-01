import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: ['tools/three-entry.js'], bundle: true, minify: true, format: 'iife', target: 'es2019', outfile: 'out/three.js', legalComments: 'eof' });
const ext = { name: 'g', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'g' })); b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.THREE', loader: 'js' })); } };
await esbuild.build({ entryPoints: ['tools/gltfexp-entry.js'], bundle: true, minify: true, format: 'iife', target: 'es2019', outfile: 'out/GLTFExporter.js', plugins: [ext], legalComments: 'eof' });
