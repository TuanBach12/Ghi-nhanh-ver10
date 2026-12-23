/* Đồng bộ Firestore. Mỗi mục là một tài liệu; so với "bản đã đồng bộ" (base) để không ghi đè nhầm */
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
let F,db,auth,user=null,base={},ready=false,unsub=null,stale=false,state='Đồng bộ';
const local=()=>{const m={o:JSON.stringify(data.map(i=>i.id)),p:JSON.stringify(pf)};
  data.forEach(i=>m['i_'+i.id]=JSON.stringify(i));
  for(const d in journal)m['j_'+d]=JSON.stringify(journal[d]);return m};
const keep=()=>localStorage.setItem('gn_base_'+user.uid,JSON.stringify(base));
const ref=k=>F.doc(db,'users',user.uid,'docs',k);
const fail=e=>{console.error(e);setState('Lỗi đồng bộ');toast('Lỗi đồng bộ: '+(e.code||e.message))};
function push(){
  if(!ready)return;
  const m=local();
  for(const k in m)if(m[k]!==base[k])F.setDoc(ref(k),{v:m[k]}).catch(fail);
  for(const k in base)if(!(k in m))F.deleteDoc(ref(k)).catch(fail);
  base=m;keep();
}
function pull(snap){
  if(snap.metadata.fromCache)return; /* chỉ tin dữ liệu khi đã nối được máy chủ */
  const remote={};snap.forEach(d=>remote[d.id]=d.data().v);
  let changed=false;
  const gone=Object.keys(base).filter(k=>!(k in remote));
  for(const k of [...Object.keys(remote),...gone]){
    const v=remote[k];
    if(v===base[k])continue;
    if(v===undefined)delete base[k];else base[k]=v;
    changed=true;
    if(k[0]==='j'){if(v===undefined)delete journal[k.slice(2)];else journal[k.slice(2)]=JSON.parse(v)}
    else if(k==='p'){if(v)Object.assign(pf,JSON.parse(v))}
    else if(k[0]==='i'){
      const id=k.slice(2),old=data.find(i=>String(i.id)===id);
      if(v===undefined)data=data.filter(i=>i!==old);
      else if(old){Object.keys(old).forEach(x=>delete old[x]);Object.assign(old,JSON.parse(v))}
      else data.push(JSON.parse(v));
    }
  }
  if(changed&&base.o){const o=JSON.parse(base.o);data.sort((a,b)=>o.indexOf(a.id)-o.indexOf(b.id))}
  ready=true;
  if(changed){localStorage.setItem(KEY,JSON.stringify(data));localStorage.setItem(JK,JSON.stringify(journal));localStorage.setItem(PK,JSON.stringify(pf));stale=true;redraw()}
  push();
  setState(snap.metadata.hasPendingWrites?'Đang gửi…':'Đã đồng bộ');
}
/* không vẽ lại khi đang gõ */
function redraw(){const a=document.activeElement;if(!stale||(a&&(a.isContentEditable||/INPUT|TEXTAREA/.test(a.tagName))))return;stale=false;applyPrefs();render()}
document.addEventListener('focusout',()=>setTimeout(redraw,50));
function setState(s){state=s;const e=document.querySelector('#syncLabel');if(e)e.textContent=s}
window.syncState=()=>state;
window.onSave=push;
window.syncDialog=()=>{
  if(!auth)return toast(window.firebaseConfig?'Chưa tải được Firebase, hãy kiểm tra mạng':'Chưa có cấu hình Firebase');
  if(user){if(confirm('Đang đăng nhập '+user.email+'. Đăng xuất?'))F.signOut(auth);return}
  const d=document.createElement('dialog');
  d.style.cssText='border:0;border-radius:16px;padding:20px;width:min(320px,90vw)';
  d.innerHTML='<form method="dialog"><b>Đăng nhập để đồng bộ</b><p><input class="dtin" type="email" placeholder="Email" autocomplete="username" required style="width:100%"></p><p><input class="dtin" type="password" placeholder="Mật khẩu" autocomplete="current-password" required style="width:100%"></p><p role="alert"></p><button class="btn dark" value="ok">Đăng nhập</button> <button class="btn" value="x" formnovalidate>Đóng</button></form>';
  d.querySelector('form').onsubmit=async e=>{
    if(e.submitter&&e.submitter.value==='x')return;
    e.preventDefault();const[m,p]=d.querySelectorAll('input');
    try{await F.signInWithEmailAndPassword(auth,m.value.trim(),p.value);d.close()}
    catch(err){d.querySelector('[role=alert]').textContent='Không đăng nhập được ('+err.code+')'}
  };
  d.onclose=()=>d.remove();document.body.append(d);d.showModal();
};
if(window.firebaseConfig)(async()=>{
  const[A,U,S]=await Promise.all(['app','auth','firestore'].map(n=>import(V+n+'.js')));
  F={...U,...S};
  const app=A.initializeApp(window.firebaseConfig);
  db=S.initializeFirestore(app,{localCache:S.persistentLocalCache({tabManager:S.persistentMultipleTabManager()})});
  auth=U.getAuth(app);
  U.onAuthStateChanged(auth,u=>{
    if(unsub)unsub();unsub=null;ready=false;user=u;
    if(!u)return setState('Đồng bộ');
    base=JSON.parse(localStorage.getItem('gn_base_'+u.uid)||'{}');
    setState('Đang nối…');
    unsub=F.onSnapshot(F.collection(db,'users',u.uid,'docs'),{includeMetadataChanges:true},pull,fail);
  });
})().catch(fail);
