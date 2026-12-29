import {readFileSync,existsSync,writeFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const audit=JSON.parse(readFileSync(resolve(root,'research/url-migration-audit.json'),'utf8'));
const meta=JSON.parse(readFileSync(resolve(root,'src/seo-metadata.json'),'utf8'));
const manifest=JSON.parse(readFileSync(resolve(root,'dist/route-manifest.json'),'utf8'));
const sitemap=readFileSync(resolve(root,'dist/page-sitemap.xml'),'utf8');
const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const failures=[];
for(const row of audit.filter(row=>row.action==='preserve')){
 const file=resolve(root,'dist',row.path.slice(1),'index.html');
 if(!existsSync(file)){failures.push(`${row.path}: missing HTML`);continue}
 const html=readFileSync(file,'utf8');
 if(!/<main[\s>]/.test(html)||!/<h1[\s>]/.test(html))failures.push(`${row.path}: missing rendered content`);
 if(!html.includes(`<title>${escape(meta[row.path].title)}</title>`))failures.push(`${row.path}: original title changed`);
 if(!html.includes(`rel="canonical" href="${escape(meta[row.path].canonical)}"`))failures.push(`${row.path}: canonical changed`);
 if(!html.includes(`name="description" content="${escape(meta[row.path].description)}"`))failures.push(`${row.path}: description changed`);
 if(!sitemap.includes(`<loc>${row.url}</loc>`))failures.push(`${row.path}: absent from sitemap`);
 if(manifest.redirects[row.path])failures.push(`${row.path}: preserved URL unexpectedly redirected`);
}
for(const row of audit.filter(row=>row.action==='excluded')){
 if(sitemap.includes(`<loc>${row.url}</loc>`))failures.push(`${row.path}: excluded content in sitemap`);
 if(existsSync(resolve(root,'dist',row.path.slice(1),'index.html')))failures.push(`${row.path}: excluded page was generated`);
}
const report={preservedBusinessUrls:audit.filter(r=>r.action==='preserve').length,excludedLegacyUrls:audit.filter(r=>r.action==='excluded').length,staticPages:manifest.routes.length,redirects:manifest.redirects,failures};
writeFileSync(resolve(root,'research/url-verification.json'),JSON.stringify(report,null,2));
if(failures.length)throw Error('URL migration checks failed:\n'+failures.join('\n'));
console.log(`URL preservation passed: ${report.preservedBusinessUrls} existing business URLs; original titles, descriptions and canonicals retained; ${report.excludedLegacyUrls} unrelated/empty legacy URLs excluded.`);
