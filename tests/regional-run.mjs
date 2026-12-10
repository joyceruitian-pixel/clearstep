import { cases } from './regional-cases.mjs';
import { writeFile } from 'node:fs/promises';
const phase = process.argv[2];
if (!['before','after'].includes(phase)) throw Error('Use before or after');
const results=[];
for (const [id,instructions] of cases) {
  try {
    const response=await fetch('http://localhost:3000/api/explain',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({instructions,gradeLevel:'grade-8'})});
    const data=await response.json();
    results.push({id,instructions,status:response.status,result:data.result??null,error:data.error??null});
    process.stdout.write(`${phase} ${id}: ${response.status} ${data.result?.responseType??data.error?.message}\n`);
  } catch(error) { results.push({id,instructions,error:String(error)}); process.stdout.write(`${phase} ${id}: ERROR ${error}\n`); }
}
await writeFile(`tests/regional-${phase}.json`,JSON.stringify(results,null,2)+'\n');
