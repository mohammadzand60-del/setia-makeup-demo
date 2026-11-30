import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const sharp=require(require.resolve('sharp',{paths:[require.resolve('next')]}));
const source=process.argv[2];
if(!source)throw new Error('Pass the generated-image source directory.');
const manifest={"serum":"exec-13c5452c-f342-4997-8571-8ad3ecc6d77e.png","lipstick":"exec-c16bf6e3-75e7-4075-b59b-25ac4fb7c584.png","cream":"exec-aa8e6252-7538-4f65-b186-dd8767445272.png","perfume":"exec-c8355ce9-b59e-4978-a726-5609732ebd53.png","mascara":"exec-353e5643-a0db-4b17-a93b-d91c86333e16.png","foundation":"exec-982c9bce-3399-4b82-9c68-f0e11248effe.png","tube":"exec-0d5eebbf-504c-4b08-9d01-1a99982a7303.png","cleanser":"exec-d2836e17-2789-4d49-8949-8775189a80b4.png","hero":"exec-7a2a1b25-29a1-47ba-bf86-d04a2dda8d85.png"};
fs.mkdirSync('assets/originals',{recursive:true});
fs.mkdirSync('public/images',{recursive:true});
for(const [name,file] of Object.entries(manifest)){
 const original=path.join('assets/originals',`${name}.png`);
 fs.copyFileSync(path.join(source,file),original);
 await sharp(original).resize({width:name==='hero'?1536:800,withoutEnlargement:true}).webp({quality:86}).toFile(`public/images/${name}.webp`);
}
console.log('Copied and optimized 9 original images.');
