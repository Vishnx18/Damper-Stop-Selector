import {readFileSync} from 'node:fs';
import {study} from './stop.js';
try {
  const settings=JSON.parse(readFileSync(process.argv[2]??new URL('../examples/startup.json',import.meta.url),'utf8'));
  console.log(JSON.stringify(study(settings),null,2));
} catch(error) {console.error(JSON.stringify({error:error.message}));process.exitCode=1;}
