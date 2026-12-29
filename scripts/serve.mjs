import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {dirname,extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../dist');
const manifest=JSON.parse(await readFile(resolve(root,'route-manifest.json'),'utf8'));
const portIndex=process.argv.indexOf('--port');
const port=Number(portIndex>=0?process.argv[portIndex+1]:process.env.PORT||5180);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf'};
createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');let path;
  try{path=decodeURIComponent(url.pathname)}catch{res.writeHead(400);res.end('Invalid path');return}
  const route=path==='/'?'/':path.replace(/\/$/,'')+'/';
  if(manifest.redirects[route]){res.writeHead(301,{Location:manifest.redirects[route]+url.search});res.end();return}
  if(manifest.routes.includes(route)&&path!==route){res.writeHead(301,{Location:route+url.search});res.end();return}
  let target=resolve(root,'.'+path);
  if(target!==root&&!target.startsWith(root+sep)){res.writeHead(403);res.end('Forbidden');return}
  let code=200;
  try{const info=await stat(target);if(info.isDirectory())target=resolve(target,'index.html');await stat(target)}catch{target=resolve(root,'404.html');code=404}
  const data=await readFile(target);res.writeHead(code,{'Content-Type':mime[extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);
 }catch{res.writeHead(500);res.end('Unable to serve this request')}
}).listen(port,'127.0.0.1',()=>console.log(`Static preview: http://127.0.0.1:${port}/`));
