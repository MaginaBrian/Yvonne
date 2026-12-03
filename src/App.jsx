import React,{useState,useEffect,useRef} from 'react';
import {PHOTOS,PLAYLIST,KEY} from './data.js';
import './styles.css';
const h=React.createElement;



function Reveal({children,cls=''}){
 const r=useRef(null),[on,setOn]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(e=>e[0].isIntersecting&&(setOn(true),o.disconnect()),{threshold:.12});o.observe(r.current);return()=>o.disconnect()},[]);
 return h('div',{ref:r,className:'rv '+cls+(on?' in':'')},children);
}
const go=id=>document.getElementById(id).scrollIntoView({behavior:'smooth'});

function Hero({onWish}){
 const ref=useRef(null);
 const mv=e=>{const b=ref.current.getBoundingClientRect(),t=e.touches?e.touches[0]:e;ref.current.style.setProperty('--mx',(t.clientX-b.left)+'px');ref.current.style.setProperty('--my',(t.clientY-b.top)+'px')};
 const word=(w,o)=>w.split('').map((c,i)=>h('span',{key:i,className:'ch',style:{animationDelay:(o+i*.06)+'s'}},c));
 return h('section',{ref,className:'hero',onMouseMove:mv,onTouchMove:mv},
  h('div',{className:'orb o1'}),h('div',{className:'orb o2'}),
  h('div',{className:'eyebrow'},'✦ a little museum made for you ✦'),
  h('h1',null,word('Happy Birthday',.2),h('b',null,word('Yvonne',1.1))),
  h('p',null,'Scroll slowly. Every room here holds something that reminds us how special you are.'),
  h('button',{className:'btn',onClick:onWish},'Make a wish 🎂'));
}

function Museum(){
 const [i,setI]=useState(0),[pause,setPause]=useState(false),[tick,setTick]=useState(0);
 useEffect(()=>{if(pause)return;setTick(0);const t=setInterval(()=>setTick(x=>x+1),50);return()=>clearInterval(t)},[i,pause]);
 useEffect(()=>{if(tick>=70&&!pause)setI(x=>(x+1)%PHOTOS.length)},[tick]);
 const p=PHOTOS[i],n=d=>setI((i+d+PHOTOS.length)%PHOTOS.length);
 const view=q=>q.src?h('img',{src:q.src,alt:q.title}):null;
 return h('section',{id:'museum'},
  h(Reveal,null,h('div',{className:'eyebrow'},'The Digital Museum'),h('h2',null,'Gallery of Yvonne'),h('p',{className:'sub'},'Moments, framed. Hover to pause the tour, or wander with the arrows and thumbnails.')),
  h(Reveal,null,
   h('div',{className:'frame',onMouseEnter:()=>setPause(true),onMouseLeave:()=>setPause(false)},
    h('div',{key:i,className:'ph',style:{background:`linear-gradient(135deg,hsl(${p.hue} 70% 62%),hsl(${p.hue+40} 80% 72%))`}},
     p.src?view(p):[h('div',{key:1,style:{fontSize:'3rem'}},'✦'),h('div',{key:2},'Photo '+(i+1)+' goes here')]),
    h('button',{className:'arr pv','aria-label':'Previous',onClick:()=>n(-1)},'‹'),
    h('button',{className:'arr nx','aria-label':'Next',onClick:()=>n(1)},'›')),
   h('div',{className:'plaque'},h('h3',null,p.title),h('span',null,p.note+'  ·  '+(i+1)+' / '+PHOTOS.length)),
   h('div',{className:'bar'},h('i',{style:{width:pause?'100%':Math.min(tick/70,1)*100+'%'}})),
   h('div',{className:'thumbs'},PHOTOS.map((q,k)=>h('button',{key:k,className:'th'+(k===i?' on':''),'aria-label':'Photo '+(k+1),onClick:()=>setI(k),
     style:{background:`linear-gradient(135deg,hsl(${q.hue} 70% 62%),hsl(${q.hue+40} 80% 72%))`}},q.src?h('img',{src:q.src,alt:''}):null)))));
}

function Playlist(){
 return h('section',{id:'playlist'},
  h(Reveal,null,h('div',{className:'eyebrow'},'Soundtrack'),h('h2',null,'La La Land'),h('p',{className:'sub'},'Yvonne’s playlist. Scan the code with Spotify, or tap the button to open it.')),
  h(Reveal,null,h('div',{className:'pcard'},
   h('img',{className:'scan',src:PLAYLIST.code,alt:'Spotify scan code for the La La Land playlist'}),
   h('div',{className:'pinfo'},h('h3',null,PLAYLIST.title),
    h('p',null,'In Spotify, tap Search, then the camera icon, and point it at the code. Or skip the scanning and press play right here.'),
    h('a',{className:'btn',href:PLAYLIST.url,target:'_blank',rel:'noopener noreferrer'},'▶ Open in Spotify')))));
}

const STAR=['#a78bfa','#f472b6','#c084fc','#fb7185','#f9a8d4','#8b5cf6'];
const hs=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)};
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmtD=t=>new Date(t).toLocaleDateString(undefined,{dateStyle:'long'});
const fmtS=t=>new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});

function Thoughts(){
 const [list,setList]=useState(()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}});
 const [text,setText]=useState(''),[fold,setFold]=useState(false),[fresh,setFresh]=useState(0),[pick,setPick]=useState(null),[shake,setShake]=useState(0),[date,setDate]=useState(''),[edit,setEdit]=useState(null),[draft,setDraft]=useState('');
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}},[list]);
 const drop=()=>{if(!text.trim()||fold)return;setFold(true);setTimeout(()=>{const id=Date.now();setList(l=>[{id,text:text.trim(),t:id},...l]);setText('');setFold(false);setFresh(id);setTimeout(()=>setFresh(0),1800)},900)};
 const tap=()=>{setShake(k=>k+1);if(!list.length)return;const pool=list.filter(x=>x.id!==pick),src=pool.length?pool:list;setPick(src[Math.floor(Math.random()*src.length)].id)};
 const save=id=>{if(draft.trim())setList(list.map(x=>x.id===id?{...x,text:draft.trim(),edited:true}:x));setEdit(null)};
 const del=id=>{setList(list.filter(x=>x.id!==id));if(pick===id)setPick(null)};
 const picked=list.find(x=>x.id===pick);
 const shown=date?list.filter(x=>dkey(x.t)===date):list;
 const n=list.length;
 const note=(x,tape)=>h('div',{key:x.id,className:'pw',style:{'--rot':((x.id%7)-3)*.8+'deg'}},
  h('span',{className:'tape'},tape),
  h('div',{className:'paper'},
   edit===x.id?h('textarea',{rows:4,value:draft,autoFocus:true,onChange:e=>setDraft(e.target.value)}):h('p',{className:'nt'},x.text),
   h('div',{className:'dt'},h('span',null,fmtD(x.t)+(x.edited?' · edited':''))),
   h('div',{className:'act'},edit===x.id?[h('button',{key:1,onClick:()=>save(x.id)},'Save'),h('button',{key:2,onClick:()=>setEdit(null)},'Cancel')]
    :[h('button',{key:1,onClick:()=>{setEdit(x.id);setDraft(x.text)}},'Edit'),h('button',{key:2,className:'del',onClick:()=>del(x.id)},'Delete')])));
 const stars=list.slice(0,40).map(x=>h('span',{key:x.id,className:'st'+(x.id===fresh?' fr':''),style:{left:(20+hs(x.id)*52)+'%',top:(55+hs(x.id*3)*34)+'%',fontSize:(16+hs(x.id*7)*10)+'px',color:STAR[x.id%6],'--r':(hs(x.id*5)*70-35)+'deg'}},'★'));
 return h('section',{id:'thoughts'},
  h(Reveal,null,h('div',{className:'eyebrow'},'Your Journal'),h('h2',null,'Yvonne’s Jar of Stars'),h('p',{className:'sub'},'Write a thought, fold it into a star and drop it in the jar. Tap the jar to let one drift back to you. Everything stays saved here, and you can edit or delete any note.')),
  h('div',{className:'jg'},
   h(Reveal,null,h('div',{className:'pw'+(fold?' fold':''),style:{'--rot':'-1.5deg'}},
    h('span',{className:'tape'},'add a memory'),
    h('div',{className:'paper'},
     h('textarea',{rows:5,maxLength:500,placeholder:'Write a thought, a happy memory, a wish…',value:text,onChange:e=>setText(e.target.value)}),
     h('div',{className:'dt'},h('span',null,fmtD(Date.now())),h('span',null,text.length+' / 500')),
     h('button',{className:'btn',style:{marginTop:14},disabled:!text.trim()||fold,onClick:drop},'drop it in the jar ✦')))),
   h(Reveal,null,h('div',null,
    h('button',{key:shake,className:'jarbox'+(shake?' wig':''),onClick:tap,'aria-label':'Tap the jar to receive a random memory'},
     h('svg',{viewBox:'0 0 200 270'},h('path',{className:'jar-o',d:'M58 38h84v12c30 12 34 36 34 58v128c0 24-12 32-32 32H56c-20 0-32-8-32-32V108c0-22 4-46 34-58z'}),h('rect',{className:'jar-o',x:46,y:8,width:108,height:30,rx:6}),h('path',{className:'jar-hl',d:'M42 124v100'})),
     stars),
    h('div',{className:'cap'},n?'tap the jar to receive a random memory':'the jar is waiting for its first star'),
    h('div',{className:'cap sm'},n+' star'+(n===1?'':'s')+' captured inside.')))),
  picked?h('div',{className:'big rise',key:picked.id+':'+shake},note(picked,'a memory from the jar'),h('div',{className:'cap'},'tap the jar for another ✦')):null,
  h(Reveal,null,h('div',{className:'eyebrow',style:{marginTop:64}},'Find memories by date'),
   h('div',{className:'pk'},h('input',{type:'date',value:date,onChange:e=>setDate(e.target.value),style:{maxWidth:220}}),date?h('button',{className:'btn',style:{padding:'10px 18px'},onClick:()=>setDate('')},'show all'):null)),
  shown.length?h('div',{className:'grid'},shown.map(x=>note(x,fmtS(x.t)))):h('div',{className:'empty'},n?'No memories on this day.':'Nothing here yet. Your first star belongs in the jar 💜'));
}

function App(){
 const [cf,setCf]=useState([]);
 const wish=()=>{const cols=['#8b5cf6','#f472b6','#c4b5fd','#fbcfe8','#a78bfa'];
  const ps=Array.from({length:60},(_,k)=>({id:Date.now()+k,l:Math.random()*100,d:Math.random()*.8,c:cols[k%5]}));
  setCf(c=>c.concat(ps));setTimeout(()=>setCf(c=>c.filter(x=>!ps.includes(x))),4000)};
 return h(React.Fragment,null,
  h('nav',null,h('span',{className:'logo'},'Yvonne'),h('div',{className:'links'},[['museum','Museum'],['playlist','Playlist'],['thoughts','Thoughts']].map(l=>h('button',{key:l[0],onClick:()=>go(l[0])},l[1])))),
  h(Hero,{onWish:wish}),h(Museum),h(Playlist),h(Thoughts),
  h('footer',null,'Made with love, for Yvonne 💜🌸'),
  cf.map(x=>h('span',{key:x.id,className:'cf',style:{left:x.l+'vw',background:x.c,animationDelay:x.d+'s'}})));
}

export default App;
