import { PLATES } from './plates/index.js';
const names=['Venetian Canal Belltower','Astronomical Orrery Chamber','Antique Clockmaker’s Workshop','Ukiyo-e Mountain Teahouse','Victorian Botanical Conservatory','Deep-Sea Diving-Bell Museum'];
export const MODES={Curator:{time:180,seals:5,radius:1.15},Forensic:{time:90,seals:3,radius:.88},'Daily Seed':{time:150,seals:4,radius:1}};
export const CASES=PLATES.map((plate,index)=>({index,name:names[index],caption:plate.caption,diffs:plate.diffs,glaze:index===0?null:['#d9b870',.045,'soft-light']}));
export function dailySubset(gameCase,seed=20261216){let x=(seed^((gameCase.index+1)*0x9e3779b9))>>>0;const a=[...gameCase.diffs];for(let i=a.length-1;i>0;i--){x=(x*1664525+1013904223)>>>0;[a[i],a[x%(i+1)]]=[a[x%(i+1)],a[i]]}return a.slice(0,7)}
