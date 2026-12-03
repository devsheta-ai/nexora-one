import {db} from '../../../lib/db';
import {modules,validate,effects,totals} from '../../../lib/core.mjs';
import {randomUUID,randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const json=(x,status=200)=>NextResponse.json(x,{status});
const passwordHash=(p,s)=>scryptSync(p,s,64).toString('hex');
async function handler(req,{params}){try{
 const [action,id]= (await params).path; const method=req.method;
 if(method!=='GET' && req.headers.get('origin')!==new URL(req.url).origin && (!process.env.APP_ORIGIN||req.headers.get('origin')!==process.env.APP_ORIGIN))return json({error:'Invalid origin'},403);
 const p=await db(); const token=req.cookies.get('nexora')?.value; const body=['POST','PUT'].includes(method)?await req.json():{};
 if(['login','register'].includes(action)&&method==='POST'){
 const email=String(body.email||'').trim().toLowerCase(), pass=String(body.password||'');if(!/^\S+@\S+\.\S+$/.test(email)||email.length>254||pass.length<10||pass.length>128)return json({error:'Valid email and password of 10–128 characters required'},400);
 let u;if(action==='register'){const salt=randomBytes(16).toString('hex');try{u=(await p.query('INSERT INTO users VALUES($1,$2,$3) RETURNING id,email',[randomUUID(),email,salt+':'+passwordHash(pass,salt)])).rows[0]}catch(e){if(e.code==='23505')return json({error:'Account already exists'},409);throw e;}}else{u=(await p.query('SELECT * FROM users WHERE email=$1',[email])).rows[0];if(!u)return json({error:'Invalid credentials'},401);const [s,h]=u.password.split(':');if(!timingSafeEqual(Buffer.from(h,'hex'),Buffer.from(passwordHash(pass,s),'hex')))return json({error:'Invalid credentials'},401);}
 const t=randomBytes(32).toString('hex');await p.query("INSERT INTO sessions VALUES($1,$2,now()+interval '7 days')",[hash(t),u.id]);const r=json({email:u.email});r.cookies.set('nexora',t,{httpOnly:true,sameSite:'lax',secure:new URL(req.url).protocol==='https:',path:'/',maxAge:604800});return r;
 }
 const u=token?(await p.query('SELECT users.id,email FROM sessions JOIN users ON users.id=sessions.user_id WHERE token=$1 AND expires>now()',[hash(token)])).rows[0]:null;if(!u)return json({error:'Sign in required'},401);
 if(action==='logout'&&method==='POST'){await p.query('DELETE FROM sessions WHERE token=$1',[hash(token)]);const r=json({ok:true});r.cookies.delete('nexora');return r;}
 if(action==='me'&&method==='GET')return json(u);
 const all=async()=> (await p.query('SELECT id,module,data,created FROM records WHERE user_id=$1 ORDER BY created DESC',[u.id])).rows;
 if(action==='records'&&method==='GET')return json(await all());
 if(action==='records'&&method==='POST'){let data;try{data=validate(body.module,body.data)}catch(e){return json({error:e.message},400)}const c=await p.connect();try{await c.query('BEGIN');const insert=async(m,d)=>c.query('INSERT INTO records(id,user_id,module,data) VALUES($1,$2,$3,$4)',[randomUUID(),u.id,m,JSON.stringify(d)]);await insert(body.module,data);const rules=(await c.query("SELECT data FROM records WHERE user_id=$1 AND module='flow'",[u.id])).rows.map(r=>r.data);for(const e of effects(rules,body.module,data))await insert(e.module,e.data);await c.query('COMMIT');}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}return json({ok:true},201);}
 if(action==='records'&&id&&method==='DELETE'){await p.query('DELETE FROM records WHERE id=$1 AND user_id=$2',[id,u.id]);return json({ok:true});}
 if(action==='records'&&id&&method==='PUT'){const old=(await p.query('SELECT module FROM records WHERE id=$1 AND user_id=$2',[id,u.id])).rows[0];if(!old)return json({error:'Not found'},404);let d;try{d=validate(old.module,body.data)}catch(e){return json({error:e.message},400)}await p.query('UPDATE records SET data=$1 WHERE id=$2 AND user_id=$3',[JSON.stringify(d),id,u.id]);return json({ok:true});}
 if(action==='ai'&&method==='POST'){const rows=await all();const summary={counts:Object.fromEntries(Object.keys(modules).map(m=>[m,rows.filter(r=>r.module===m).length])),finance:totals(rows.filter(r=>r.module==='wallet').map(r=>r.data)),openTasks:rows.filter(r=>r.module==='tasks'&&r.data.status!=='done').length};if(!process.env.GEMINI_API_KEY||!body.external)return json({mode:'Local summary',answer:`You have ${summary.openTasks} open tasks. Income: ₹${summary.finance.income}; expenses: ₹${summary.finance.expense}. Review your upcoming calendar entries and prioritize unfinished tasks.`});const model=process.env.GEMINI_MODEL||'gemini-2.5-flash';const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:'Answer the user using only these aggregate workspace statistics: '+JSON.stringify(summary)+'\nQuestion: '+String(body.question||'').slice(0,2000)}]}]}),signal:AbortSignal.timeout(20000)});if(!response.ok)return json({error:'AI provider unavailable'},502);const result=await response.json();return json({mode:'Gemini',answer:result.candidates?.[0]?.content?.parts?.map(x=>x.text).join('')||'No response'});}
 return json({error:'Not found'},404);
 }catch(e){console.error(e);return json({error:'Request failed. Check server configuration.'},500)}}
export {handler as GET,handler as POST,handler as PUT,handler as DELETE};
