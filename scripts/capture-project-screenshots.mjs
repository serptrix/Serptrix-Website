import fs from 'node:fs/promises';
import path from 'node:path';

const sites = [
  ['steelmart','https://steelmart.com.au/'],
  ['team-ecc','https://www.teamecc.com/'],
  ['fleurs-martello','https://fleursmartello.ca/'],
  ['robinson-powersports','https://www.robinsonpowersports.com/'],
  ['bijoux-eclore','https://www.bijouxeclore.com/'],
  ['clinique-cartier','https://cliniquedentairecartier.com/'],
  ['millat-sports','https://www.millatsports.com.pk/'],
  ['implementation-engineers','https://www.implementation.com/'],
  ['republic-powersports','https://www.republicpssanantonio.com/'],
];
const root = path.resolve('public/project-shots');
for (const mode of ['desktop','mobile']) await fs.mkdir(path.join(root, mode), {recursive:true});
const queue = sites.flatMap(([slug, site]) => [
  {slug, site, mode:'desktop', dims:'viewportWidth/1200/width/1200/crop/800'},
  {slug, site, mode:'mobile', dims:'viewportWidth/390/width/390/crop/800'},
]);
let next=0;
async function worker(){
  while(next<queue.length){
    const job=queue[next++];
    const url=`https://image.thum.io/get/${job.dims}/noanimate/${job.site}`;
    try{
      const response=await fetch(url,{signal:AbortSignal.timeout(90000)});
      const bytes=Buffer.from(await response.arrayBuffer());
      if(!response.ok || bytes.length<10000){console.log(`${job.mode}/${job.slug}: failed ${response.status}, ${bytes.length} bytes`);continue;}
      await fs.writeFile(path.join(root,job.mode,`${job.slug}.png`),bytes);
      console.log(`${job.mode}/${job.slug}: ${bytes.length} bytes`);
    }catch(error){console.log(`${job.mode}/${job.slug}: ${error.message}`)}
  }
}
await Promise.all(Array.from({length:4},worker));
