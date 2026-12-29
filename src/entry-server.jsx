import {renderToString} from 'react-dom/server';
import {Router} from 'wouter';
import App from './App';
import metadata from './seo-metadata.json';
import {getPageMetadata} from './seo';
import {products,countries,regionGroups,additionalRegions} from './data';

export const redirects={
 '/generator-supplier-in-kuwait/':'/generator-suppliers-in-kuwait/',
 '/perkins-generator/':'/perkins-generators/',
};

export const routes=[...new Set([
 ...Object.keys(metadata),...products.map(p=>p.slug),...countries.map(p=>p.slug),
 ...regionGroups.map(p=>p.slug),...additionalRegions.map(p=>p.slug),
 '/','/products/','/generators-2/','/compressor/','/water-pumping-solution/','/about/',
 '/services/','/projects/','/spare-parts/','/contact-us/','/supply/',
])].filter(path=>!redirects[path]);

export function render(path){
 const product=products.find(p=>p.slug===path);
 const country=countries.find(p=>p.slug===path);
 const region=[...regionGroups,...additionalRegions].find(p=>p.slug===path);
 const label=product?.name||(country?`Equipment Supply to ${country.name}`:region?`Equipment Supply — ${region.name}`:path==='/products/'?'Industrial Equipment':path==='/water-pumping-solution/'?'Water Pumping Equipment':'Accurate Power Group');
 const meta=getPageMetadata(path,`${label} — Accurate Power`);
 if(path==='/404.html/')meta.robots='noindex, follow';
 return {html:renderToString(<Router ssrPath={path}><App/></Router>),metadata:meta};
}
