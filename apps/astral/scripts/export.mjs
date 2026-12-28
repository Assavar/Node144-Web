// Copy the public files into a new directory without publishing or overwriting.
import {mkdir,cp,readdir} from 'node:fs/promises';
import {resolve,relative,isAbsolute} from 'node:path';
const target=resolve(process.argv[2]||'../astral-portable');
const diff=relative(resolve('.'),target);
if(!diff.startsWith('../')&&!diff.startsWith('..\\')&&!isAbsolute(diff))throw Error('Choose a new directory outside the project.');
await mkdir(target,{recursive:false});
for(const name of await readdir('public'))await cp(resolve('public',name),resolve(target,name),{recursive:true,errorOnExist:true,force:false});
console.log('Static copy ready.');
