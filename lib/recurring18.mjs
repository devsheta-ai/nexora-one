import {anchoredDue} from './mega19.mjs';
import {nextMonth} from './production.mjs';
import {randomUUID} from 'node:crypto';
import {permitted} from './access454.mjs';
import {validate} from './core.mjs';
export function dueDates(start,today,limit=24){const dates=[];let due=nextMonth(start);while(due<=today&&dates.length<limit){dates.push(due);due=nextMonth(due)}return dates;}
export async function renew(p,user,id,today=new Date().toISOString().slice(0,10)){
 const c=await p.connect();try{await c.query('BEGIN');const access=(await c.query("SELECT u.email,coalesce(r.role,'member') AS role,coalesce(x.blocked,'[]'::jsonb) AS blocked,coalesce(y.denied,'{}'::jsonb) AS denied FROM users u LEFT JOIN v11_roles r ON r.user_id=u.id LEFT JOIN v452_restrictions x ON x.user_id=u.id LEFT JOIN v454_policy y ON y.user_id=u.id WHERE u.id=$1",[user])).rows[0];if(!access||!renewalAllowed(access,process.env.ADMIN_EMAIL)){await c.query('COMMIT');return 0;}const source=(await c.query("SELECT r.data,r.created FROM records r JOIN v18_schedules s ON s.record_id=r.id WHERE r.id=$1 AND r.user_id=$2 AND r.module='wallet' FOR UPDATE OF r,s",[id,user])).rows[0];if(!source){await c.query('COMMIT');return 0;}
 const last=(await c.query('SELECT max(due)::text AS due FROM v11_recurring WHERE record_id=$1',[id])).rows[0].due;let count=0;
 for(const due of anchoredDue(source.data.date||new Date(source.created).toISOString().slice(0,10),last,today)){const claim=await c.query('INSERT INTO v11_recurring VALUES($1,$2) ON CONFLICT DO NOTHING RETURNING due',[id,due]);if(claim.rowCount){await c.query('INSERT INTO records(id,user_id,module,data) VALUES($1,$2,$3,$4)',[randomUUID(),user,'wallet',JSON.stringify(validate('wallet',{...source.data,date:due}))]);count++;}}
 await c.query('COMMIT');return count;}catch(e){await c.query('ROLLBACK');throw e}finally{c.release()}}

export function renewalAllowed(access,ownerEmail){const role=ownerEmail&&access.email===ownerEmail.toLowerCase()?'owner':access.role;return role!=='viewer'&&permitted(role,access.blocked,access.denied,'wallet','create');}
