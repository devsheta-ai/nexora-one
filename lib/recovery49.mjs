import {spawn} from 'node:child_process';
import {mkdir,stat,rename,rm} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {randomUUID} from 'node:crypto';
export function backupName(date=new Date()){return `nexora-${date.toISOString().replace(/[:.]/g,'-')}-${randomUUID()}.dump`}
export function connectionEnv(url){const u=new URL(url);if(!['postgres:','postgresql:'].includes(u.protocol))throw Error('PostgreSQL URL required');return {...process.env,PGDATABASE:decodeURIComponent(u.pathname.slice(1)),PGHOST:u.hostname,PGPORT:u.port||'5432',PGUSER:decodeURIComponent(u.username),PGPASSWORD:decodeURIComponent(u.password),...(u.searchParams.has('sslmode')?{PGSSLMODE:u.searchParams.get('sslmode')}:{})}}
export function runTool(command,args,env){return new Promise((ok,fail)=>{const p=spawn(command,args,{env,stdio:['ignore','inherit','inherit'],shell:false});p.once('error',fail);p.once('exit',code=>code===0?ok():fail(Error(`${command} failed (${code})`)))})}
export async function backup(url,dir){const env=connectionEnv(url);await mkdir(dir,{recursive:true,mode:0o700});const file=join(resolve(dir),backupName());const temp=file+'.partial';try{await runTool('pg_dump',['--format=custom','--no-password','--file',temp],env);await runTool('pg_restore',['--list',temp],env);if(!(await stat(temp)).size)throw Error('Empty backup');await rename(temp,file);return file}finally{await rm(temp,{force:true})}}
