import { PLATES } from './plates/index.js';
import { WINGS, buildFolioCatalog } from './forgers.js';
export { WINGS };
const catalog=buildFolioCatalog(PLATES);
const names=['Venetian Canal Belltower','Royal Observatory','Antique Clockmaker Workshop','Ukiyo-e Mountain Teahouse','Victorian Botanical Conservatory','Deep-Sea Diving-Bell Museum'];
export const MODES={CURATOR:{time:180,seals:5,radius:1.15},FORENSIC:{time:90,seals:3,radius:.88},'DAILY SEED':{time:150,seals:4,radius:1}};
export const CASES=catalog.map((f,index)=>({index,folio:index+1,wing:f.wing,wingData:WINGS[f.wing],culprit:f.culprit,plateIndex:f.plate,name:names[f.plate],caption:PLATES[f.plate].caption,diffs:f.diffs,time:f.time,seals:f.seals,glaze:f.glaze,id:f.id}));
export function dailySubset(c,seed=20261216){let x=(seed^((c.index+1)*0x9e3779b9))>>>0,a=[...c.diffs];for(let i=a.length-1;i>0;i--){x=(x*1664525+1013904223)>>>0;[a[i],a[x%(i+1)]]=[a[x%(i+1)],a[i]]}return a.slice(0,Math.min(7,a.length))}
