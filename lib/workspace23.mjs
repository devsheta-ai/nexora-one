export function widgetRect(value,width,height){const n=(v,d)=>typeof v==='number'&&Number.isFinite(v)?v:d;const w=Math.min(Math.max(220,n(value?.width,300)),Math.max(220,width));const h=Math.min(Math.max(140,n(value?.height,220)),Math.max(140,height));return {width:w,height:h,x:Math.max(0,Math.min(n(value?.x,0),Math.max(0,width-w))),y:Math.max(0,Math.min(n(value?.y,0),Math.max(0,height-h)))};}
export function widgetLayout(value,width,height){return Object.fromEntries(['wallet','tasks','calendar','activity'].filter(k=>value?.[k]&&typeof value[k]==='object').map(k=>[k,widgetRect(value[k],width,height)]));}
export function snapshotFrame(value){return 'data: '+JSON.stringify(value)+'\n\n';}

export const widgetKeys=['wallet','tasks','calendar','activity'];
export function overlaps(a,b){return a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;}
export function boundedWidget(value,width,height){const r=widgetRect(value,width,height);r.width=Math.min(r.width,width);r.height=Math.min(r.height,height);r.x=Math.min(r.x,width-r.width);r.y=Math.min(r.y,height-r.height);return r;}
export function safeLayout(saved,defaults,width,height){const out={};for(const k of widgetKeys){if(!saved?.[k]||!defaults[k])return defaults;out[k]=boundedWidget(saved[k],width,height);}return widgetKeys.some((k,i)=>widgetKeys.slice(i+1).some(j=>overlaps(out[k],out[j])))?defaults:out;}
export function moveWidget(layout,k,value,width,height){if(!layout[k]||width<=0||height<=0)return layout;const next=boundedWidget(value,width,height);return widgetKeys.some(j=>j!==k&&layout[j]&&overlaps(next,layout[j]))?layout:{...layout,[k]:next};}
