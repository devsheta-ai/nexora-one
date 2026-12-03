import {backup} from './recovery49.mjs';
try{if(!process.env.DATABASE_URL)throw Error('DATABASE_URL missing');console.log('Backup saved:',await backup(process.env.DATABASE_URL,process.env.NEXORA_BACKUP_DIR||'backups'))}catch(e){console.error(e.message);process.exitCode=1}
