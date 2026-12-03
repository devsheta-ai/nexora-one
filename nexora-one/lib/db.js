import pg from 'pg';
const pool = new pg.Pool({connectionString:process.env.DATABASE_URL});
let ready;
export async function db(){if(!ready)ready=pool.query(`CREATE TABLE IF NOT EXISTS users(id uuid PRIMARY KEY,email text UNIQUE NOT NULL,password text NOT NULL); CREATE TABLE IF NOT EXISTS sessions(token text PRIMARY KEY,user_id uuid REFERENCES users(id) ON DELETE CASCADE,expires timestamptz NOT NULL); CREATE TABLE IF NOT EXISTS records(id uuid PRIMARY KEY,user_id uuid REFERENCES users(id) ON DELETE CASCADE,module text NOT NULL,data jsonb NOT NULL,created timestamptz DEFAULT now()); CREATE INDEX IF NOT EXISTS records_owner ON records(user_id,module);`).catch(e=>{ready=null;throw e});await ready;return pool;}
