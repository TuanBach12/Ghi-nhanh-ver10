'use strict';
const $=s=>document.querySelector(s),LS=localStorage;
const KEY='ghinhanh_v1',JK='ghinhanh_journal',PK='ghinhanh_prefs',TK='ghinhanh_theme',EK='ghinhanh_end';
const FK='gn_focus',AK='gn_ask',DK='gn_tot';
const jget=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v}catch{return d}};

/* ================= Giao diện đọc ================= */
const PAL={
  paper:{n:'Trắng giấy',dark:0,v:{bg:'#fbfaf7',fg:'#1f1f1d',mute:'#77746d',line:'#dedbd3',soft:'#efece5',card:'#ffffff',acc:'#1f1f1d',accfg:'#fbfaf7',sand:'#f1dfae',cap:'#5b433f'}},
  cream:{n:'Kem cổ điển',dark:0,v:{bg:'#f3ecdc',fg:'#34291f',mute:'#7a6c58',line:'#d6c9b0',soft:'#e8dec7',card:'#f8f2e4',acc:'#3b3226',accfg:'#f3ecdc',sand:'#efd9a0',cap:'#6b4f43'}},
  eink:{n:'Xám E-Ink',dark:0,v:{bg:'#dcdad6',fg:'#111111',mute:'#5d5c58',line:'#a9a7a1',soft:'#cbc9c3',card:'#e4e2de',acc:'#111111',accfg:'#dcdad6',sand:'#e6d6a8',cap:'#3a3836'}},
  night:{n:'Đen ban đêm',dark:1,v:{bg:'#121212',fg:'#ece9e2',mute:'#9a978f',line:'#34332f',soft:'#232220',card:'#1b1b1a',acc:'#ece9e2',accfg:'#121212',sand:'#d9bf86',cap:'#a58a82'}},
  pro:{n:'Pro sáng',dark:0,v:{bg:'#f3f5fa',fg:'#171f33',mute:'#667085',line:'#e1e6ef',soft:'#e9edf6',card:'#ffffff',acc:'#3451d1',accfg:'#ffffff',sand:'#dfe6ff',cap:'#475467'}},
  prod:{n:'Pro tối',dark:1,v:{bg:'#0e1320',fg:'#e7ebf5',mute:'#8d97ab',line:'#232b3f',soft:'#192038',card:'#141b2d',acc:'#6f8bff',accfg:'#0b1020',sand:'#2b3763',cap:'#9aa5bd'}},
  cute:{n:'Cute kem',dark:0,v:{bg:'#f6f0e4',fg:'#2b2522',mute:'#85796b',line:'#dccfb8',soft:'#ece2cf',card:'#fffaf0',acc:'#3a3534',accfg:'#fff8ec',sand:'#ecc47a',cap:'#d95b45',ink:'#2b2522',shd:'rgba(43,37,34,.85)'}},
  chill:{n:'Chill sáng',dark:0,v:{bg:'#e6f4fa',fg:'#17324d',mute:'#6b8aa0',line:'#c4e1ee',soft:'#d8edf6',card:'#f4fafd',acc:'#25aef3',accfg:'#ffffff',sand:'#ffe3a8',cap:'#ff8a3d',shd:'#ecd5c2',rim:'#ecd5c2',glass:'rgba(255,255,255,.66)'}},
  chilln:{n:'Chill đêm',dark:1,v:{bg:'#0b1527',fg:'#eaf2ff',mute:'#8ea3bf',line:'#2a3b58',soft:'#17263f',card:'#13213a',acc:'#2fb4f2',accfg:'#04203a',sand:'#2c4e6a',cap:'#ff9a3c',shd:'#060e1c',rim:'#e9d3c1',glass:'rgba(20,34,58,.78)'}},
  cuten:{n:'Cute tối',dark:1,v:{bg:'#26201e',fg:'#f6eddc',mute:'#a89b89',line:'#40362f',soft:'#332a26',card:'#302824',acc:'#f6eddc',accfg:'#26201e',sand:'#ecc47a',cap:'#e5806c',ink:'#f6eddc',shd:'rgba(0,0,0,.55)'}}
};
const FONTS={
  serif:{n:'Có chân (Serif)',f:"Georgia,'Iowan Old Style','Noto Serif',serif",s:1},
  sans:{n:'Không chân (Sans)',f:"-apple-system,system-ui,'Helvetica Neue',Arial,sans-serif",s:1},
  hand:{n:'Viết tay',f:"'Caveat','Bradley Hand','Segoe Print',cursive",s:1.18},
  callig:{n:'Thư pháp',f:"'Dancing Script','Snell Roundhand','Apple Chancery','Brush Script MT',cursive",s:1.05},
  type:{n:'Máy đánh chữ (Mono)',f:"'Courier Prime','Courier New',Courier,monospace",s:.92},
  pixel:{n:'Pixel',f:"'VT323','Courier New',monospace",s:1.3},
  pro:{n:'Pro (Be Vietnam Pro)',f:"'Be Vietnam Pro',-apple-system,system-ui,'Helvetica Neue',Arial,sans-serif",s:.95},
  chill:{n:'Chill (Quicksand)',f:"'Quicksand','Nunito',-apple-system,system-ui,sans-serif",s:1},
  cute:{n:'Cute (Space Mono)',f:"'Space Mono','Courier Prime','Courier New',monospace",s:.84}
};
const PRE={
  kindle:{n:'Kindle',skin:'classic',pal:'paper',font:'serif',size:19,weight:400,lh:1.75,pat:'plain',dens:'r'},
  xteink:{n:'Xteink',skin:'classic',pal:'eink',font:'sans',size:17,weight:400,lh:1.45,pat:'plain',dens:'s'},
  vintage:{n:'Sổ tay vintage',skin:'classic',pal:'cream',font:'hand',size:20,weight:400,lh:1.75,pat:'lined',dens:'s'},
  pixel:{n:'Pixel Retro',skin:'classic',pal:'night',font:'pixel',size:18,weight:400,lh:1.2,pat:'grid',dens:'s'},
  pro:{n:'Chuyên nghiệp',skin:'pro',pal:'pro',font:'pro',size:17,weight:400,lh:1.5,pat:'plain',dens:'s'},
  cute:{n:'Cute',skin:'cute',pal:'cute',font:'cute',size:19,weight:400,lh:1.55,pat:'plain',dens:'s'},
  chill:{n:'Chill',skin:'chill',pal:'chill',font:'chill',size:18,weight:500,lh:1.5,pat:'plain',dens:'s'},
  chilln:{n:'Chill đêm',skin:'chill',pal:'chilln',font:'chill',size:18,weight:500,lh:1.5,pat:'plain',dens:'s'}
};
const DEF={skin:'classic',pal:'cream',font:'serif',size:18,weight:400,lh:1.45,pat:'plain',dens:'s',quote:''};
const SKINS={
  classic:{n:'Sổ tay',skin:'classic',pal:'cream',font:'serif',size:18,weight:400,lh:1.45,pat:'plain',dens:'s'},
  pro:{n:'Chuyên nghiệp',skin:'pro',pal:'pro',font:'pro',size:17,weight:400,lh:1.5,pat:'plain',dens:'s'},
  cute:{n:'Cute',skin:'cute',pal:'cute',font:'cute',size:19,weight:400,lh:1.55,pat:'plain',dens:'s'},
  chill:{n:'Chill',skin:'chill',pal:'chill',font:'chill',size:18,weight:500,lh:1.5,pat:'plain',dens:'s'}
};
const LD={classic:['paper','night'],pro:['pro','prod'],cute:['cute','cuten'],chill:['chill','chilln']};
const DENS={c:'6px',s:'12px',r:'19px'};

let data=jget(KEY,[]),journal=jget(JK,{}),pf=Object.assign({},DEF,jget(PK,{}));
if(!Array.isArray(data))data=[];
if(!LS.getItem(PK)){
  const t=LS.getItem(TK);
  if(t)pf.pal={light:'paper',dark:'night',book:'eink',auto:(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'night':'cream'}[t]||'cream';
}
const saveD=()=>{LS.setItem(KEY,JSON.stringify(data));window.onSave&&window.onSave()};
const saveJ=()=>{LS.setItem(JK,JSON.stringify(journal));window.onSave&&window.onSave()};
const saveP=()=>{LS.setItem(PK,JSON.stringify(pf));window.onSave&&window.onSave()};

function applyPrefs(){
  const P=PAL[pf.pal]||PAL.cream,F=FONTS[pf.font]||FONTS.serif,r=document.documentElement.style;
  for(const k in P.v)r.setProperty('--'+k,P.v[k]);
  const fs=Math.round(pf.size*F.s);
  r.setProperty('--ff',F.f);r.setProperty('--fs',fs+'px');r.setProperty('--fw',pf.weight);r.setProperty('--lh',pf.lh);
  r.setProperty('--pad',DENS[pf.dens]||DENS.s);r.setProperty('--lhpx',Math.round(fs*pf.lh)+'px');
  r.colorScheme=P.dark?'dark':'light';
  document.documentElement.dataset.skin=pf.skin||'classic';
  document.documentElement.dataset.dark=P.dark?'1':'0';
  document.body.dataset.pat=pf.pat;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=P.v.bg;
}

/* ================= tiện ích ================= */
const h=(tag,a,...kids)=>{
  const e=document.createElement(tag);
  if(a)for(const k in a){const v=a[k];
    if(v==null||v===false)continue;
    if(k==='class')e.className=v;
    else if(k==='value'||k.startsWith('on'))e[k]=v;
    else e.setAttribute(k,v===true?'':v);
  }
  for(const c of kids.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:String(c));
  return e;
};
const P={
  book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  home:'<path d="M3.5 11L12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  journal:'<path d="M7 3.5h10.5a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H7zM7 3.5v17M10.5 8h5M10.5 11.5h5"/><path d="M4 7.5h3M4 12h3M4 16.5h3"/>',
  user:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
  todo:'<path d="M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 12.2l2.8 2.8L16 9.5"/>',
  tick:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  repeat:'<path d="M4 11a8 8 0 0 1 13.7-5.6L20 8M20 4v4h-4M20 13a8 8 0 0 1-13.7 5.6L4 16M4 20v-4h4"/>',
  hourglass:'<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4 3 5.5 4.5 8.5-1.5 3-4.5 4.5-4.5 8.5M16.5 3.5c0 4-3 5.5-4.5 8.5 1.5 3 4.5 4.5 4.5 8.5"/>',
  pencil:'<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19l-4 1zM14.5 6.5l3 3"/>',
  star:'<path d="M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6L2.5 9.5l6.6-.8z"/>',
  dots:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.2"/>',
  grip:'<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>',
  calendar:'<path d="M4 6.5h16v13H4zM4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  copy:'<path d="M8 8h11v11H8zM5 15V5h10"/>',
  trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4"/>',
  heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  leaf:'<path d="M5 19C5 10 10 5 19.5 4.5 19 14 14 19 5 19zM5 19L13 11"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',right:'<path d="M9 5l7 7-7 7"/>',
  play:'<path d="M8 5.5v13l11-6.5z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  bookmark:'<path d="M7 4h10v16l-5-3.5L7 20z"/>',
  cloud:'<path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z"/>',
  brush:'<path d="M4 20c2 0 3.5-1 3.5-3 0-1.5 1-2.5 2.5-2.5l1.5 1.5c0 1.5-1 2.5-2.5 2.5C7.5 18.5 6.5 20 4 20zM11 14.5L19.5 5a1.5 1.5 0 0 1 2 2L12.5 15.5"/>'
};
const ic=(n,s,fill)=>{
  const t=document.createElement('template');
  t.innerHTML='<svg viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';
  return t.content.firstChild;
};
const svgEl=(vb,body,cls)=>{const t=document.createElement('template');t.innerHTML='<svg viewBox="'+vb+'" aria-hidden="true">'+body+'</svg>';const e=t.content.firstChild;return cls?h('div',{class:cls},e):e};

const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const DAYN=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const dmy=k=>{const[y,m,d]=k.split('-');return d+'/'+m+'/'+y};
const dayName=k=>DAYN[new Date(k+'T12:00:00').getDay()];
const fold=s=>String(s).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fmt=ms=>{const sc=Math.max(0,Math.ceil(ms/1e3));return String(Math.floor(sc/60)).padStart(2,'0')+':'+String(sc%60).padStart(2,'0')};
const uid=()=>Date.now()*1000+Math.floor(Math.random()*1000);
const stats=()=>{const t=data.filter(i=>i.tab==='todo'),d=t.filter(i=>i.done).length;return{t:t.length,d,pct:t.length?Math.round(d/t.length*100):0}};
const prog=p=>h('div',{class:'prog'},h('i',{style:'width:'+p+'%'}));
let toastT=0;
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,1800)}

/* ================= tranh nét ================= */
const ry=(p,x)=>{for(let i=1;i<p.length;i++)if(x<=p[i][0]){const a=p[i-1],b=p[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return p[p.length-1][1]};
function scene(night){
  if(pf.skin==='chill')return chillScene(night||!!(PAL[pf.pal]&&PAL[pf.pal].dark));
  const sp=(x,y,r)=>'<path class="f3" d="M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'Z"/>';
  const dots=a=>a.map(p=>'<circle class="dt" cx="'+p[0]+'" cy="'+p[1]+'" r="1.3"/>').join('');
  const ring=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')"><ellipse rx="44" ry="11" transform="rotate(-20)"/><circle class="pf" r="22"/><path d="M-19 -7q19 7 38 0M-21 6q21 7 42 0" opacity=".6"/><path transform="rotate(-20)" d="M-44 0A44 11 0 0 0 44 0"/></g>';
  const moon=(x,y,k)=>'<path class="f2" transform="translate('+x+' '+y+') scale('+k+')" d="M-3 -15A17 17 0 1 0 3 15A16 16 0 0 1 -3 -15Z"/>';
  const cons=pts=>'<path d="M'+pts.map(p=>p.join(' ')).join('L')+'" stroke-dasharray="3 3" opacity=".7"/>'+pts.map(p=>'<circle class="f3" cx="'+p[0]+'" cy="'+p[1]+'" r="2"/>').join('');
  const shoot=(x,y,d)=>'<path d="M'+x+' '+y+'l'+(-44*d)+' 22M'+x+' '+(y+10)+'l'+(-26*d)+' 13M'+(x-10*d)+' '+(y-2)+'l'+(-22*d)+' 11"/><circle class="f3" cx="'+(x-44*d)+'" cy="'+(y+22)+'" r="3"/>';
  let s;
  if(!night){
    s='<path d="M-10 96Q200 -30 410 84" stroke-dasharray="2 5" opacity=".45"/>'+ring(112,62,1)
     +'<circle class="f4" cx="215" cy="34" r="9"/><path d="M207 37q8 4 16 0"/>'+moon(302,38,1)
     +sp(60,28,7)+sp(160,22,5)+sp(262,80,6)+sp(394,74,6)+shoot(398,8,1)
     +cons([[330,70],[352,58],[374,72],[366,94],[340,92]])
     +dots([[20,50],[44,84],[75,20],[130,16],[150,92],[186,60],[196,98],[240,22],[236,62],[280,92],[18,20],[210,76]])
     +'<path class="gl" d="M0 108H400" opacity=".35"/>';
  }else{
    s='<path d="M-10 90Q150 20 410 70" stroke-dasharray="2 5" opacity=".45"/>'+moon(228,54,1.9)+ring(92,74,.55)
     +sp(300,62,7)+sp(150,24,6)+sp(52,36,5)+sp(268,20,5)+sp(392,20,6)+shoot(60,6,-1)
     +cons([[336,40],[354,30],[374,42],[380,62],[358,72]])
     +dots([[20,70],[130,70],[176,96],[198,16],[320,96],[250,98],[110,30],[30,100],[392,92],[300,30]])
     +'<path class="gl" d="M0 108H400" opacity=".35"/>';
  }
  return svgEl('0 0 400 112',s,'scene');
}
function chillScene(night){
  const cloud=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')" fill="#fff"><circle cx="-14" cy="2" r="9"/><circle cx="0" cy="-4" r="12"/><circle cx="15" cy="1" r="10"/><rect x="-23" y="2" width="48" height="9" rx="4.5"/><circle cx="20" cy="-2" r="6" fill="#fde1e8"/></g>';
  const star=(x,y)=>'<path transform="translate('+x+' '+y+')" fill="#ff9a4a" d="M0-5L1.5-1.5H5L2.2.8 3 4.5 0 2.4-3 4.5-2.2.8-5-1.5h3.5Z"/>';
  let s='';
  if(night)s+='<rect width="400" height="140" fill="#06183d" opacity=".6"/>';
  s+='<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="3" opacity=".55"><path d="M16 126q14-7 28 0"/><path d="M350 118q16-8 32 0"/><path d="M210 12q10-5 20 0"/></g>'
   +'<g fill="none" stroke="#fff" opacity=".28" stroke-width="2"><ellipse cx="200" cy="92" rx="150" ry="46"/><ellipse cx="200" cy="92" rx="126" ry="40"/></g>'
   +'<ellipse cx="200" cy="96" rx="106" ry="34" fill="#f3d675"/><ellipse cx="200" cy="90" rx="92" ry="28" fill="#f8e394"/>'
   +'<ellipse cx="200" cy="94" rx="112" ry="38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="150 12 80 14 120 10" opacity=".95"/>'
   +'<rect x="92" y="82" width="4" height="12" fill="#b8774a"/><ellipse cx="94" cy="81" rx="11" ry="3.5" fill="#d79a63"/><rect x="91" y="72" width="6" height="8" rx="2" fill="#ffb15c"/><path d="M96 72l4-9" stroke="#e24a63" stroke-width="2"/>'
   +'<path d="M112 90l38-14 6 7-38 15z" fill="#f4eaea"/><path d="M150 76l9-14 6 4-9 17z" fill="#f4eaea"/><ellipse cx="134" cy="82" rx="8" ry="3.4" fill="#f28aa0"/>'
   +'<defs><clipPath id="cu"><path d="M138 58Q176 4 214 58Z"/></clipPath></defs><line x1="177" y1="34" x2="182" y2="98" stroke="#ece7e4" stroke-width="3" stroke-linecap="round"/>'
   +'<g clip-path="url(#cu)"><rect x="130" y="20" width="90" height="42" fill="#fff6f6"/><path d="M176 30L138 58H157ZM176 30L176 58H195Z" fill="#f2687f"/></g>'
   +'<path d="M236 92Q244 66 240 36" fill="none" stroke="#b8774a" stroke-width="6" stroke-linecap="round"/><g fill="#4fbf86"><ellipse cx="226" cy="34" rx="16" ry="6" transform="rotate(-25 226 34)"/><ellipse cx="256" cy="34" rx="16" ry="6" transform="rotate(25 256 34)"/><ellipse cx="228" cy="44" rx="15" ry="5.5" transform="rotate(25 228 44)"/><ellipse cx="254" cy="44" rx="15" ry="5.5" transform="rotate(-25 254 44)"/><ellipse cx="241" cy="26" rx="6" ry="14"/></g><circle cx="238" cy="40" r="3.4" fill="#8a5a36"/><circle cx="245" cy="41" r="3.4" fill="#8a5a36"/>'
   +star(150,104)+star(230,106)
   +'<path fill-rule="evenodd" fill="#f27d94" d="M96 124a24 10 0 1 0 48 0a24 10 0 1 0 -48 0ZM108 124a12 4.5 0 1 0 24 0a12 4.5 0 1 0 -24 0Z"/><path d="M102 121q8-5 18-5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>'
   +'<g transform="translate(312 108) rotate(-18)"><path d="M-24 0L-40-9-35 0-40 9Z" fill="#1d93dc"/><ellipse rx="27" ry="10.5" fill="#2aa8ee"/><ellipse cx="3" cy="5" rx="17" ry="4" fill="#b8e8ff"/><path d="M-4-9L5-21 10-8Z" fill="#1d93dc"/><path d="M22-3q8 0 10 3" fill="none" stroke="#1d93dc" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="-2.5" r="2" fill="#14324a"/></g>'
   +cloud(46,26,1)+cloud(352,30,.85);
  if(night)s+='<defs><radialGradient id="mg"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".4"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient></defs><circle cx="300" cy="24" r="44" fill="url(#mg)"/><path transform="translate(300 24)" fill="#ffe6a0" d="M-3-15A17 17 0 1 0 3 15A16 16 0 0 1-3-15Z"/>'+[[30,60],[84,12],[170,10],[120,40],[380,76],[262,12]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.5" fill="#fff"/>').join('');
  return svgEl('0 0 400 140',s,'scene');
}
function emptyArt(){
  return svgEl('0 0 180 100','<rect x="14" y="70" width="96" height="14" rx="2"/><rect x="22" y="56" width="84" height="14" rx="2"/><rect x="10" y="42" width="92" height="14" rx="2"/><path d="M20 77h80M30 63h70M18 49h74M0 88h180"/><path d="M120 56h38v14a16 16 0 0 1-16 16h-6a16 16 0 0 1-16-16z"/><path d="M158 60h6a6 6 0 0 1 0 12h-8M132 46c-4-6 4-8 0-14M146 46c-4-6 4-8 0-14"/>');
}
function hgMini(){
  const g='M172 130C164 192 214 232 246 256C214 280 164 322 172 382L340 382C348 322 298 280 266 256C298 232 348 192 340 130Z';
  return svgEl('0 0 512 512','<defs><clipPath id="hc"><path d="'+g+'"/></clipPath></defs><g clip-path="url(#hc)" stroke="none"><path d="M140 188Q256 206 372 188L372 266L140 266Z" fill="#e6c987"/><path d="M140 396L140 386Q256 312 372 386L372 396Z" fill="#e6c987"/><path d="M256 352L256 306" stroke="#6aa354" stroke-width="7" fill="none"/><path transform="translate(256 314)" d="M0 0C15-10 13-36 0-52C-13-36-15-10 0 0Z" fill="#7fbf63"/><path transform="translate(256 184) scale(92)" d="M0 .42C-.62 .02-.5-.5 0-.2C.5-.5 .62 .02 0 .42Z" fill="#e8685c"/></g><path d="'+g+'" stroke="currentColor" fill="none" stroke-width="12" stroke-linejoin="round" opacity=".6"/><rect x="150" y="96" width="212" height="36" rx="18" fill="#5b433f" stroke="none"/><rect x="150" y="380" width="212" height="36" rx="18" fill="#5b433f" stroke="none"/>');
}

/* ================= trạng thái ================= */
let scr='home',tab='todo',q='',searchOn=false,more=null,jd=dk(Date.now());
const PH={todo:'Việc cần làm… rồi Enter',idea:'Ý tưởng… rồi Enter',habit:'Thói quen mới (vd: Đọc sách)… rồi Enter'};
const TYPEN={todo:'Việc',idea:'Ý tưởng',habit:'Thói quen'};

/* ================= khung ================= */
function renderTop(){
  const cn=t=>data.filter(i=>i.tab===t&&(t!=='todo'||!i.done)).length;
  $('#top').replaceChildren(
    h('div',{class:'brand'},ic('book',32),h('div',null,h('h1',null,'Ghi nhanh'),h('small',null,cn('todo')+' việc · '+cn('idea')+' ý tưởng · '+cn('habit')+' thói quen'))),
    h('div',{class:'hb'},
      h('button',{class:'ico'+(searchOn?' on':''),'aria-label':'Tìm kiếm',onclick:toggleSearch},ic('search',24)),
      h('button',{class:'ico aa','aria-label':'Giao diện đọc',onclick:()=>openSheet('aa')},'Aa'),
      h('button',{class:'ico'+(scr==='me'?' on':''),'aria-label':'Cá nhân',onclick:()=>go('me')},ic('brush',24))));
}
function renderBar(){
  const nv=(k,i,l)=>h('button',{class:'nv'+(scr===k?' on':''),onclick:()=>go(k)},ic(i,24),l);
  $('#bar').replaceChildren(h('div',{class:'bar-in'},nv('home','home','Trang chủ'),nv('notes','book','Sổ ghi'),
    h('button',{class:'fabp','aria-label':'Ghi nhanh',onclick:()=>openSheet('add')},ic('plus',28)),
    nv('journal','journal','Sổ tay'),nv('me','user','Cá nhân')));
}
function go(s){scr=s;more=null;if(s!=='notes'&&searchOn)toggleSearch();render();scrollTo(0,0)}
function toggleSearch(){
  searchOn=!searchOn;$('#sb').hidden=!searchOn;
  if(searchOn){if(scr!=='notes'){scr='notes';if(tab==='timer')tab='todo'}$('#q').focus()}else{q='';$('#q').value=''}
  render();
}
$('#q').oninput=e=>{q=e.target.value.trim();render()};
function render(){
  renderTop();renderBar();
  $('#app').replaceChildren(scr==='home'?home():scr==='notes'?notesScr():scr==='journal'?journalScr():meScr());
  if(scr==='notes'&&tab==='timer')loop();
}

/* ================= Trang chủ (kiểu widget) ================= */
const QUOTES=['Kỷ luật hôm nay là tự do của ngày mai.','Làm chậm cũng được, miễn là không dừng lại.','Mỗi ngày một việc nhỏ, đủ làm nên việc lớn.','Viết ra là bước đầu của làm được.'];
function home(){
  const w=h('div',null,scene(false));
  const a=askBox();if(a)w.append(a);
  w.append(yearBar());
  if(new Date().getHours()>=18&&!journal[dk(Date.now())])
    w.append(h('button',{class:'card nudge',onclick:()=>{jd=dk(Date.now());go('journal')}},ic('journal',26),'Tối rồi. Viết sổ tay cuối ngày nhé?'));
  w.append(h('div',{class:'grid'},cardToday(),cardFocus(),cardHabit(),cardQuote()));
  return w;
}
function cardToday(){
  const st=stats(),td=dk(Date.now());
  const sc=i=>(i.due&&i.due<td?3:i.due===td?2:0)+(i.pin?1:0);
  const open=data.filter(i=>i.tab==='todo'&&!i.done).sort((a,b)=>sc(b)-sc(a)).slice(0,3);
  const ul=h('ul',{class:'tl'},open.map(it=>h('li',null,
    h('button',{class:'chk','aria-label':'Xong',onclick:e=>{e.stopPropagation();toggle(it)}}),h('span',null,it.text))));
  return h('div',{class:'card',onclick:()=>{tab='todo';go('notes')}},
    h('div',{class:'ct'},ic('trophy',22),'Hôm nay',h('span',{class:'r'},st.d+'/'+st.t)),
    h('div',{class:'pg'},prog(st.pct),h('small',null,st.pct+'%')),
    open.length?ul:h('div',{class:'mut',style:'margin-top:8px'},st.t?'Đã xong hết rồi 🎉':'Chạm để thêm việc đầu tiên'));
}
function cardFocus(){
  return h('div',{class:'card focus',onclick:()=>{tab='timer';go('notes')}},
    h('div',{style:'width:64px;height:64px;color:var(--fg)'},hgMini()),
    h('div',{class:'mut'},'Tập trung'),
    h('div',{class:'big',id:'hm'},end?fmt(end-Date.now()):fmt(TOT)),
    h('button',{class:'playb','aria-label':'Bắt đầu',onclick:e=>{e.stopPropagation();if(!end)startFocus();else{tab='timer';go('notes')}}},ic('play',22,1)));
}
function cardHabit(){
  const hb=data.filter(i=>i.tab==='habit').sort((a,b)=>b.id-a.id)[0];
  if(!hb)return h('div',{class:'card',onclick:()=>{tab='habit';go('notes')}},h('div',{class:'ct'},'Thói quen',h('span',{class:'r'},ic('leaf',22))),h('div',{class:'mut',style:'margin-top:8px'},'Chạm để thêm thói quen đầu tiên'));
  hb.days=hb.days||[];let n=0;const dots=h('div',{class:'mini'});
  for(let i=29;i>=0;i--){const k=dk(Date.now()-i*864e5),on=hb.days.includes(k);if(on)n++;
    dots.append(h('i',{class:(on?'on':'')+(i===0?' now':''),onclick:e=>{e.stopPropagation();hb.days=on?hb.days.filter(x=>x!==k):[...hb.days,k];saveD();render()}}))}
  return h('div',{class:'card',onclick:()=>{tab='habit';go('notes')}},
    h('div',{class:'ct'},'Thói quen',h('span',{class:'r'},ic('leaf',22))),
    h('div',{class:'mut'},hb.text),h('div',null,n+'/30 ngày'),dots);
}
function cardQuote(){
  const i=Math.floor(Date.now()/864e5)%QUOTES.length;
  const t=h('div',{class:'qt',contentEditable:'true',spellcheck:'false'},pf.quote||QUOTES[i]);
  t.onblur=()=>{const v=t.textContent.trim();pf.quote=v===QUOTES[i]?'':v;saveP();if(!v)render()};
  t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();t.blur()}};
  return h('div',{class:'card quote'},h('div',{class:'qm'},'“'),t,h('div',{class:'mut'},'Chạm để sửa câu nói'));
}

/* ================= Sổ ghi ================= */
const TABS=[['todo','Việc','todo'],['idea','Ý tưởng','bulb'],['habit','Thói quen','repeat'],['timer','Hẹn giờ','hourglass']];
function notesScr(){
  const w=h('div',null,scene(false));
  w.append(h('div',{class:'tabs'},TABS.map(t=>h('button',{class:'tabc'+(tab===t[0]?' on':''),onclick:()=>{tab=t[0];more=null;render()}},ic(t[2],26),t[1]))));
  if(tab==='timer'){w.append(timerScr());return w}
  if(tab==='todo'){w.append(viewSw());if(view!=='list'){w.append(({mx:mxView,day:dayView,cal:calView})[view]());return w}}
  const inp=h('input',{id:'inp',type:'text',placeholder:PH[tab],enterkeyhint:'done',autocomplete:'off',onkeydown:e=>{if(e.key==='Enter')add(tab,inp.value)}});
  w.append(h('div',{class:'addrow'},ic('pencil',22),inp,h('button',{class:'ico','aria-label':'Thêm',onclick:()=>add(tab,inp.value)},ic('plus',24))));
  const items=data.filter(i=>i.tab===tab&&(!q||fold(i.text).includes(fold(q))));
  const meta={todo:['todo','Việc cần làm'],idea:['bulb','Ý tưởng'],habit:['repeat','Thói quen']}[tab],st=stats();
  const open=items.filter(i=>!i.done),done=items.filter(i=>i.done);
  w.append(h('div',{class:'sh'},ic(meta[0],28),h('h2',null,meta[1]),h('span',{class:'cnt'},tab==='todo'?st.d+'/'+st.t:tab==='habit'?items.length:open.length+'/'+items.length)));
  if(tab==='todo')w.append(h('div',{class:'pg'},prog(st.pct),h('small',null,st.pct+'% hoàn thành')));
  const L=h('ul',{id:'list'});
  if(tab==='habit'){
    if(!items.length)L.append(emptyBox());
    items.sort((a,b)=>b.id-a.id).forEach(i=>L.append(habit(i)));
    w.append(L);return w;
  }
  const by=(a,b)=>!!b.pin-!!a.pin;
  open.sort(by);done.sort(by);
  if(!open.length)L.append(emptyBox());
  open.forEach(i=>L.append(row(i)));
  w.append(L);
  if(done.length)w.append(h('details',null,h('summary',null,'Đã xong ('+done.length+')'),h('ul',null,done.map(i=>row(i)))));
  return w;
}
function emptyBox(){
  const t=q?'Không thấy “'+q+'”':{todo:'Trống. Gõ việc đầu tiên đi ✍️',idea:'Chưa có ý tưởng nào 💡',habit:'Thêm thói quen đầu tiên, ví dụ: Đọc sách 📖'}[tab];
  return h('div',{class:'empty'},emptyArt(),h('div',null,t));
}
function add(type,v,ex){
  v=(v||'').trim();if(!v)return;
  data.unshift({id:uid(),text:v,done:false,tab:type,days:[],...ex});
  saveD();render();
  const i=$('#inp');if(i)i.focus();
}
function toggle(it){it.done=!it.done;if(it.done)it.doneAt=Date.now();else delete it.doneAt;saveD();render()}
function del(it){data=data.filter(x=>x!==it);more=null;saveD();render()}
function txt(it){
  const t=h('div',{class:'txt',contentEditable:'true'},it.text);
  t.onblur=()=>{const v=t.textContent.trim();if(!v){data=data.filter(x=>x!==it);saveD();render()}else{it.text=v;saveD()}};
  t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();t.blur()}};
  return t;
}
function drag(g,li){
  g.onpointerdown=e=>{
    e.preventDefault();g.setPointerCapture(e.pointerId);li.classList.add('drag');
    const L=li.parentNode;
    g.onpointermove=ev=>{
      for(const t of L.children){
        if(t===li||!t._it)continue;
        const r=t.getBoundingClientRect();
        if(ev.clientY>r.top&&ev.clientY<r.bottom){L.insertBefore(li,ev.clientY<r.top+r.height/2?t:t.nextSibling);break}
      }
    };
    g.onpointerup=g.onpointercancel=()=>{
      g.onpointermove=g.onpointerup=g.onpointercancel=null;
      const ord=[...L.children].filter(x=>x._it).map(x=>x._it);
      const ix=ord.map(x=>data.indexOf(x)).sort((a,b)=>a-b);
      ord.forEach((x,k)=>data[ix[k]]=x);
      saveD();render();
    };
  };
}
function row(it){
  const li=h('li',{class:it.done?'done':''});li._it=it;
  const mid=h('div',{class:'mid'},txt(it)),td=dk(Date.now());
  if(it.due){
    const late=it.due<td&&!it.done;
    mid.append(h('small',{class:'due'+(late?' late':'')},it.due===td?'Hôm nay':it.due===dk(Date.now()+864e5)?'Ngày mai':late?'Quá hạn · '+dmy(it.due):dmy(it.due)));
  }
  if(!it.done){const g=h('span',{class:'grip'},ic('grip',16));drag(g,li);li.append(g)}
  li.append(
    h('button',{class:'chk','aria-label':'Xong',onclick:()=>toggle(it)},it.done?ic('tick',16):null),mid,
    h('button',{class:'ico star'+(it.pin?' on':''),'aria-label':'Đánh dấu sao',onclick:()=>{it.pin=!it.pin;saveD();render()}},ic('star',22,it.pin)),
    h('button',{class:'ico','aria-label':'Thêm tùy chọn',onclick:()=>{more=more===it.id?null:it.id;render()}},ic('dots',22)));
  if(more===it.id){
    const acts=h('div',{class:'acts'});
    if(it.tab==='todo')acts.append(h('button',{class:'pill',onclick:()=>openItem(it)},ic('pencil',16),'Chi tiết'));
    if(it.tab==='todo'&&!it.done)acts.append(
      h('button',{class:'pill'+(it.due?' on':''),onclick:()=>{
        const t=dk(Date.now());
        if(!it.due||it.due<t)it.due=t;else if(it.due===t)it.due=dk(Date.now()+864e5);else delete it.due;
        saveD();render();
      }},ic('calendar',16),'Hạn chót'),
      h('button',{class:'pill',onclick:()=>focusOn(it)},ic('hourglass',16),'Làm ngay'));
    acts.append(
      h('button',{class:'pill',onclick:()=>{data.splice(data.indexOf(it)+1,0,{...it,id:uid(),done:false,pin:false});more=null;saveD();render()}},ic('copy',16),'Nhân bản'),
      h('button',{class:'pill',onclick:()=>del(it)},ic('trash',16),'Xóa'));
    li.append(acts);
  }
  return li;
}
function habit(hb){
  hb.days=hb.days||[];
  const li=h('li',{class:'hab'}),dots=h('div',{class:'dots'});
  let n=0;
  for(let i=29;i>=0;i--){
    const k=dk(Date.now()-i*864e5),on=hb.days.includes(k);if(on)n++;
    dots.append(h('button',{class:'dot'+(on?' on':'')+(i===0?' today':''),'aria-label':k,onclick:()=>{hb.days=on?hb.days.filter(x=>x!==k):[...hb.days,k];saveD();render()}}));
  }
  let s=0,i=hb.days.includes(dk(Date.now()))?0:1;
  while(hb.days.includes(dk(Date.now()-i*864e5))){s++;i++}
  li.append(h('div',{class:'top'},txt(hb),h('button',{class:'ico','aria-label':'Xóa',onclick:()=>del(hb)},ic('x',20))),dots,
    h('div',{class:'meta'},n+'/30 ngày ('+Math.round(n/30*100)+'%) · chuỗi '+s+' 🔥'));
  return li;
}

/* ================= Sổ tay cuối ngày ================= */
const QS=[['trophy','Hôm nay mình đã làm được điều gì?'],['heart','Điều gì khiến mình cảm thấy vui?'],['leaf','Ngày mai mình muốn làm tốt hơn điều gì?']];
function setJ(d,i,v){
  const j=journal[d]||(journal[d]=['','','']);j[i]=v;
  if(j.every(x=>!x.trim()))delete journal[d];
  saveJ();
}
function shiftDay(n){const d=new Date(jd+'T12:00:00');d.setDate(d.getDate()+n);jd=dk(d);render()}
function journalScr(){
  const today=dk(Date.now()),cur=journal[jd]||['','',''];
  const w=h('div',{class:'jr'});
  w.append(h('div',{class:'jhead'},h('div',{class:'jt'},'Sổ tay cuối ngày'),
    h('label',{class:'ico cbtn','aria-label':'Chọn ngày'},ic('calendar',28),h('input',{class:'dpick',type:'date',max:today,value:jd,onchange:e=>{if(e.target.value){jd=e.target.value;render()}}}))),
    scene(true),
    h('div',{class:'dnav'},
      h('button',{class:'ico','aria-label':'Hôm trước',onclick:()=>shiftDay(-1)},ic('left',22)),
      h('b',null,(jd===today?'Hôm nay · ':'')+dayName(jd)+', '+dmy(jd)),
      h('button',{class:'ico','aria-label':'Hôm sau',disabled:jd>=today,onclick:()=>shiftDay(1)},ic('right',22))));
  QS.forEach((qq,i)=>w.append(h('div',{class:'qcard'},
    h('div',{class:'qh'},ic(qq[0],28),h('div',null,qq[1])),
    h('textarea',{rows:'3',placeholder:'Viết vài dòng…',oninput:e=>setJ(jd,i,e.target.value),value:cur[i]||''}))));
  w.append(h('button',{class:'btn dark big jsave',onclick:()=>toast('Đã lưu sổ tay')},ic('tick',20),'Lưu sổ tay'));
  const days=Object.keys(journal).sort().reverse().slice(0,10);
  if(days.length){
    w.append(h('div',{class:'sh'},ic('book',24),h('h2',null,'Những ngày đã viết'),h('span',{class:'cnt'},Object.keys(journal).length)));
    days.forEach(d=>w.append(h('button',{class:'hist'+(d===jd?' on':''),onclick:()=>{jd=d;render();scrollTo(0,0)}},h('b',null,dmy(d).slice(0,5)),h('span',null,(journal[d].find(x=>x.trim())||'').trim()))));
  }
  return w;
}

/* ================= Cá nhân ================= */
function meScr(){
  const st=stats(),nd=Object.keys(journal).length;
  let streak=0,si=journal[dk(Date.now())]?0:1;while(journal[dk(Date.now()-si*864e5)]){streak++;si++}
  const w=h('div',{class:'me'});
  const stt=(a,b)=>h('div',{class:'st'},h('span',null,a),h('b',null,b));
  w.append(
    h('div',{class:'card'},h('div',{class:'ct'},ic('brush',22),'Giao diện'),
      h('div',{class:'mut'},(PAL[pf.pal]||PAL.cream).n+' · '+(FONTS[pf.font]||FONTS.serif).n+' · '+pf.size+' px'),
      h('div',{class:'row2'},h('button',{class:'btn dark',onclick:()=>openSheet('aa')},'Tùy chỉnh giao diện đọc'))),
    h('div',{class:'card'},h('div',{class:'ct'},ic('trophy',22),'Thống kê'),
      stt('Việc đã xong',st.d+'/'+st.t+' ('+st.pct+'%)'),
      stt('Ý tưởng',data.filter(i=>i.tab==='idea').length),
      stt('Thói quen',data.filter(i=>i.tab==='habit').length),
      stt('Ngày đã viết sổ tay',nd),
      stt('Chuỗi viết sổ tay',streak+' ngày')),
    h('div',{class:'card'},h('div',{class:'ct'},ic('bookmark',22),'Dữ liệu'),
      h('div',{class:'mut'},'Mọi thứ lưu ngay trên máy này và dùng được khi không có mạng. Nên sao lưu thỉnh thoảng.'),
      h('div',{class:'row2'},
        h('button',{class:'pill',onclick:()=>window.syncDialog&&window.syncDialog()},ic('cloud',18),h('span',{id:'syncLabel'},window.syncState?window.syncState():'Đồng bộ')),
        h('button',{class:'pill',onclick:exportData},ic('bookmark',18),'Sao lưu'),
        h('label',{class:'pill'},ic('cloud',18),'Khôi phục',h('input',{type:'file',accept:'.json',hidden:true,onchange:importData})),
        h('button',{class:'pill',onclick:()=>{const n=data.filter(i=>i.tab!=='habit'&&i.done).length;if(!n)return toast('Chưa có việc nào đã xong');if(confirm('Xóa '+n+' mục đã xong?')){data=data.filter(i=>i.tab==='habit'||!i.done);saveD();render()}}},ic('trash',18),'Xóa mục đã xong'))));
  return w;
}
function exportData(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify({v:2,items:data,journal,prefs:pf},null,2)],{type:'application/json'}));
  a.download='ghinhanh-'+new Date().toISOString().slice(0,10)+'.json';a.click();
}
function importData(e){
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{
    const d=JSON.parse(r.result);
    if(!confirm('Khôi phục sẽ thay thế dữ liệu hiện tại. Tiếp tục?'))return;
    if(Array.isArray(d))data=d;
    else if(d&&Array.isArray(d.items)){data=d.items;journal=d.journal||{};pf=Object.assign({},DEF,d.prefs||{})}
    else throw 0;
    saveD();saveJ();saveP();applyPrefs();render();toast('Đã khôi phục');
  }catch{alert('File không hợp lệ')}};
  r.readAsText(f);
}

/* ================= Sheet: Aa + thêm nhanh ================= */
let sh=null;
function openSheet(k){sh=k;$('#veil').className=k==='aa'?'lite':'';$('#veil').hidden=false;$('#sheet').hidden=false;drawSheet()}
function closeSheet(){sh=null;$('#veil').hidden=true;$('#sheet').hidden=true;$('#sheet').replaceChildren()}
$('#veil').onclick=closeSheet;
function setSkin(k){const{n,...p}=SKINS[k];Object.assign(pf,p);saveP();applyPrefs();render();drawSheet();if(typeof cv!=='undefined'&&cv&&cv.isConnected)draw()}
function setPf(k,v){pf[k]=v;saveP();applyPrefs();drawSheet();if(typeof cv!=='undefined'&&cv&&cv.isConnected)draw()}
function drawSheet(){
  const S=$('#sheet'),y=S.scrollTop;
  S.replaceChildren(sh==='aa'?aaSheet():sh==='item'?itemSheet():addSheet());
  S.scrollTop=y;
  const i=$('#qa');if(i)i.focus();
}
function seg(opts,cur,fn){return h('div',{class:'seg'},opts.map(o=>h('button',{class:cur===o[0]?'on':'',onclick:()=>fn(o[0])},o[2]?ic(o[2],16):null,o[1])))}
function aaSheet(){
  const sec=(t,el)=>h('div',{class:'sec'},h('div',{class:'sl'},t),el);
  const s=h('div');
  s.append(h('div',{class:'sh-h'},h('b',null,'Giao diện đọc'),h('button',{class:'ico','aria-label':'Đóng',onclick:closeSheet},ic('x',22))),
    h('div',{class:'pv'},h('div',{class:'pvt'},'Ghi nhanh'),h('div',null,'Hôm nay mình viết vài dòng, nhìn lại một ngày thật chậm.'),h('div',{class:'pvi'},h('span',{class:'chk on'},ic('tick',14)),'Việc mẫu đã xong')));
  s.append(sec('Hiển thị',seg([['paper','Sáng','sun'],['night','Tối','moon']],(PAL[pf.pal]||PAL.cream).dark?'night':'paper',v=>setPf('pal',LD[pf.skin||'classic'][v==='night'?1:0]))));
  s.append(sec('Phong cách',h('div',{class:'chips'},Object.keys(PRE).map(k=>h('button',{class:Object.entries(PRE[k]).every(([a,b])=>a==='n'||pf[a]===b)?'on':'',onclick:()=>{const{n,...p}=PRE[k];Object.assign(pf,p);saveP();applyPrefs();render();drawSheet()}},PRE[k].n)))));
  s.append(sec('Màu nền',h('div',{class:'sws'},Object.keys(PAL).map(k=>h('button',{class:'sw'+(pf.pal===k?' on':''),onclick:()=>setPf('pal',k)},h('i',{style:'background:'+PAL[k].v.bg+';border-color:'+PAL[k].v.fg},''),PAL[k].n)))));
  s.append(sec('Kiểu chữ',h('div',null,Object.keys(FONTS).map(k=>h('button',{class:'fnt'+(pf.font===k?' on':''),onclick:()=>setPf('font',k)},h('span',{class:'rd'}),h('span',{class:'n'},FONTS[k].n),h('span',{class:'s',style:'font-family:'+FONTS[k].f},'Ghi nhanh'))))));
  const lab=h('b',null,pf.size+' px');
  s.append(sec('Cỡ chữ',h('div',{class:'szr'},
    h('button',{onclick:()=>setPf('size',Math.max(12,pf.size-1))},'A−'),
    h('input',{type:'range',min:'12',max:'32',step:'1','aria-label':'Cỡ chữ',oninput:e=>{pf.size=+e.target.value;lab.textContent=pf.size+' px';saveP();applyPrefs()},value:String(pf.size)}),
    h('button',{onclick:()=>setPf('size',Math.min(32,pf.size+1))},'A+'),lab)));
  s.append(sec('Độ đậm chữ',seg([[300,'Mảnh'],[400,'Thường'],[600,'Đậm']],pf.weight,v=>setPf('weight',v))));
  s.append(sec('Khoảng cách dòng',seg([[1.2,'Hẹp'],[1.45,'Vừa'],[1.75,'Rộng']],pf.lh,v=>setPf('lh',v))));
  s.append(sec('Họa tiết nền',seg([['plain','Giấy trơn'],['lined','Kẻ ngang'],['dots','Chấm bi'],['grid','Ô vuông']],pf.pat,v=>setPf('pat',v))));
  s.append(sec('Mật độ hiển thị',seg([['c','Thu gọn'],['s','Tiêu chuẩn'],['r','Thoáng']],pf.dens,v=>setPf('dens',v))));
  s.append(sec('',h('button',{class:'pill',onclick:()=>{const qt=pf.quote;pf=Object.assign({},DEF,{quote:qt});saveP();applyPrefs();drawSheet()}},'Đặt lại mặc định')));
  return s;
}

/* ================= Hẹn giờ + đồng hồ cát ================= */
let TOT=+LS.getItem(DK)||25*60e3;
let cv=null,cx=null,end=+LS.getItem(EK)||0,raf=0,shakeOn=false,last=0,focus=LS.getItem(FK)||'';
if(end&&end<=Date.now()){if(focus)LS.setItem(AK,focus);end=0;LS.removeItem(EK)}
if(!end){focus='';LS.removeItem(FK)}
const fItem=()=>data.find(i=>String(i.id)===focus);
function askBox(){
  const a=data.find(i=>String(i.id)===LS.getItem(AK));
  if(!a){LS.removeItem(AK);return null}
  return h('div',{class:'card ask'},h('p',null,'Xong “'+a.text+'” chưa?'),
    h('button',{class:'btn dark',onclick:()=>{a.done=true;a.doneAt=Date.now();saveD();LS.removeItem(AK);render()}},'Xong rồi ✓'),
    h('button',{class:'btn',onclick:()=>{LS.removeItem(AK);render()}},'Chưa'));
}
function timerScr(){
  const w=h('div',{class:'timer'});
  const a=askBox();if(a)w.append(a);
  const f=fItem();
  cv=h('canvas',{id:'cv',width:'400',height:'560'});cx=cv.getContext('2d');
  w.append(h('div',{id:'ft'},f&&end?'🎯 '+f.text:''),cv,h('div',{id:'tm'},fmt(end?end-Date.now():TOT)),
    h('button',{id:'go',class:'btn dark big',onclick:()=>{if(end){stopRun();render();return}focus='';LS.removeItem(FK);start();enableShake();askNotify()}},end?null:ic('play',20,1),end?'Dừng':'Bắt đầu'));
  const pre=h('div',{class:'pre'});
  [['Pomodoro',25],['Ngắn',5],['Dài',50]].forEach(p=>pre.append(h('button',{class:TOT===p[1]*6e4?'on':'',disabled:!!end,onclick:()=>setDur(p[1])},p[0],h('span',null,p[1]+':00'))));
  pre.append(h('button',{class:'pp','aria-label':'Tự chọn số phút',disabled:!!end,onclick:()=>{const v=parseInt(prompt('Số phút (1–180):',Math.round(TOT/6e4)),10);if(v>=1&&v<=180)setDur(v)}},ic('plus',20)));
  w.append(pre,h('p',{class:'hint'},'Bấm bắt đầu một lần để bật chế độ lắc. Sau đó lắc điện thoại là hẹn giờ.'));
  return w;
}
function setDur(m){TOT=m*6e4;LS.setItem(DK,TOT);render()}
function askNotify(){if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}
function start(){end=Date.now()+TOT;LS.setItem(EK,end);render()}
function stopRun(){end=0;focus='';LS.removeItem(EK);LS.removeItem(FK)}
function startFocus(){tab='timer';scr='notes';focus='';LS.removeItem(FK);start();enableShake();askNotify()}
function focusOn(it){
  LS.removeItem(AK);scr='notes';tab='timer';more=null;
  focus=String(it.id);LS.setItem(FK,focus);
  start();enableShake();askNotify();
}
function finish(){
  const f=fItem();stopRun();if(f)LS.setItem(AK,f.id);
  try{const a=new AudioContext(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();o.stop(a.currentTime+.6)}catch{}
  if('Notification' in window&&Notification.permission==='granted'&&navigator.serviceWorker)
    navigator.serviceWorker.ready.then(r=>r.showNotification('Hết giờ ⏳',{body:f?'Xong việc “'+f.text+'” chưa? Mở app để đánh dấu.':'Nghỉ chút nhé!',icon:'icon-192.png'})).catch(()=>{});
  render();
}
setInterval(()=>{
  if(end&&Date.now()>=end)finish();
  const m=$('#hm');if(m&&end)m.textContent=fmt(end-Date.now());
},500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(end&&Date.now()>=end)finish();else if(scr==='notes'&&tab==='timer')loop()}});
async function enableShake(){
  if(shakeOn)return;
  try{
    if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')return;
    addEventListener('devicemotion',e=>{
      const a=e.accelerationIncludingGravity;if(!a)return;
      if(Math.abs(Math.hypot(a.x,a.y,a.z)-9.8)>18&&Date.now()-last>1500&&!end&&scr==='notes'&&tab==='timer'){last=Date.now();start()}
    });
    shakeOn=true;
  }catch{}
}
const onTimer=()=>scr==='notes'&&tab==='timer';
function loop(){cancelAnimationFrame(raf);const f=()=>{draw();if(end&&onTimer())raf=requestAnimationFrame(f)};f()}

const GL=62,GM=280,GB=498,MW=128,NW=11;
const hw=(u,top)=>{
  const uw=top?.78:.5;
  if(u<uw)return NW+(MW-NW)*Math.pow(Math.sin(u/uw*Math.PI/2),.62);
  const k=(u-uw)/(1-uw);return MW*(1-(top?.07:.12)*k*k);
};
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function glass(){
  const N=44;cx.beginPath();
  for(let i=0;i<=N;i++){const y=GL+(GM-GL)*i/N;cx[i?'lineTo':'moveTo'](200-hw((GM-y)/(GM-GL),1),y)}
  for(let i=1;i<=N;i++){const y=GM+(GB-GM)*i/N;cx.lineTo(200-hw((y-GM)/(GB-GM),0),y)}
  for(let i=N;i>=0;i--){const y=GM+(GB-GM)*i/N;cx.lineTo(200+hw((y-GM)/(GB-GM),0),y)}
  for(let i=N-1;i>=0;i--){const y=GL+(GM-GL)*i/N;cx.lineTo(200+hw((GM-y)/(GM-GL),1),y)}
  cx.closePath();
}
function rr(x,y,w,h2,r){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h2,r);else cx.rect(x,y,w,h2)}
function cap(y,col){
  const g=cx.createLinearGradient(0,y,0,y+34);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,.28)');
  rr(60,y,280,34,17);cx.fillStyle=col;cx.fill();cx.fillStyle=g;cx.fill();
  rr(76,y+6,248,8,4);cx.fillStyle='rgba(255,255,255,.2)';cx.fill();
}
function heartPath(){cx.beginPath();cx.moveTo(0,.42);cx.bezierCurveTo(-.62,.02,-.5,-.5,0,-.2);cx.bezierCurveTo(.5,-.5,.62,.02,0,.42);cx.closePath()}
function heart(x,y,S){
  cx.save();cx.translate(x,y);cx.scale(S,S);
  const g=cx.createLinearGradient(0,-.35,0,.42);g.addColorStop(0,'#f7907d');g.addColorStop(1,'#e0534b');
  heartPath();cx.fillStyle=g;cx.fill();
  cx.save();heartPath();cx.clip();cx.fillStyle='rgba(255,255,255,.28)';
  cx.beginPath();cx.ellipse(-.2,-.1,.13,.07,-.5,0,7);cx.fill();
  cx.beginPath();cx.ellipse(.17,.1,.09,.05,.4,0,7);cx.fill();cx.restore();
  cx.restore();
}
function leaf(x,y,t,ang,L,col){
  if(t<=0)return;L*=t;const w=L*.3;
  cx.save();cx.translate(x,y);cx.rotate(ang);
  cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(w,-L*.2,w*.9,-L*.72,0,-L);cx.bezierCurveTo(-w*.9,-L*.72,-w,-L*.2,0,0);
  cx.fillStyle=col;cx.fill();
  cx.beginPath();cx.moveTo(0,-L*.08);cx.lineTo(0,-L*.8);cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1.6;cx.stroke();
  cx.restore();
}
const SPK=Array.from({length:170},(_,i)=>{const r=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};return[60+r(1)*280,GL+r(2)*(GB-GL),.8+r(3)*1.4]});
function draw(){
  if(!cv||!cv.isConnected)return;
  const now=Date.now(),p=end?Math.min(1,(now-(end-TOT))/TOT):0,run=end&&p<1;
  const fg=getComputedStyle(document.body).color,sand=cssv('--sand'),capc=cssv('--cap');
  cx.clearRect(0,0,400,560);
  glass();cx.globalAlpha=.07;cx.fillStyle=fg;cx.fill();cx.globalAlpha=1;
  cx.save();glass();cx.clip();
  const yt=150+130*p,sy=x=>Math.min(GM+2,yt+16*(1-Math.min(1,Math.pow((x-200)/125,2))));
  const hh=92*p,Wm=70+62*p,base=12*Math.min(1,p*15);
  const my=x=>GB-base-hh*Math.max(0,1-Math.pow((x-200)/Wm,2));
  cx.fillStyle=sand;
  cx.beginPath();cx.moveTo(60,GM+2);for(let x=60;x<=340;x+=8)cx.lineTo(x,sy(x));cx.lineTo(340,GM+2);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(60,GB);for(let x=60;x<=340;x+=6)cx.lineTo(x,my(x));cx.lineTo(340,GB);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(150,120,60,.35)';cx.lineWidth=1.6;
  cx.beginPath();for(let x=60;x<=340;x+=8)cx[x>60?'lineTo':'moveTo'](x,sy(x));cx.stroke();
  if(p>0){cx.beginPath();for(let x=60;x<=340;x+=6)cx[x>60?'lineTo':'moveTo'](x,my(x));cx.stroke()}
  cx.fillStyle='rgba(150,120,60,.5)';
  for(const[x,y,r]of SPK){if((y>sy(x)+6&&y<GM)||(y>my(x)+6&&y>GM)){cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}}
  const bt=my(200);
  if(run&&bt-GM>16){cx.fillStyle=sand;cx.fillRect(198,GM-4,4,bt-GM+4);cx.fillStyle='rgba(150,120,60,.5)';
    for(let k=0;k<9;k++){const y=GM+((now*.16+k*(bt-GM)/9)%(bt-GM));cx.beginPath();cx.arc(200+Math.sin(k*2.3)*2.5,y,1.8,0,7);cx.fill()}}
  if(p<.97){const S=124*(1-.78*p);heart(200,yt+16-S*.2,S)}
  if(p>0){
    const st=bt-44*p,g=t=>Math.max(0,Math.min(1,t));
    cx.strokeStyle='#6aa354';cx.lineWidth=4.5;cx.lineCap='round';cx.beginPath();cx.moveTo(200,bt+2);cx.lineTo(200,st);cx.stroke();
    leaf(200,st+10,g((p-.30)*3),-.95,58,'#5fa24a');
    leaf(200,st+10,g((p-.45)*3),.95,58,'#5fa24a');
    leaf(200,st+4,g((p-.12)*3),0,72,'#7fbf63');
  }
  cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=7;cx.lineCap='round';
  cx.beginPath();for(let i=0;i<=20;i++){const u=.42+.4*i/20,y=GL+(GM-GL)*(1-u);cx[i?'lineTo':'moveTo'](200-hw(u,1)+16,y)}cx.stroke();
  cx.beginPath();for(let i=0;i<=20;i++){const u=.25+.5*i/20,y=GM+(GB-GM)*u;cx[i?'lineTo':'moveTo'](200-hw(u,0)+16,y)}cx.stroke();
  cx.restore();
  cx.lineJoin='round';cx.strokeStyle=fg;
  glass();cx.lineWidth=3;cx.globalAlpha=.4;cx.stroke();
  cx.save();cx.translate(1.5,-1);glass();cx.lineWidth=1.5;cx.globalAlpha=.22;cx.stroke();cx.restore();
  cx.globalAlpha=1;
  cap(30,capc);cap(GB-4,capc);
  const tm=$('#tm');if(tm)tm.textContent=fmt(end?end-now:TOT);
}


/* ================= ver6: ma trận · ngày · lịch · đếm ngược năm ================= */
Object.assign(P,{
  flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .2 1.2.8 2 1.6 2.2C10.4 8 10.5 5.5 12 3z"/>',
  bolt:'<path d="M13 3L5.5 13.5H11L10 21l7.5-10.5H12z"/>',
  lines:'<path d="M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01" stroke-width="2.4"/>'
});
const QD=[['ug','Quan trọng & Gấp','flame'],['im','Quan trọng','calendar'],['ur','Gấp','bolt'],['lt','Để sau','lines']];
const qOf=it=>QD.some(x=>x[0]===it.q)?it.q:'lt';
let view=LS.getItem('gn_view')||'list',showDone=LS.getItem('gn_sd')==='1',addCtx={},curIt=null,cm=null,sel=dk(Date.now()),dragEnd=0,dragging=false;
const setView=v=>{view=v;LS.setItem('gn_view',v);more=null;render()};
const todos=()=>data.filter(i=>i.tab==='todo'&&(showDone||!i.done)&&(!q||fold(i.text).includes(fold(q))));
const dl=it=>{const td=dk(Date.now());return it.due===td?'Hôm nay':it.due===dk(Date.now()+864e5)?'Ngày mai':it.due<td?'Quá hạn · '+dmy(it.due).slice(0,5):dmy(it.due).slice(0,5)};
const openItem=it=>{curIt=it;openSheet('item')};

/* 4. Đếm ngược hết năm */
function yearBar(){
  const n=new Date(),y=n.getFullYear(),a=new Date(y,0,1),b=new Date(y+1,0,1),p=Math.min(100,Math.floor((n-a)/(b-a)*100)),left=Math.ceil((b-n)/864e5);
  return h('div',{class:'card yr'},h('div',{class:'yt'},h('b',null,y),h('b',null,p+'%')),prog(p),
    h('div',{class:'ys'},h('span',null,p+'% năm đã trôi qua'),h('span',null,'còn '+left+' ngày')));
}

/* chuyển kiểu xem trong tab Việc */
function viewSw(){
  const w=h('div',{class:'vsw'},seg([['list','Danh sách'],['mx','Ma trận'],['day','Ngày'],['cal','Lịch']],view,setView));
  if(view!=='list')w.append(h('button',{class:'pill'+(showDone?' on':''),onclick:()=>{showDone=!showDone;LS.setItem('gn_sd',showDone?'1':'0');render()}},ic('tick',16),'Hiện việc đã xong'));
  return w;
}

/* 1. Ma trận + kéo thả + thùng xóa */
function mxView(){
  const items=todos(),w=h('div',{class:'mx'});
  QD.forEach(x=>{
    const L=items.filter(i=>qOf(i)===x[0]).sort((a,b)=>(!!b.pin-!!a.pin)||(!!a.done-!!b.done));
    const box=h('div',{class:'quad q-'+x[0]});box.dataset.q=x[0];
    box.append(h('div',{class:'qhd'},h('span',{class:'qic'},ic(x[2],18)),h('b',null,x[1]),h('span',{class:'cnt'},L.filter(i=>!i.done).length),
      h('button',{class:'ico qp','aria-label':'Thêm vào '+x[1],onclick:()=>{addCtx={q:x[0]};openSheet('add')}},ic('plus',20))));
    L.forEach(it=>box.append(mcard(it)));
    w.append(box);
  });
  return w;
}
function mcard(it){
  const el=h('div',{class:'mcard'+(it.done?' done':'')},
    h('button',{class:'cc','aria-label':'Xong',onclick:e=>{e.stopPropagation();toggle(it)}},it.done?ic('tick',14):null),
    h('div',{class:'mt'},h('span',{class:'mtx'},(it.pin?'★ ':'')+it.text),it.due?h('small',{class:'due'+(it.due<dk(Date.now())&&!it.done?' late':'')},dl(it)):null));
  el.onclick=()=>{if(Date.now()-dragEnd<500)return;openItem(it)};
  dragCard(el,it);return el;
}
document.addEventListener('touchmove',e=>{if(dragging)e.preventDefault()},{passive:false});
let dragCancel=null;
function dragCard(el,it){
  let tm=0,sx=0,sy=0,pid=-1,gh=null,tr=null;
  const hit=(x,y)=>{const t=document.elementFromPoint(x,y);return t&&(t.closest('#trash')||t.closest('.quad'))};
  const clr=()=>document.querySelectorAll('.over').forEach(n=>n.classList.remove('over'));
  const place=(x,y)=>{gh.style.transform='translate('+(x-80)+'px,'+(y-24)+'px) rotate(-3deg)'};
  const esc=e=>{if(e.key==='Escape')end()};
  /* kết thúc mọi trạng thái: gỡ listener, xóa thẻ ma + hộp xóa, mở lại cuộn trang */
  const end=()=>{
    clearTimeout(tm);
    removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',end);removeEventListener('blur',end);
    document.removeEventListener('visibilitychange',end);removeEventListener('keydown',esc);
    if(dragCancel===end)dragCancel=null;
    if(dragging){dragging=false;dragEnd=Date.now();document.body.classList.remove('dragging');gh&&gh.remove();tr&&tr.remove();gh=tr=null;el.classList.remove('lift');clr()}
  };
  const begin=(x,y)=>{
    clearTimeout(tm);if(dragging)return;
    dragging=true;document.body.classList.add('dragging');el.classList.add('lift');
    gh=h('div',{class:'ghost q-'+qOf(it)},it.text);document.body.append(gh);place(x,y);
    tr=h('div',{id:'trash'},ic('trash',24),'Thả vào đây để xoá');document.body.append(tr);
    if(navigator.vibrate)navigator.vibrate(15);
  };
  const drop=e=>{
    const t=hit(e.clientX,e.clientY);end();
    if(t&&t.id==='trash'){del(it);toast('Đã xóa')}
    else if(t&&t.dataset.q&&t.dataset.q!==qOf(it)){it.q=t.dataset.q;saveD();render();toast('Đã chuyển sang “'+QD.find(x=>x[0]===it.q)[1]+'”')}
  };
  const mv=e=>{
    if(e.pointerId!==pid)return;
    if(!dragging){
      if(Math.hypot(e.clientX-sx,e.clientY-sy)>(e.pointerType==='mouse'?5:9)){if(e.pointerType==='mouse')begin(e.clientX,e.clientY);else end()}
      return;
    }
    if(e.pointerType==='mouse'&&e.buttons===0)return drop(e); /* lỡ mất sự kiện nhả chuột */
    place(e.clientX,e.clientY);clr();const t=hit(e.clientX,e.clientY);if(t)t.classList.add('over');
  };
  const up=e=>{if(e.pointerId!==pid)return;if(dragging)drop(e);else end()};
  el.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.target.closest('.cc')||(e.pointerType==='mouse'&&e.button))return;
    if(dragCancel)dragCancel();
    sx=e.clientX;sy=e.clientY;pid=e.pointerId;
    addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',end);addEventListener('blur',end);
    document.addEventListener('visibilitychange',end);addEventListener('keydown',esc);
    dragCancel=end;tm=setTimeout(()=>begin(sx,sy),380);
  });
  el.oncontextmenu=e=>e.preventDefault();
}
document.addEventListener('touchend',e=>{if(dragging&&!e.touches.length&&dragCancel)setTimeout(()=>dragging&&dragCancel&&dragCancel(),60)});

/* 2. Theo ngày: hôm nay, ngày mai, ngày mốt... */
const vrow=(it,showDate)=>{
  const r=h('div',{class:'vrow q-'+qOf(it)+(it.done?' done':'')},
    h('button',{class:'cc','aria-label':'Xong',onclick:e=>{e.stopPropagation();toggle(it)}},it.done?ic('tick',14):null),
    h('span',{class:'vt'},(it.pin?'★ ':'')+it.text),
    showDate&&it.due?h('small',{class:'due'+(it.due<dk(Date.now())&&!it.done?' late':'')},dl(it)):null,h('i',{class:'qd'}));
  r.onclick=()=>openItem(it);return r;
};
function dayView(){
  const all=todos(),open=all.filter(i=>!i.done),td=dk(Date.now()),w=h('div');
  const sec=(title,list,ctx,always,sd)=>{
    if(!list.length&&!always)return;
    const s=h('div',{class:'dsec'},h('div',{class:'dh'},h('b',null,title),h('span',{class:'cnt'},list.filter(i=>!i.done).length),
      ctx?h('button',{class:'ico','aria-label':'Thêm',onclick:()=>{addCtx=ctx;openSheet('add')}},ic('plus',20)):null));
    list.forEach(it=>s.append(vrow(it,sd)));w.append(s);
  };
  sec('Quá hạn',open.filter(i=>i.due&&i.due<td),null,false,true);
  const names=['Hôm nay','Ngày mai','Ngày mốt'];
  for(let n=0;n<7;n++){
    const d=dk(Date.now()+n*864e5);
    sec(n<3?names[n]:dayName(d)+', '+dmy(d).slice(0,5),open.filter(i=>i.due===d),{due:d},n<3);
  }
  sec('Xa hơn',open.filter(i=>i.due&&i.due>dk(Date.now()+6*864e5)),null,false,true);
  sec('Chưa có ngày',open.filter(i=>!i.due),{q:'lt'},false);
  if(showDone)sec('Đã xong',all.filter(i=>i.done),null,false,true);
  return w;
}

/* 3. Lịch tháng/năm (chỉ cần ngày) */
function calView(){
  const now=new Date();cm=cm||{y:now.getFullYear(),m:now.getMonth()};
  const td=dk(Date.now()),items=todos().filter(i=>i.due);
  const lead=(new Date(cm.y,cm.m,1).getDay()+6)%7,dim=new Date(cm.y,cm.m+1,0).getDate();
  const nav=n=>{const d=new Date(cm.y,cm.m+n,1);cm={y:d.getFullYear(),m:d.getMonth()};render()};
  const w=h('div',{class:'cal'}),g=h('div',{class:'cg'});
  w.append(h('div',{class:'dnav'},h('button',{class:'ico','aria-label':'Tháng trước',onclick:()=>nav(-1)},ic('left',22)),h('b',null,'Tháng '+(cm.m+1)+' năm '+cm.y),h('button',{class:'ico','aria-label':'Tháng sau',onclick:()=>nav(1)},ic('right',22))));
  ['T2','T3','T4','T5','T6','T7','CN'].forEach(n=>g.append(h('div',{class:'cw'},n)));
  for(let i=0;i<lead;i++)g.append(h('div'));
  for(let d=1;d<=dim;d++){
    const k=cm.y+'-'+String(cm.m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0'),L=items.filter(i=>i.due===k);
    const c=h('button',{class:'cd'+(k===td?' today':'')+(k===sel?' sel':''),onclick:()=>{sel=k;render()}},h('span',{class:'dn'},d));
    L.slice(0,2).forEach(it=>c.append(h('span',{class:'cb q-'+qOf(it)+(it.done?' done':'')},it.text)));
    if(L.length>2)c.append(h('span',{class:'cm'},'+'+(L.length-2)));
    g.append(c);
  }
  w.append(g,h('div',{class:'row2'},h('button',{class:'pill',onclick:()=>{cm=null;sel=td;render()}},'Về hôm nay')));
  const L=items.filter(i=>i.due===sel);
  w.append(h('div',{class:'sh'},h('h2',null,dayName(sel)+', '+dmy(sel)),h('span',{class:'cnt'},L.length),
    h('button',{class:'ico','aria-label':'Thêm việc ngày này',onclick:()=>{addCtx={due:sel};openSheet('add')}},ic('plus',22))));
  L.forEach(it=>w.append(vrow(it)));
  if(!L.length)w.append(h('div',{style:'padding:10px 2px;color:var(--mute)'},'Chưa có việc nào trong ngày này'));
  return w;
}

/* chi tiết việc: sửa chữ, nhóm, ngày */
function itemSheet(){
  const it=curIt;if(!it)return h('div');
  const set=()=>{saveD();render();drawSheet()};
  return h('div',{class:'addsheet'},
    h('div',{class:'sh-h'},h('b',null,'Chi tiết việc'),h('button',{class:'ico','aria-label':'Đóng',onclick:closeSheet},ic('x',22))),
    h('input',{type:'text',value:it.text,onchange:e=>{const v=e.target.value.trim();if(v){it.text=v;saveD();render()}}}),
    h('div',{class:'sl'},'Nhóm'),
    h('div',{class:'chips'},QD.map(x=>h('button',{class:qOf(it)===x[0]?'on':'',onclick:()=>{it.q=x[0];set()}},x[1]))),
    h('div',{class:'sl',style:'margin-top:14px'},'Ngày (không cần giờ)'),
    h('input',{class:'dtin',type:'date',value:it.due||'',onchange:e=>{if(e.target.value)it.due=e.target.value;else delete it.due;set()}}),
    h('div',{class:'chips'},[['Hôm nay',0],['Ngày mai',1],['Ngày mốt',2]].map(a=>h('button',{onclick:()=>{it.due=dk(Date.now()+a[1]*864e5);set()}},a[0])),it.due?h('button',{onclick:()=>{delete it.due;set()}},'Bỏ ngày'):null),
    h('div',{class:'row2',style:'margin-top:16px'},
      h('button',{class:'pill',onclick:()=>{it.pin=!it.pin;set()}},ic('star',16,it.pin),it.pin?'Bỏ sao':'Gắn sao'),
      h('button',{class:'pill',onclick:()=>{toggle(it);closeSheet()}},ic('tick',16),it.done?'Chưa xong':'Xong'),
      h('button',{class:'pill',onclick:()=>{del(it);closeSheet()}},ic('trash',16),'Xóa')));
}

/* thêm nhanh: có chọn nhóm + ngày cho việc */
function addSheet(){
  const ctx=addCtx;addCtx={};
  let type=(ctx.q||ctx.due)?'todo':(scr==='notes'&&TYPEN[tab]?tab:'todo'),qd=ctx.q||'lt',due=ctx.due||'';
  const inp=h('input',{id:'qa',type:'text',placeholder:PH[type],enterkeyhint:'done',autocomplete:'off',onkeydown:e=>{if(e.key==='Enter')submit()}});
  const chips=h('div',{class:'chips'}),extra=h('div');
  const paintX=()=>{extra.replaceChildren();if(type!=='todo')return;
    extra.append(h('div',{class:'sl',style:'margin-top:12px'},'Nhóm'),h('div',{class:'chips'},QD.map(x=>h('button',{class:qd===x[0]?'on':'',onclick:()=>{qd=x[0];paintX()}},x[1]))),
      h('div',{class:'sl',style:'margin-top:12px'},'Ngày (không bắt buộc)'),h('input',{class:'dtin',type:'date',value:due,onchange:e=>{due=e.target.value}}))};
  const paint=()=>{chips.replaceChildren(...Object.keys(TYPEN).map(k=>h('button',{class:type===k?'on':'',onclick:()=>{type=k;inp.placeholder=PH[k];paint();inp.focus()}},TYPEN[k])));paintX()};
  paint();
  function submit(){const v=inp.value.trim();if(!v){closeSheet();return}add(type,v,type==='todo'?Object.assign({q:qd},due?{due}:{}):undefined);closeSheet();toast('Đã thêm vào '+TYPEN[type])}
  return h('div',{class:'addsheet'},h('div',{class:'sh-h'},h('b',null,'Ghi nhanh'),h('button',{class:'ico','aria-label':'Đóng',onclick:closeSheet},ic('x',22))),chips,inp,extra,
    h('button',{class:'btn dark big',style:'width:100%',onclick:submit},'Thêm'));
}

/* ================= khởi động ================= */
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
applyPrefs();render();
