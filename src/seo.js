import metadata from './seo-metadata.json';

export function getPageMetadata(path,fallbackTitle='Accurate Power Group'){
 const normalized=path==='/'?'/':path.replace(/\/$/,'')+'/';
 return metadata[normalized]||{title:fallbackTitle,description:'Diesel generators, industrial equipment, installation, maintenance and spare parts from Accurate Power Group in Dubai.',canonical:`https://accuratepower-group.com${normalized}`,robots:'index, follow'};
}

export function updatePageHead(meta){
 document.title=meta.title;
 for(const [name,content] of [['description',meta.description],['robots',meta.robots]]){
  let element=document.querySelector(`meta[name="${name}"]`);
  if(!element){element=document.createElement('meta');element.name=name;document.head.appendChild(element)}
  element.content=content||'';
 }
 let canonical=document.querySelector('link[rel="canonical"]');
 if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}
 canonical.href=meta.canonical;
 for(const [property,content] of [['og:title',meta.title],['og:description',meta.description],['og:url',meta.canonical],['og:site_name','Accurate Power Group'],['og:type','website']]){
  let element=document.querySelector(`meta[property="${property}"]`);
  if(!element){element=document.createElement('meta');element.setAttribute('property',property);document.head.appendChild(element)}
  element.content=content||'';
 }
}
