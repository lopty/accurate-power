import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const {render,routes,redirects}=await import(pathToFileURL(resolve(root,'.prerender/entry-server.js')).href);
const shell=readFileSync(resolve(root,'dist/index.html'),'utf8');
const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const serialize=(path)=>{
 const {html,metadata:meta}=render(path);
 const head=`<meta name="description" content="${escape(meta.description)}"/><meta name="robots" content="${escape(meta.robots)}"/><link rel="canonical" href="${escape(meta.canonical)}"/><meta property="og:title" content="${escape(meta.title)}"/><meta property="og:description" content="${escape(meta.description)}"/><meta property="og:url" content="${escape(meta.canonical)}"/><meta property="og:site_name" content="Accurate Power Group"/><meta property="og:type" content="website"/>`;
 return shell.replace(/<title>.*?<\/title>/s,`<title>${escape(meta.title)}</title>`).replace('</head>',head+'</head>').replace('<div id="root"></div>',`<div id="root">${html}</div>`);
};
for(const path of routes){
 const target=resolve(root,'dist',path.slice(1),'index.html');
 mkdirSync(dirname(target),{recursive:true});writeFileSync(target,serialize(path));
}
writeFileSync(resolve(root,'dist/404.html'),serialize('/404.html/'));
const metadata=JSON.parse(readFileSync(resolve(root,'src/seo-metadata.json'),'utf8'));
const rows=routes.filter(path=>(metadata[path]?.canonical||`https://accuratepower-group.com${path}`)===`https://accuratepower-group.com${path}`).map(path=>`  <url><loc>https://accuratepower-group.com${escape(path)}</loc>${metadata[path]?.modified?`<lastmod>${escape(metadata[path].modified)}+00:00</lastmod>`:''}</url>`);
writeFileSync(resolve(root,'dist/page-sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`);
const index=`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>https://accuratepower-group.com/page-sitemap.xml</loc></sitemap></sitemapindex>\n`;
writeFileSync(resolve(root,'dist/sitemap_index.xml'),index);writeFileSync(resolve(root,'dist/sitemap.xml'),index);
writeFileSync(resolve(root,'dist/robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: https://accuratepower-group.com/sitemap_index.xml\n');
writeFileSync(resolve(root,'dist/_redirects'),Object.entries(redirects).map(([from,to])=>`${from} ${to} 301`).join('\n')+'\n/* /404.html 404\n');
writeFileSync(resolve(root,'dist/route-manifest.json'),JSON.stringify({routes,redirects},null,2));
console.log(`Generated ${routes.length} static business pages, a filtered sitemap, redirect rules and a proper 404 page.`);
