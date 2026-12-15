import {readFileSync} from 'node:fs';

const sources = {
  aishe: {
    title: 'College directory',
    publisher: 'Shishya · AISHE 2026–27',
    url: 'https://shishya.in/colleges/state/maharashtra/pune',
    description: 'Colleges and centres across universities. Shishya reports checking the AISHE directory on 21 October 2026.',
    filters: {university: 'University', management: 'Management', type: 'Institution type'}
  },
  sppu: {
    title: 'SPPU institutes',
    publisher: 'SPPU Board of Deans',
    url: 'https://bcud.unipune.ac.in/utilities/college_search/All_Colleges.aspx',
    description: 'Affiliated colleges, recognised institutes and research centres. Areas follow the university directory. Faculties describe fields of study.',
    filters: {area: 'Area', faculties: 'Faculty', type: 'Institution type'}
  },
  engineering: {
    title: 'Engineering intake',
    publisher: 'Maharashtra CET Cell · 2026–27',
    url: 'https://fe2026.mahacet.org/StaticPages/frmInstituteList?did=1884',
    description: 'First-year engineering and technology intake. T-suffix codes are listed separately. Check the CET Cell for current vacancies and eligibility.',
    filters: {course: 'Course', autonomy: 'Autonomy', management: 'Management'}
  }
};
const summary = 'https://fe2026.mahacet.org/StaticPages/frmInstituteSummary?InstituteCode=';
const asList = (row, key) => key === 'course'
  ? row.programs.map(p => p.name)
  : [row[key]].flat().filter(Boolean);
const normalize = value => value.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();

// Read only the three bundled snapshots. Never interpolate a request into a path.
const directories = new Map(Object.entries(sources).map(([key, source]) => {
  const rows = JSON.parse(readFileSync(new URL('../data/pune/'+key+'.json', import.meta.url),'utf8'));
  rows.sort((a,b) => a.name.localeCompare(b.name,'en-IN') || a.id.localeCompare(b.id));
  const filters = Object.entries(source.filters).map(([field, label]) => ({
    field, label, options: [...new Set(rows.flatMap(r => asList(r,field)))].sort()
  }));
  const records = rows.map(row => {
    const {programs = [], ...fields} = row;
    const search = normalize([...Object.values(fields), ...programs.flatMap(p => [p.code,p.tCode,p.name])].join(' '));
    if (key === 'engineering') row.sourceUrl = summary + row.id;
    return {row, search};
  });
  return [key, {records, meta: {...source, filters, key, count: rows.length, district: 'Pune', retrieved: '2026-12-15'}}];
}));

export function puneDirectory(key, params) {
  const directory = directories.get(key);
  if (!directory) return null;
  const {records, meta} = directory;
  const words = [...new Set(normalize((params.get('q') || '').slice(0,160)).split(' '))];
  const selected = meta.filters.map(({field}) => [field,params.get(field)]).filter(([,v]) => v);
  const matches = records.filter(({row,search}) =>
    words.every(word => search.includes(word)) &&
    selected.every(([field,value]) => asList(row,field).includes(value))
  ).map(item => item.row);
  if (params.get('format') === 'csv') return csv(matches, meta, records[0].row);
  const size = 12;
  const pages = Math.max(1,Math.ceil(matches.length / size));
  const page = Math.min(pages,Math.max(1,Math.trunc(Number(params.get('page'))) || 1));
  return {
    source: meta, total: matches.length, page, pages, size,
    items: matches.slice((page-1)*size,page*size)
  };
}

function csv(matches, meta, example) {
  const fields = Object.keys(example).filter(k => !['programs','sourceUrl'].includes(k));
  const courses = example.programs ? ['code','name','intake','tCode','tIntake'] : [];
  function cell(value) {
    const text = Array.isArray(value) ? value.join(' / ') : String(value ?? '');
    const safe = /^\s*[=+@-]/.test(text) ? "'"+text : text;
    return '"'+safe.replaceAll('"','""')+'"';
  }
  const lines = [[...fields,...courses.map(k=>'course_'+k),'district','source','retrieved']];
  for (const row of matches) {
    for (const course of row.programs || [{}]) {
      lines.push([...fields.map(k=>row[k]), ...courses.map(k=>course[k]),
        meta.district,row.sourceUrl || meta.url,meta.retrieved]);
    }
  }
  return '\uFEFF'+lines.map(line=>line.map(cell).join(',')).join('\r\n')+'\r\n';
}
