import fs from 'node:fs';
const root=new URL('../assets/remake-v1/',import.meta.url);
const files=[0,1].map(i=>fs.readFileSync(new URL(`loading-frame-${i}.gif`,root)));
const blocks=[Buffer.from('GIF89a'),Buffer.from(files[0].subarray(6,13))];blocks[1][4]&=0x70;
blocks.push(Buffer.from([0x21,0xff,11]),Buffer.from('NETSCAPE2.0'),Buffer.from([3,1,0,0,0]));
for(const file of files){
 const flags=file[10],colors=2**((flags&7)+1);let offset=13;const palette=(flags&128)?file.subarray(offset,offset+colors*3):null;if(palette)offset+=colors*3;
 while(offset<file.length){const marker=file[offset++];if(marker===0x3b)break;if(marker===0x21){offset++;while(file[offset])offset+=file[offset]+1;offset++;continue;}if(marker!==0x2c)throw Error('Invalid GIF');
  const desc=Buffer.from(file.subarray(offset,offset+9));offset+=9;let localPalette=palette;if(desc[8]&128){const n=3*2**((desc[8]&7)+1);localPalette=file.subarray(offset,offset+n);offset+=n;}else desc[8]=(desc[8]&0x78)|128|(flags&7);
  const start=offset++;while(file[offset])offset+=file[offset]+1;offset++;
  blocks.push(Buffer.from([0x21,0xf9,4,4,45,0,0,0,0x2c]),desc,localPalette,file.subarray(start,offset));
 }
}
blocks.push(Buffer.from([0x3b]));fs.writeFileSync(new URL('loading.gif',root),Buffer.concat(blocks));console.log('Wrote looping workshop GIF.');
