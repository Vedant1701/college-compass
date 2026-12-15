import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createApp} from '../backend/server.mjs';
import {openDb} from '../backend/db.mjs';
import {puneDirectory} from '../backend/pune.mjs';
import {punePage} from '../frontend/pune.js';

const query = (key, filters = {}) => puneDirectory(key,new URLSearchParams(filters));

function all(key) {
  const {pages} = query(key);
  return Array.from({length:pages},(_,i)=>query(key,{page:i+1}).items).flat();
}

test('Pune snapshots have unique source IDs, no contact columns or demo metrics', () => {
  for (const [key,count,pattern] of [
    ['aishe',747,/^C-\d+$/],['sppu',617,/^[A-Z]{4}\d{6}$/],['engineering',78,/^\d{5}$/]
  ]) {
    const rows = all(key);
    assert.equal(rows.length,count);
    assert.equal(new Set(rows.map(r=>r.id)).size,count);
    for (const row of rows) {
      assert.match(row.id,pattern);
      assert.ok(row.name.trim());
      assert.doesNotMatch(JSON.stringify(row),/[【】†@]|\b(?:dummy|test) college\b/i);
      for (const field of ['fee','rating','placement','email','phone']) assert.ok(!(field in row));
    }
    assert.equal(query(key,{format:'csv'}).trim().split('\r\n').length,key==='engineering'?461:count+1);
  }
});

test('CET Cell institute totals exclude the separately coded T intake', () => {
  const codes = new Set();
  const rows = all('engineering');
  const courses = rows.flatMap(row=>row.programs);
  assert.equal(courses.length,460);
  assert.equal(courses.filter(p=>p.tCode).length,425);
  assert.equal(rows.reduce((total,r)=>total+r.intake,0),49738);
  for (const r of rows) {
    assert.equal(r.programs.reduce((sum,p)=>sum+p.intake,0),r.intake);
    assert.ok(r.sourceUrl.endsWith('='+r.id));
    for (const p of r.programs) {
      assert.ok(p.code.startsWith(r.id) && p.intake>0);
      if (p.tCode) {
        assert.equal(p.tCode.replace(/1([A-Z]*)T$/,'0$1'),p.code);
        assert.ok(p.tIntake>0);
      }
      for (const code of [p.code,p.tCode].filter(Boolean)) {
        assert.ok(!codes.has(code));
        codes.add(code);
      }
    }
  }
});

test('Directory search combines filters, handles out-of-range pages and matches course codes', () => {
  assert.equal(query('aishe',{q:'C-41431',type:'Autonomous College'}).items[0].id,'C-41431');
  assert.equal(query('sppu',{q:'fergusson',area:'Pune City',faculties:'Science'}).items[0].established,1885);
  assert.equal(query('sppu',{q:'fergusson',area:'Baramati'}).total,0);
  assert.equal(query('engineering',{q:'0614624531ET'}).items[0].id,'06146');
  assert.equal(query('engineering',{course:'Civil Engineering',q:'coep'}).total,1);
  assert.equal(query('aishe',{page:1e8}).items.length,3);
  assert.equal(query('sppu',{page:'bad'}).page,1);
});

test('HTTP endpoints export all matches, preserve codes and isolate demo data', async t => {
  const {server,db}=createApp({db:openDb(':memory:')});
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(async()=>{await new Promise(r=>server.close(r));db.close();});
  const get = path => fetch('http://127.0.0.1:'+server.address().port+path);
  assert.match((await get('/pune.js')).headers.get('content-type'),/javascript/);
  for (const path of ['/api/v1/pune/constructor','/api/v1/pune/sppu/reviews','/api/v1/colleges/C-41431','/data/pune/aishe.json']) {
    assert.equal((await get(path)).status,404);
  }
  const result=await (await get('/api/v1/pune/aishe?page=2')).json();
  assert.equal(result.items.length,12);
  assert.equal(result.page,2);
  const exportResult=await get('/api/v1/pune/engineering?q=06146&page=2&format=csv');
  assert.match(exportResult.headers.get('content-disposition'),/pune-engineering.csv/);
  const csv=await exportResult.text();
  assert.match(csv,/"0614624530E","Computer Engineering","120","0614624531ET","6"/);
  assert.doesNotMatch(csv,/COEP Technological University/);
});

test('Directory pages render filters, pagination, intake details and empty results', async () => {
  const ui = {
    api:path=>{const [route,q]=path.split('?'); return query(route.split('/')[1],new URLSearchParams(q));},
    esc:s=>String(s??'').replaceAll('<','&lt;'),head:()=>'Heading',pill:v=>v,
    opt:(v,label)=>label,empty:title=>title
  };
  const render=(key,q='')=>punePage(key,new URLSearchParams(q),ui);
  assert.match(await render('aishe'),/1–12 of 747/);
  assert.match(await render('sppu','area=Pune+City'),/area=Pune\+City.*page=2/);
  assert.match(await render('engineering','q=coep'),/1600619111T/);
  assert.match(await render('aishe','q=zzzunknown'),/No matches/);
});
