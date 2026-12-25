// Scratch (2026-12-25): upright copies of the paramecium and the new water flea for the M4-3 food card.
const s=require('sharp'),D='.tmp/sc8-1225/img2/';
(async()=>{
 const {data,info}=await s('public/assets/study/paramecium.webp').removeAlpha().raw().toBuffer({resolveWithObject:true});
 const W=info.width,H=info.height,N=W*H,bg=[data[0],data[1],data[2]],alpha=new Float32Array(N);
 for(let k=0;k<N;k++){let a=0;for(let c=0;c<3;c++){const v=data[k*3+c],b=bg[c];a=Math.max(a,v<b?(b-v)/b:(v-b)/(255-b));}alpha[k]=a;}
 // paper = what the image border reaches through faint pixels; everything enclosed by the cell wall stays opaque
 const out=new Uint8Array(N),q=[];const pass=k=>alpha[k]<0.2;
 for(let x=0;x<W;x++)for(const y of [0,H-1]){const k=y*W+x;if(pass(k)&&!out[k]){out[k]=1;q.push(k);}}
 for(let y=0;y<H;y++)for(const x of [0,W-1]){const k=y*W+x;if(pass(k)&&!out[k]){out[k]=1;q.push(k);}}
 while(q.length){const k=q.pop(),x=k%W,y=(k/W)|0;for(const n of [x>0?k-1:-1,x<W-1?k+1:-1,y>0?k-W:-1,y<H-1?k+W:-1])if(n>=0&&!out[n]&&pass(n)){out[n]=1;q.push(n);}}
 // only the largest enclosed region is the cell; small dark specks the fill could not reach go back to paper
 {const lab=new Int32Array(N);let best=0,bestN=0,id=0;for(let k0=0;k0<N;k0++){if(out[k0]||lab[k0])continue;id++;let n=0;const st=[k0];lab[k0]=id;
  while(st.length){const k=st.pop(),x=k%W,y=(k/W)|0;n++;for(const m of [x>0?k-1:-1,x<W-1?k+1:-1,y>0?k-W:-1,y<H-1?k+W:-1])if(m>=0&&!out[m]&&!lab[m]){lab[m]=id;st.push(m);}}
  if(n>bestN){bestN=n;best=id;}}for(let k=0;k<N;k++)if(!out[k]&&lab[k]!==best)out[k]=1;}
 // outside strokes survive only within cilia reach of the cell wall (drops paper specks), drawn in warm ink
 const dist=new Int16Array(N).fill(-1),f=[];for(let k=0;k<N;k++)if(!out[k]){dist[k]=0;f.push(k);}
 for(let h=0;h<f.length;h++){const k=f[h],x=k%W,y=(k/W)|0;if(dist[k]>=34)continue;for(const n of [x>0?k-1:-1,x<W-1?k+1:-1,y>0?k-W:-1,y<H-1?k+W:-1])if(n>=0&&dist[n]<0){dist[n]=dist[k]+1;f.push(n);}}
 const rgba=Buffer.alloc(N*4),ink=[112,96,72];
 for(let k=0;k<N;k++){const a=!out[k]?1:dist[k]<0?0:Math.min(1,Math.max(0,(alpha[k]-0.07)/0.4));
  for(let c=0;c<3;c++)rgba[k*4+c]=out[k]?ink[c]:data[k*3+c];rgba[k*4+3]=Math.round(a*255);}
 let opaque=0;for(let k=0;k<N;k++)if(!out[k])opaque++;console.log('inside share',(opaque/N).toFixed(3));
 const cut=await s(rgba,{raw:{width:W,height:H,channels:4}}).png().toBuffer();
 const r=await s(cut).rotate(50,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
 const t=await s(r).trim({threshold:10}).png().toBuffer({resolveWithObject:true});console.log('paramecium',t.info.width,t.info.height,(t.info.width/t.info.height).toFixed(2));
 await s(t.data).resize({height:460}).extend({top:8,bottom:8,left:8,right:8,background:{r:0,g:0,b:0,alpha:0}}).webp({quality:86,alphaQuality:90,effort:6}).toFile(D+'paramecium-upright.webp');
 const d=await s(D+'daphnia-gpt-1.png').rotate(52,{background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
 const dt=await s(d).trim({threshold:8}).png().toBuffer();
 await s(dt).resize({height:460}).extend({top:10,bottom:6,left:6,right:6,background:{r:0,g:0,b:0,alpha:0}}).webp({quality:86,alphaQuality:90,effort:6}).toFile(D+'daphnia-upright.webp');
 const [a,b]=await Promise.all(['paramecium-upright','daphnia-upright'].map(n=>s(D+n+'.webp').resize({height:400}).png().toBuffer({resolveWithObject:true})));
 await s({create:{width:a.info.width+b.info.width+60,height:420,channels:3,background:'#dcefed'}}).composite([{input:a.data,left:10,top:10,blend:'multiply'},{input:b.data,left:a.info.width+50,top:10,blend:'multiply'}]).png().toFile(D+'pair-check.png');
 for(const n of ['paramecium-upright','daphnia-upright']){const m=await s(D+n+'.webp').metadata();console.log(n,m.width,m.height,require('fs').statSync(D+n+'.webp').size);}
})();
