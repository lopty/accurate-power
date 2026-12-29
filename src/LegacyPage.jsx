import {Link} from 'wouter';
import {ArrowUpRight, Download, Phone} from 'lucide-react';
import legacy from './legacy-pages.json';
import {company} from './data';

export default function LegacyPage({page}){
 const html=page.contentGroup==='parts'?legacy.sharedParts:page.html;
 return <><section className="page-intro wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>{page.title}</span></div><div className="eyebrow"><span/>Accurate Power Group</div><div className="page-intro-row"><h1>{page.title}</h1>{page.contentGroup==='parts'&&<div><p>Engine components and service parts. Send your engine model, serial number and part reference for identification and availability.</p></div>}</div></section><section className="wrap legacy-page section">{html?<div className="legacy-body" dangerouslySetInnerHTML={{__html:html}}/>:<div className="legacy-enquiry"><h2>Equipment enquiries</h2><p>Contact our Dubai team for current equipment specifications, availability and supply arrangements.</p><div className="button-row"><Link className="button" href="/contact-us/">Request a quotation<ArrowUpRight size={17}/></Link><Link className="button outline" href="/products/">Equipment range<ArrowUpRight size={17}/></Link></div></div>}<aside className="legacy-contact"><h3>Sales & technical support</h3><p>Share your specification, equipment model and delivery destination with our team.</p><a href={`tel:${company.tel}`}><Phone size={17}/>{company.phone}</a><Link href={`/contact-us/?service=${encodeURIComponent(page.title)}`} className="button">Send an enquiry<ArrowUpRight size={17}/></Link><a className="legacy-download" href="/catalogues/accurate-power-company-profile.pdf" target="_blank" rel="noreferrer"><Download size={17}/>Company catalogue</a></aside></section></>;
}
