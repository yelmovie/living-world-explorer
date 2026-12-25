import {el} from './ui';
/** 2026-12-25: after the two paramecium photos the learner taps, on the two photos laid over each other, where it moved to.
 * Body ellipses measured once from public/assets/study/live/paramecium-00..20.webp (960×540, image moments of the body mask
 * against the median background): [centre x, centre y, semi-major, semi-minor, angle in degrees with y pointing down]. */
type Body=[number,number,number,number,number];
const BODY:Body[]=[[383,260,334,89,156.6],[392,258,326,88,155.7],[407,254,314,87,155.7],[419,250,306,86,155.2],[428,248,302,86,154.9],
 [438,244,301,86,155.4],[452,240,298,86,155.8],[463,237,297,86,155.9],[472,233,296,86,156.3],[478,231,296,86,156.9],[483,229,295,86,156.7],
 [497,225,291,87,156.9],[498,224,298,87,159.3],[500,224,298,87,159.2],[502,224,298,87,158.6],[502,223,299,87,157.5],[501,222,300,87,156.2],
 [502,220,302,87,155.6],[504,218,303,87,155.2],[505,217,304,87,155.4],[507,216,305,87,155.4]];
const W=960,H=540;
/** The photo shown for a moment (0–10): the same rounding the photo cards use. */
export const frameOf=(t:number)=>Math.max(0,Math.min(20,Math.round(t*2)));
const inside=([cx,cy,a,b,deg]:Body,x:number,y:number)=>{const t=deg*Math.PI/180,dx=x-cx,dy=y-cy,u=dx*Math.cos(t)+dy*Math.sin(t),v=-dx*Math.sin(t)+dy*Math.cos(t);return (u/a)**2+(v/b)**2<=1;};
/** Where the body is in the later photo but was not in the first one. */
export const movedSpot=(pins:number[],x:number,y:number)=>inside(BODY[frameOf(pins[1])],x,y)&&!inside(BODY[frameOf(pins[0])],x,y);
/** A tap counts when a moved spot lies within r photo pixels of it: a fingertip, not a pixel. */
export function movedHit(pins:number[],x:number,y:number,r:number){
 const step=Math.max(1,r/4);
 for(let dx=-r;dx<=r;dx+=step)for(let dy=-r;dy<=r;dy+=step)if(dx*dx+dy*dy<=r*r&&movedSpot(pins,x+dx,y+dy))return true;
 return false;
}
const half=([,,a,b,deg]:Body)=>{const t=deg*Math.PI/180,c=Math.cos(t)**2,s=Math.sin(t)**2;return [Math.sqrt(a*a*c+b*b*s),Math.sqrt(a*a*s+b*b*c)];};
/** The part of the photo that holds both bodies, widened to 16:9 so the overlay is as large as the panel allows. */
export function cropOf(pins:number[]){
 const bodies=[BODY[frameOf(pins[0])],BODY[frameOf(pins[1])]];
 let x0=W,y0=H,x1=0,y1=0;for(const b of bodies){const [hw,hh]=half(b);x0=Math.min(x0,b[0]-hw);x1=Math.max(x1,b[0]+hw);y0=Math.min(y0,b[1]-hh);y1=Math.max(y1,b[1]+hh);}
 let w=x1-x0+60,h=y1-y0+60;if(w/h<16/9)w=h*16/9;else h=w*9/16;w=Math.min(W,w);h=Math.min(H,h);
 const x=Math.max(0,Math.min(W-w,(x0+x1)/2-w/2)),y=Math.max(0,Math.min(H-h,(y0+y1)/2-h/2));
 return {x,y,w,h};
}
/** The moved spot nearest the later body's centre: kept on the picture as data-goal for the browser tests. */
function goal(pins:number[]){const b=BODY[frameOf(pins[1])];let best:[number,number]=[b[0],b[1]],bd=Infinity;for(let x=b[0]-320;x<=b[0]+320;x+=4)for(let y=b[1]-160;y<=b[1]+160;y+=4){const d=(x-b[0])**2+(y-b[1])**2;if(d<bd&&movedSpot(pins,x,y)){bd=d;best=[x,y];}}return best;}
const src=(f:number)=>`assets/study/live/paramecium-${String(f).padStart(2,'0')}.webp`;
export function trackCompare(pins:number[],hit:()=>void,miss:()=>void){
 const box=el('figure','track-compare'),canvas=el('canvas') as HTMLCanvasElement,c=cropOf(pins),first=BODY[frameOf(pins[0])];
 canvas.width=Math.round(c.w);canvas.height=Math.round(c.h);canvas.setAttribute('role','img');canvas.setAttribute('aria-label','처음 사진과 나중 사진을 겹친 모습. 점선은 처음 자리예요.');
 const [gx,gy]=goal(pins);canvas.dataset.goal=`${((gx-c.x)/c.w).toFixed(4)},${((gy-c.y)/c.h).toFixed(4)}`;
 const g=canvas.getContext('2d')!,later=new Image(),earlier=new Image();let loaded=0;
 const draw=()=>{if(++loaded<2)return;g.drawImage(later,c.x,c.y,c.w,c.h,0,0,c.w,c.h);g.globalAlpha=.45;g.drawImage(earlier,c.x,c.y,c.w,c.h,0,0,c.w,c.h);g.globalAlpha=1;
  g.setLineDash([14,10]);g.lineWidth=6;g.strokeStyle='#a4561f';g.beginPath();g.ellipse(first[0]-c.x,first[1]-c.y,first[2],first[3],first[4]*Math.PI/180,0,Math.PI*2);g.stroke();};
 later.onload=earlier.onload=draw;later.src=src(frameOf(pins[1]));earlier.src=src(frameOf(pins[0]));
 canvas.onclick=e=>{const b=canvas.getBoundingClientRect();if(!b.width)return;const k=c.w/b.width,x=c.x+(e.clientX-b.left)*k,y=c.y+(e.clientY-b.top)*k;
  // Fingertip tolerance: about 16 px on screen, as in the timeline games.
  if(movedHit(pins,x,y,16*k))hit();else miss();};
 box.append(canvas,el('figcaption','','점선은 처음 자리예요. 짚신벌레가 옮겨 간 곳을 눌러요.'));
 return box;
}
