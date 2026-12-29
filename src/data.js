import sources from './source-data.json';
import assets from '../research/assets.json';
import catalogMedia from './catalog-media.json';

export const sourcePages = sources;
export const sourceFor = slug => sources.find(p => p.slug === slug);
export const imageFor = (slug, index = 0) => {
  const urls = sourceFor(slug)?.images.slice(3).filter(u => !/heading-|Clients-Love|accordion-team/.test(u)) || [];
  return assets[urls[index]] || '/images/hero.webp';
};
export const assetFor = filename => Object.entries(assets).find(([url]) => url.endsWith('/' + filename))?.[1];
export const company = {phone:'+971 56 300 0982',tel:'+971563000982',office:'+971 4 294 0033',email:'sales@accuratepower-group.com',whatsapp:'https://wa.me/971563000982',address:'City Avenue Building, Port Saeed, Deira, Dubai, UAE'};
export const brandLogos = {
  'Perkins':'/logos/perkins.png', 'Cummins':'/logos/cummins.png', 'Volvo Penta':'/logos/volvo-penta.png', 'Kubota':'/logos/kubota.png',
  'Kohler':'/logos/kohler.png', 'Kohler SDMO':'/logos/kohler-sdmo.png', 'John Deere':'/logos/john-deere.png', 'MTU':'/logos/mtu.svg',
  'Mitsubishi':'/logos/mitsubishi.png', 'Doosan':'/logos/doosan.png', 'Baudouin':'/logos/baudouin.svg',
};
export const catalogImage = slug => catalogMedia[slug] || imageFor(slug);

const generator = (brand, slug, description, features) => ({brand,slug:`/${slug}/`,name:`${brand} generators`,category:'Generators',description,features});
export const generators = [
  generator('Perkins','perkins-generators','Open, acoustic canopy and containerised diesel generator sets, with options for both everyday operation and standby power.',['Open & enclosed sets','50 Hz & 60 Hz options','Containerised configurations','Engine & alternator selection']),
  generator('Cummins','cummins-generator','Diesel generator sets for commercial sites, industrial facilities and remote operations. Engine, alternator and control options are matched to your load.',['Prime & standby power','Integrated control options','Paralleling configurations','Commercial & industrial use']),
  generator('Volvo Penta','volvo-penta-generator','Diesel power built around Volvo Penta engines, with configurations for continuous operation and backup supply.',['50 Hz & 60 Hz options','Industrial diesel engines','Load requirement review','After-sales support']),
  generator('Kubota','kubota-generator','Compact diesel generators for sites where space, noise and ease of maintenance matter.',['Compact configurations','Acoustic enclosure options','Diesel engine power','Accessible servicing']),
  generator('Kohler','kohler-generator','Generator sets for commercial backup and industrial power, with equipment selection based on your site and operating requirements.',['Commercial backup','Industrial applications','Control system options','Parts & service support']),
  generator('Kohler SDMO','kohler-sdmo-generator','Diesel generator sets for buildings, facilities and site operations. Talk to our team about your required output and installation.',['Diesel generator sets','Prime & standby applications','Installation planning','Maintenance support']),
  generator('John Deere','john-deere-generator','John Deere powered generator sets for agricultural, commercial and industrial applications.',['Agricultural applications','Commercial backup','Industrial power','Engine parts support']),
  generator('MTU','mtu-generator','Industrial generator sets for demanding power requirements, supported by equipment selection, installation and maintenance services.',['Industrial power systems','Standby configurations','System integration','Service planning']),
  generator('Mitsubishi','mitsubishi-generator','Mitsubishi powered diesel generator sets for facilities and industrial operations, with engine parts and maintenance support.',['Industrial diesel engines','Site power applications','Genuine parts enquiries','Maintenance support']),
  generator('Doosan','doosan-generator','Diesel generator sets for construction, commercial and industrial sites. Specify your load, operating hours and installation conditions.',['Construction site power','Commercial backup','Industrial operation','Spare parts support']),
  generator('Baudouin','baudouin-generator','Baudouin powered diesel generators for site and facility power. Our team will help you select a configuration for your application.',['Diesel power generation','Site & facility supply','Configuration guidance','Installation support']),
];

const equipment = (name,slug,category,description,features) => ({name,slug:`/${slug}/`,category,description,features});
export const equipmentProducts = [
  equipment('ABAC air compressors','abac','Air compressors','Air compressors for workshops and industrial air systems. Choose equipment around your required air delivery, working pressure and duty cycle.',['Workshop air supply','Pressure & flow selection','Air system planning','After-sales support']),
  equipment('NUAIR air compressors','nuair','Air compressors','Portable, oil-free and lubricated air compressors, including belt-driven and direct-driven configurations.',['Oil-free & lubricated options','Belt & direct drive','Portable configurations','Workshop applications']),
  equipment('DENAIR air compressors','denair-air-compressor','Air compressors','Rotary screw, oil-free, portable and high-pressure air compressors for industrial applications.',['Rotary screw compressors','Oil-free options','Portable equipment','High-pressure applications']),
  equipment('Black & Decker air compressors','black-decker','Air compressors','Compact air compressors for pneumatic tools, general workshop tasks and portable air supply.',['Compact equipment','Pneumatic tool supply','Workshop applications','Selection support']),
  equipment('SHAMAL air compressors','shamal','Air compressors','Workshop air compressors with belt-driven configurations and horizontal receiver options. Confirm the working pressure, air delivery and receiver size with our team.',['Workshop applications','Belt-driven configurations','Horizontal receiver options','Pressure & flow selection']),
  equipment('Submersible water pumps','submersible-water-pumps','Water pumps','Submersible pumps and vertical turbines for irrigation, water transfer, community water systems and industrial use.',['Underwater operation','Irrigation & water transfer','Vertical turbine options','Flow & head selection']),
  equipment('Centrifugal water pumps','centrifugal-water-pumps','Water pumps','Single-stage and multistage pumps for water and other suitable low-viscosity fluids. Selection depends on flow, head and fluid compatibility.',['Single & multistage options','Water transfer','Material compatibility review','Flow & pressure selection']),
  equipment('Industrial water pumps','industrial-water-pumps','Water pumps','Pumping equipment for water supply, treatment, desalination and high-volume industrial processes.',['Process water applications','Water treatment','Industrial transfer','Application-based selection']),
  equipment('Deep Sea Electronics controllers','deep-sea-electronics-generator-controller','Power controls','Generator controllers, expansion modules, remote communications and battery chargers for single and multiple generator systems.',['Engine monitoring','Alarm & status display','Remote communication options','Single & multiple set controls']),
  equipment('Synchronisation panels','synchronization-panel','Power controls','Control panels for synchronising multiple generator sets and managing their operation when mains power is interrupted.',['Multiple generator operation','Load management','Mains failure integration','System control & monitoring']),
  equipment('Automatic transfer switches','automatic-transfer-switches','Power controls','Automatic transfer equipment to switch a connected load between mains and generator supply. Specify your current rating and system arrangement.',['Mains & generator transfer','Automatic changeover','System integration','Rating-based selection']),
  equipment('Water drilling rigs','water-drilling-rig-truck','Site equipment','Hydraulic top-head drive rigs for water well drilling, with air, mud rotary and down-the-hole drilling configurations.',['Air & mud circulation','Down-the-hole drilling','Truck & crawler options','Application-based configuration']),
  equipment('Lighting towers','tower-light','Site equipment','Mobile lighting towers for construction sites and outdoor work, including Perkins and Kubota powered options.',['Mobile site lighting','Telescopic mast options','LED & metal halide options','Diesel-powered configurations']),
];
export const products = [...generators,...equipmentProducts].map(p=>({...p,image:catalogImage(p.slug),logo:brandLogos[p.brand]}));
export const categories = ['All equipment','Generators','Air compressors','Water pumps','Power controls','Site equipment'];
export const serviceItems = [
  {id:'maintenance',name:'Maintenance contracts',description:'Scheduled servicing and load testing, planned around a single generator or equipment across multiple sites.',image: imageFor('/services/',0),details:['Planned maintenance schedule','Generator inspection & servicing','Load testing','Multi-site service planning']},
  {id:'emergency',name:'24/7 breakdown support',description:'On-call assistance for generator faults and urgent breakdowns. Call our team to discuss your site and the issue.',image:imageFor('/services/',1),details:['Emergency fault assessment','On-site inspection','Repair planning','Call-out coordination']},
  {id:'repairs',name:'Repair & overhaul',description:'An inspection first, then the right repair. Our engineers assess whether work can be completed on site or at the workshop.',image:imageFor('/services/',2),details:['Engine & system inspection','On-site repairs','Workshop overhauls','Parts identification']},
  {id:'installation',name:'Installation & commissioning',description:'Generator positioning, installation and testing, followed by a setup matched to your operating requirements.',image:imageFor('/services/',3),details:['Installation planning','Generator setup','System checks & testing','Commissioning & handover']},
  {id:'relocation',name:'Generator relocation',description:'A coordinated move, including re-installation, servicing and re-commissioning at the new location.',image:imageFor('/services/',4),details:['Relocation planning','Generator shifting','Re-installation','Re-commissioning']},
  {id:'rental',name:'Generator rental',description:'Temporary diesel power for outages, shortages, site work and events. Tell us the load and expected rental duration.',image:imageFor('/services/',5),details:['Temporary power supply','Site & event applications','Rental duration planning','Fuel connection options']},
  {id:'training',name:'Operator training',description:'Practical guidance on using your equipment, routine checks and basic maintenance after purchase.',image:imageFor('/services/',6),details:['Operating procedures','Routine equipment checks','Basic maintenance','Product familiarisation']},
];

export const regionGroups = [
  {name:'Middle East',slug:'/middle-east/',description:'Generator and industrial equipment supply from our Dubai base to customers across the region.',countries:[['United Arab Emirates','generator-suppliers-in-uae'],['Saudi Arabia','generator-supplier-in-saudi-arabia'],['Kuwait','generator-suppliers-in-kuwait'],['Bahrain','generator-suppliers-in-bahrain'],['Qatar','generator-suppliers-in-qatar'],['Oman','generator-suppliers-in-oman'],['Lebanon','diesel-generator-lebanon'],['Iraq','generator-suppliers-in-iraq'],['Yemen','yemen'],['Turkey','perkins-generator-supplier-in-turkey']]},
  {name:'Africa',slug:'/africa/',description:'Equipment supply enquiries for construction, facility operations and industrial projects across Africa.',countries:[['South Africa','generator-suppliers-in-south-africa'],['Egypt','diesel-generator-egypt'],['Ethiopia','generator-suppliers-in-ethiopia'],['Tanzania','generator-suppliers-in-tanzania'],['Sudan','diesel-generator-sudan']]},
  {name:'Asia',slug:'/asia/',description:'Generator and equipment supply for customers in South Asia and the Philippines.',countries:[['Pakistan','generator-suppliers-in-pakistan'],['Bangladesh','generator-supplier-in-bangladesh'],['Afghanistan','generator-suppliers-in-afghanistan'],['India','generator-suppliers-in-india'],['Philippines','generator-supplier-in-philippines']]},
];
export const additionalRegions = [
  {name:'Northern Africa',slug:'/nothern-africa/',description:'Contact our Dubai team about generator and equipment supply requirements for Northern Africa.',countries:[['Egypt','diesel-generator-egypt'],['Sudan','diesel-generator-sudan']]},
  {name:'Eastern Africa',slug:'/eastern-africa/',description:'Discuss generator and industrial equipment requirements for destinations in Eastern Africa.',countries:[['Ethiopia','generator-suppliers-in-ethiopia'],['Tanzania','generator-suppliers-in-tanzania']]},
  {name:'Southern Africa',slug:'/southern-africa/',description:'Generator supply enquiries for Southern Africa, with equipment and delivery arrangements confirmed by our Dubai team.',countries:[['South Africa','generator-suppliers-in-south-africa']]},
  {name:'Western Africa',slug:'/western-africa/',description:'Send your equipment specification, destination and delivery requirements for supply enquiries in Western Africa.',countries:[]},
  {name:'Middle Africa',slug:'/middle-africa/',description:'Contact our Dubai sales team to discuss generator and equipment supply to your destination in Middle Africa.',countries:[]},
];
export const countries = regionGroups.flatMap(g=>g.countries.map(([name,slug])=>({name,slug:`/${slug}/`,region:g.name})));
export const faqs = [
  ['How do I choose the right generator size?','Share the equipment you need to power, its running load and any motor starting requirements. Our team can review the application and recommend a suitable generator configuration.'],
  ['Which generator brands do you supply?','Our range includes Perkins, Cummins, Volvo Penta, Kubota, Kohler, Kohler SDMO, John Deere, MTU, Mitsubishi, Doosan and Baudouin. Ask our team about availability for your required specification.'],
  ['Can you install and commission the equipment?','Yes. Accurate Power provides generator installation and commissioning, as well as maintenance, repairs, relocation and operator training. Scope and scheduling are confirmed for each project.'],
  ['Do you supply equipment outside the UAE?','We handle supply enquiries across the Middle East, Africa and Asia. Tell us your destination, equipment specification and delivery requirements so we can confirm the available arrangements.'],
  ['Can I order spare parts for an existing generator?','Yes. Send the engine brand, model, serial number and part number if available. A clear photograph of the nameplate or existing part also helps us identify the correct item.'],
];
