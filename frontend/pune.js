const directories = [
  ['aishe','College directory'],
  ['sppu','SPPU institutes'],
  ['engineering','Engineering intake']
];

export async function punePage(id = 'aishe', params, ui) {
  const {api,esc,head,opt,pill,empty} = ui;
  const key = directories.some(([k]) => k === id) ? id : 'aishe';
  const path = 'pune/' + key;
  params.delete('format');
  const {source,total,page,pages,size,items} = await api(path+'?'+params);
  const download = new URLSearchParams(params);
  download.delete('page');
  download.set('format','csv');
  const link = n => {
    const next = new URLSearchParams(params);
    next.set('page',n);
    return '#/'+path+'?'+esc(next.toString());
  };
  const external = (url, label) =>
    `<a class="source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
  function courses(row) {
    return `<details><summary>${row.programs.length} course codes · ${row.intake} seats</summary>
      <ul>${row.programs.map(p => `<li><strong>${esc(p.name)}</strong>
        <div>${esc(p.code)} · ${p.intake} seats</div>
        ${p.tCode ? `<div>${esc(p.tCode)} · ${p.tIntake} additional</div>` : ''}</li>`).join('')}</ul>
      ${external(row.sourceUrl,'CET Cell institute summary')}</details>`;
  }
  function card(row) {
    const facts = [
      ['University',row.university], ['Management',row.management],
      ['Area',row.area], ['Address',row.address], ['Faculties',row.faculties?.join(', ')],
      ['Established',row.established], ['Website on record',row.website],
      ['Minority status',row.minority], ['Admission',row.gender]
    ];
    return `<article class="card">
      <div class="inline">${pill(row.id,'teal')}${pill(row.type || row.autonomy || 'Type unlisted')}</div>
      <h2>${esc(row.name)}</h2>
      <dl>${facts.filter(([,value])=>value).map(([label,value]) =>
        `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>
      ${row.programs ? courses(row) : ''}
    </article>`;
  }
  return `<div class="wrap page-content pune">
    ${head('Maharashtra · Pune district','Pune colleges & institutes',
      'Search public records by name or code. Each directory covers a different set of institutions and some appear in more than one.')}
    <div class="inline" aria-label="Pune directories" role="group">
      ${directories.map(([k,label])=>`<a class="button ${k===key?'primary':'secondary'}"
        ${k===key?'aria-current="page"':''} href="#/pune/${k}">${label}</a>`).join('')}
      <a class="source" href="#/colleges">Demo campuses →</a>
    </div>
    <p class="directory-info">${esc(source.description)} ${external(source.url,source.publisher)}</p>
    <form id="filters" class="toolbar" data-type="${path}">
      <div class="field"><label for="q">Search</label>
        <input id="q" name="q" maxlength="160" value="${esc(params.get('q'))}" placeholder="${key==='engineering'?'Course, college or code':'Name or code'}"></div>
      ${source.filters.map(({field,label,options})=>`<div class="field">
        <label for="${field}">${esc(label)}</label><select name="${field}" id="${field}">
        ${opt('','All',params.get(field))}${options.map(v=>opt(v,v,params.get(field))).join('')}</select></div>`).join('')}
      <button class="button primary" type="submit">Search</button><a class="button secondary" href="#/${path}">Reset</a>
    </form>
    <div class="inline result-count" role="status">
      <strong>${total ? `${(page-1)*size+1}–${(page-1)*size+items.length} of ${total}` : '0'} matching records</strong>
      <span>· ${source.count} in this directory · Retrieved ${esc(source.retrieved)}</span>
      ${total?`<a class="source" href="/api/v1/${path}?${esc(download.toString())}" download>Download matches (CSV)</a>`:''}
    </div>
    ${total ? `<div class="grid">${items.map(card).join('')}</div>`
      : empty('No matches','Try fewer words or clear the filters.','#/'+path,'Reset filters')}
    ${pages>1 ? `<div class="inline pager">
      ${page>1?`<a class="button secondary" href="${link(page-1)}">← Previous</a>`:''}
      <span>Page ${page} of ${pages}</span>
      ${page<pages?`<a class="button secondary" href="${link(page+1)}">Next →</a>`:''}
    </div>` : ''}
    <p class="directory-info">Confirm courses, fees and admissions with the institution. Directory entries are excluded from simulated reviews and comparisons.</p>
  </div>`;
}
