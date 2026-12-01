'use strict';
const MergeEngine=(()=>{
const spawn=(b,r=Math.random)=>{const free=b.map((v,i)=>v? -1:i).filter(i=>i>=0);if(!free.length)return -1;const i=free[Math.floor(r()*free.length)];b[i]=r()<.9?2:4;return i};
const create=(r=Math.random)=>{const b=Array(16).fill(0);spawn(b,r);spawn(b,r);return {b,score:0,moves:0,used:false,prev:null}};
const over=b=>b.every(Boolean)&&!b.some((v,i)=>(i%4!==3&&v===b[i+1])||(i<12&&v===b[i+4]));
function move(g,d,r=Math.random){if(!['left','right','up','down'].includes(d)||over(g.b))return null;const b=Array(16).fill(0),paths=[],merged=[];let score=g.score;for(let i=0;i<4;i++){const ids=Array.from({length:4},(_,j)=>d==='left'?i*4+j:d==='right'?i*4+3-j:d==='up'?j*4+i:(3-j)*4+i),src=ids.filter(k=>g.b[k]);let k=0;for(let j=0;j<src.length;j++){const a=src[j],to=ids[k++],v=g.b[a];paths.push({from:a,to,v});if(j+1<src.length&&g.b[src[j+1]]===v){paths.push({from:src[++j],to,v});b[to]=v*2;score+=v*2;merged.push(to)}else b[to]=v}}if(b.every((v,i)=>v===g.b[i]))return null;const added=spawn(b,r);return {game:{b,score,moves:g.moves+1,used:g.used,prev:g.used?null:{b:g.b.slice(),score:g.score,moves:g.moves}},paths,merged,added}};
const undo=g=>!g.used&&g.prev?{...g.prev,b:g.prev.b.slice(),used:true,prev:null}:null;
return {create,move,undo,over};})();
if(typeof module!=='undefined')module.exports=MergeEngine;
