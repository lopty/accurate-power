import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const require=createRequire(import.meta.url);
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const vite=resolve(dirname(require.resolve('vite/package.json')),'bin/vite.js');
for(const args of [['build'],['build','--ssr','src/entry-server.jsx','--outDir','.prerender']]){
 const result=spawnSync(process.execPath,[vite,...args],{cwd:root,stdio:'inherit'});
 if(result.status!==0)process.exit(result.status||1);
}
await import('./prerender.mjs');
await import('./check-migration.mjs');
