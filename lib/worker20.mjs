import {renew} from './recurring18.mjs';
import {db} from './db.js';
if(!process.env.DATABASE_URL)throw Error('DATABASE_URL required');
const pool=await db();
let stopping=false;for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{stopping=true});
while(!stopping){try{const {rows}=await pool.query("SELECT r.id,r.user_id FROM records r JOIN v18_schedules s ON s.record_id=r.id WHERE r.module='wallet' ORDER BY r.id");for(const r of rows){if(stopping)break;try{await renew(pool,r.user_id,r.id)}catch(e){console.error('Schedule failed:',e.code||'unknown')}}}catch(e){console.error('Renewal scan failed:',e.code||'unknown')}if(!stopping)await new Promise(r=>setTimeout(r,60000));}await pool.end();
