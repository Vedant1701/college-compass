import {puneDirectory} from './pune.mjs';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes,randomUUID,createHash,timingSafeEqual} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {openDb,list,get,publicReviews} from './db.mjs';
import {weightedScore,marketWeights,collegeWeights,juniorWeights} from '../shared/scoring.mjs';
const root=new URL('../',import.meta.url);
const sha=s=>createHash('sha256').update(s).digest('hex');
class ApiError extends Error{constructor(status,message){super(message);this.status=status;}}
function ensure(ok,status,msg){if(!ok)throw new ApiError(status,msg);}
async function body(req){ensure((req.headers['content-type']||'').split(';')[0]==='application/json',415,'Use application/json');let size=0,parts=[];for await(const chunk of req){size+=chunk.length;if(size>16384)throw new ApiError(413,'Request too large');parts.push(chunk);}try{const x=JSON.parse(Buffer.concat(parts));ensure(x&&typeof x==='object'&&!Array.isArray(x),400,'Expected object');return x;}catch{throw new ApiError(400,'Invalid JSON object');}}
export function createApp({db=openDb(),adminKey=process.env.DEMO_ADMIN_KEY||''}={}){
 const enabled=adminKey.length>=24;
 function admin(req){ensure(enabled,403,'Local demo moderation is disabled');const supplied=req.headers.authorization||'';const wanted=`Bearer ${adminKey}`;ensure(timingSafeEqual(Buffer.from(sha(supplied)),Buffer.from(sha(wanted))),401,'Invalid demo admin key');}
 function career(c){return {...c,market:weightedScore(c.marketFactors,marketWeights),demo:true};}
 function college(c){const reviews=publicReviews(db,c.slug);return {...c,reviewCount:reviews.length,rating:reviews.length?Math.round(reviews.reduce((a,r)=>a+r.rating,0)/reviews.length*10)/10:null,score:null,demo:true};}
 const audit=(action,id)=>db.prepare('INSERT INTO audit(action,entity_id,created_at) VALUES (?,?,?)').run(action,id,new Date().toISOString());
 const limits=new Map();
 const server=createServer(async(req,res)=>{
  const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",'Cache-Control':'no-store'};
  function send(status,data){res.writeHead(status,{...headers,'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));}
  try{
   const url=new URL(req.url,'http://localhost');const p=url.pathname;const method=req.method;const q=url.searchParams;
   if(!p.startsWith('/api/')){const files={'/':['frontend/index.html','text/html'],'/index.html':['frontend/index.html','text/html'],'/styles.css':['frontend/styles.css','text/css'],'/pune.js':['frontend/pune.js','text/javascript'],'/app.js':['frontend/app.js','text/javascript'],'/scoring.mjs':['shared/scoring.mjs','text/javascript'],'/favicon.svg':['frontend/favicon.svg','image/svg+xml']};const f=files[p];ensure(method==='GET'||method==='HEAD',405,'Method not allowed');ensure(f,404,'Not found');res.writeHead(200,{...headers,'Content-Type':f[1]+'; charset=utf-8'});return res.end(method==='HEAD'?undefined:await readFile(new URL(f[0],root)));}
   const segments=p.split('/').filter(Boolean);ensure(segments[1]==='v1',404,'API version not found');const [resource,id,sub]=segments.slice(2);ensure(segments.length<=5,404,'Not found');
   if(method!=='GET') {const ip=req.socket.remoteAddress;const now=Date.now();for(const [k,v] of limits)if(v.until<now)limits.delete(k);const v=limits.get(ip)||{count:0,until:now+60000};v.count++;limits.set(ip,v);ensure(v.count<=40,429,'Too many requests');if(req.headers.origin){ensure(req.headers.origin===`http://${req.headers.host}`||req.headers.origin===`https://${req.headers.host}`,403,'Origin mismatch');}}
   if(method==='GET'&&resource==='pune'&&id&&!sub){
    const result=puneDirectory(id,q);
    ensure(result!==null,404,'Directory not found');
    if(typeof result==='string'){
     res.writeHead(200,{...headers,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':`attachment; filename="pune-${id}.csv"`});
     return res.end(result);
    }
    return send(200,result);
   }
   if(method==='GET'&&resource==='health'&&!id)return send(200,{status:'ok',mode:'demo',moderationEnabled:enabled});
   if(method==='GET'&&resource==='methodology'&&!id)return send(200,{version:'demo-1',marketWeights,collegeWeights,juniorWeights,minimumCoverage:70,notice:'Demo observations are synthetic. The separate Pune directory uses published records. No real-world college rankings or career forecasts.'});
   if(method==='GET'&&['pathways','careers','colleges'].includes(resource)){
    const transform=resource==='careers'?career:resource==='colleges'?college:x=>x;
    if(id){const x=get(db,resource,id);ensure(x,404,'Record not found');if(!sub)return send(200,transform(x));if(resource==='colleges'&&sub==='reviews')return send(200,publicReviews(db,id));if(resource==='colleges'&&sub==='programs')return send(200,x.programs);if(resource==='careers'&&sub==='market')return send(200,{entryLpa:x.entryLpa,midLpa:x.midLpa,market:career(x).market,evidence:x.evidence});throw new ApiError(404,'Not found');}
    let rows=list(db,resource).map(transform);const query=(q.get('q')||'').toLowerCase().trim();const pathway=q.get('pathway');const stage=q.get('stage');const city=q.get('city');const maxFee=q.get('maxFee');
    rows=rows.filter(x=>(!query||[x.title,x.description,x.city,x.sector,...(x.skills||[])].filter(Boolean).join(' ').toLowerCase().includes(query))&&(!pathway||x.pathways?.includes(pathway))&&(!stage||x.stage===stage)&&(!city||x.city===city)&&(!maxFee||x.fee<=Number(maxFee)));
    const sort=q.get('sort');if(sort==='fee')rows.sort((a,b)=>a.fee-b.fee);else if(sort==='market')rows.sort((a,b)=>(b.market?.score??-1)-(a.market?.score??-1));else if(sort==='rating')rows.sort((a,b)=>(b.rating??-1)-(a.rating??-1));
    return send(200,rows);
   }
   if(method==='GET'&&resource==='programs'&&id&&!sub){const x=list(db,'colleges').flatMap(c=>c.programs.map(p=>({...p,college:c.slug}))).find(p=>p.id===id);ensure(x,404,'Program not found');return send(200,x);}
   if(method==='POST'&&resource==='comparisons'&&!id){const b=await body(req);ensure(['careers','colleges'].includes(b.type)&&Array.isArray(b.ids)&&b.ids.length>=2&&b.ids.length<=4&&new Set(b.ids).size===b.ids.length&&b.ids.every(x=>typeof x==='string'),400,'Select 2–4 unique records');const items=b.ids.map(s=>get(db,b.type,s));ensure(items.every(Boolean),404,'Record not found');return send(200,{items:items.map(b.type==='careers'?career:college),comparable:b.type==='careers'||new Set(items.map(x=>x.stage)).size===1,notice:'Synthetic data; do not use for educational decisions.'});}
   if(resource==='admin'){
    admin(req);
    if(method==='POST'&&id==='verifications'&&!sub){const b=await body(req);const c=get(db,'colleges',b.college);ensure(c&&c.programs.some(p=>p.id===b.program),400,'Select a valid demo program');const token=randomBytes(24).toString('hex'),v=randomUUID();db.prepare('INSERT INTO verifications(id,token_hash,college_slug,program_id,expires_at) VALUES (?,?,?,?,?)').run(v,sha(token),c.slug,b.program,Date.now()+7*86400000);audit('demo_verification_created',v);return send(201,{id:v,token,notice:'Fictional enrollment simulation only; expires in 7 days'});}
    if(method==='GET'&&id==='reviews'&&!sub)return send(200,db.prepare('SELECT r.id,r.rating,r.body,r.status,r.created_at,v.college_slug,v.program_id FROM reviews r JOIN verifications v ON v.id=r.verification_id ORDER BY r.created_at DESC').all());
    if(method==='PATCH'&&id==='reviews'&&sub){const b=await body(req);ensure(['published','rejected','hidden'].includes(b.status)&&typeof b.reason==='string'&&b.reason.trim().length>=3&&b.reason.length<=200,400,'Valid status and reason required');const r=db.prepare('SELECT r.id,v.revoked,v.expires_at FROM reviews r JOIN verifications v ON v.id=r.verification_id WHERE r.id=?').get(sub);ensure(r,404,'Review not found');ensure(b.status!=='published'||(!r.revoked&&r.expires_at>Date.now()),409,'Verification not active');db.exec('BEGIN');try{db.prepare('UPDATE reviews SET status=?,reason=?,moderated_at=? WHERE id=?').run(b.status,b.reason,new Date().toISOString(),sub);audit('demo_review_'+b.status,sub);db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}return send(200,{status:b.status});}
    if(method==='DELETE'&&id==='verifications'&&sub){const r=db.prepare('UPDATE verifications SET revoked=1 WHERE id=?').run(sub);ensure(r.changes,404,'Verification not found');audit('demo_verification_revoked',sub);return send(200,{revoked:true});}
   }
   if(method==='POST'&&resource==='reviews'&&!id){ensure(enabled,403,'Demo review workflow disabled');const b=await body(req);ensure(typeof b.token==='string'&&/^[a-f0-9]{48}$/.test(b.token),400,'Valid demo token required');const v=db.prepare('SELECT * FROM verifications WHERE token_hash=?').get(sha(b.token));ensure(v&&!v.revoked&&v.expires_at>Date.now(),403,'Verification not active');ensure(Number.isInteger(b.rating)&&b.rating>=1&&b.rating<=5&&typeof b.body==='string'&&b.body.trim().length>=20&&b.body.length<=500,400,'Rating 1–5 and fictional text 20–500 characters required');ensure(!db.prepare('SELECT id FROM reviews WHERE verification_id=?').get(v.id),409,'One review per demo verification');ensure(!/@|https?:\/\/|\b\d{7,}\b/i.test(b.body),400,'Do not include contact details or links');const reviewId=randomUUID();db.prepare('INSERT INTO reviews(id,verification_id,rating,body,created_at) VALUES (?,?,?,?,?)').run(reviewId,v.id,b.rating,b.body.trim(),new Date().toISOString());return send(201,{id:reviewId,status:'pending'});}
   throw new ApiError(404,'Not found');
  }catch(e){if(!res.headersSent)send(e.status||500,{error:{message:e.status?e.message:'Internal server error'}});else res.end();if(!e.status)console.error('Server error:',e.name);}
 });return {server,db};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){try{process.loadEnvFile('.env');}catch(e){if(e.code!=='ENOENT')throw e;}const {server,db}=createApp();const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||3000);server.listen(port,host,()=>console.log(`College Compass demo: http://${host}:${port}`));for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>server.close(()=>{db.close();process.exit(0);}));}
