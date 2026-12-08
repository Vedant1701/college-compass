import {DatabaseSync} from 'node:sqlite';
import {readFileSync,mkdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const root=new URL('../',import.meta.url);
export function openDb(path=process.env.DB_PATH||'runtime/compass.sqlite'){
 if(path!==':memory:'){path=resolve(path);mkdirSync(dirname(path),{recursive:true});}
 const db=new DatabaseSync(path);db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;');if(path!==':memory:')db.exec('PRAGMA journal_mode=WAL;');
 db.exec(readFileSync(new URL('backend/schema.sql',root),'utf8'));
 const catalog=JSON.parse(readFileSync(new URL('data/catalog.json',root),'utf8'));
 db.exec('BEGIN');try{for(const table of ['pathways','careers','colleges']){const stmt=db.prepare(`INSERT OR IGNORE INTO ${table}(slug,payload) VALUES (?,?)`);for(const item of catalog[table])stmt.run(item.slug,JSON.stringify(item));}db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}
 return db;
}
export function list(db,table){if(!['pathways','careers','colleges'].includes(table))throw Error('Unknown catalog');return db.prepare(`SELECT payload FROM ${table}`).all().map(r=>JSON.parse(r.payload));}
export function get(db,table,slug){return list(db,table).find(x=>x.slug===slug);}
export function publicReviews(db,slug){return db.prepare(`SELECT r.id,r.rating,r.body,r.created_at,v.program_id FROM reviews r JOIN verifications v ON v.id=r.verification_id WHERE v.college_slug=? AND r.status='published' AND v.revoked=0 AND v.expires_at>? ORDER BY r.created_at DESC`).all(slug,Date.now()).map(r=>({...r,author:'Demo reviewer',verified:'Simulation only'}));}
