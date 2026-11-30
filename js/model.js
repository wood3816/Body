export const uid=()=>crypto.randomUUID();
export const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const parseDate=s=>new Date(s+'T00:00:00');
export const weekStart=s=>{let d=parseDate(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return dateKey(d)};
export const blankSet=()=>({id:uid(),kg:'',reps:'',done:false});
export function makeSession(d,p,date,mode){return {id:uid(),planId:p.id,name:p.name,type:p.type,date,mode,slot:p.type==='T'&&d.schedule.includes(p.id)?p.id:'',notes:'',created:Date.now(),items:p.items.map(i=>({id:uid(),exercise:structuredClone(d.exercises.find(e=>e.id===i.exerciseId)),reps:i.reps,rest:i.rest,originalSets:i.sets,sets:Array.from({length:p.type==='T'&&mode==='adapt'?1:i.sets},blankSet)}))}}
export function progress(s){const total=s.items.reduce((n,i)=>n+i.sets.length,0),done=s.items.reduce((n,i)=>n+i.sets.filter(x=>x.done).length,0),actions=s.items.filter(i=>i.sets.length&&i.sets.every(x=>x.done)).length;return {total,done,actions,pct:total?Math.round(100*done/total):0,complete:total>0&&done===total}}
export function weekly(d,date){let ss=d.sessions.filter(s=>weekStart(s.date)===weekStart(date)),slots=new Set(ss.filter(s=>progress(s).complete&&d.schedule.includes(s.slot)).map(s=>s.slot));return {sessions:ss,done:slots.size,total:d.schedule.length,pct:d.schedule.length?Math.round(slots.size/d.schedule.length*100):0,sets:ss.reduce((n,s)=>n+progress(s).done,0),days:new Set(ss.filter(s=>progress(s).done>0).map(s=>s.date)).size}}
