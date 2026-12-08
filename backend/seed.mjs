import {openDb,list} from './db.mjs';
const db=openDb();console.log(Object.fromEntries(['pathways','careers','colleges'].map(t=>[t,list(db,t).length])));db.close();
