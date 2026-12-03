import fs from 'node:fs';
const files=fs.readdirSync('reports/approved').filter(x=>x.endsWith('.json'));
const keys=['招聘动态','真实JD更新','能力变化','笔面试研究','应届指导','教研转化','来源核验'];
const reports=files.map(f=>{const r=JSON.parse(fs.readFileSync('reports/approved/'+f,'utf8').replace(/^\uFEFF/,''));if(r.status!=='approved'||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||f!==r.date+'.json'||!r.title||!keys.every(k=>typeof r.sections?.[k]==='string'&&r.sections[k].trim())||!r.sources?.length)throw Error('Invalid report '+f);for(const x of [...r.sources,...(r.jd||[])]){if(!/^https:\/\//.test(x.url)||!/^\d{4}-\d{2}-\d{2}$/.test(x.checkedAt))throw Error('Invalid source '+f)} return r;}).sort((a,b)=>b.date.localeCompare(a.date));
fs.writeFileSync('docs/reports/index.js','window.reports = '+JSON.stringify(reports,null,2)+';\n');
console.log('Approved reports:',reports.length);
