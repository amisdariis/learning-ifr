/* Learning IFR — compte et synchronisation (Supabase, API REST, sans dépendance).
   Sans configuration, l'app reste 100 % locale.
   Table attendue (voir README) : public.progress(user_id uuid pk, data jsonb, updated_at timestamptz) avec RLS. */
(function(){
const CONF={url:'',key:''};   // ← URL du projet Supabase et clé « anon » (publique, protégée par RLS)
if(!CONF.url)try{Object.assign(CONF,JSON.parse(localStorage.getItem('learning-ifr-db')||'{}'))}catch(e){}
const AKEY='learning-ifr-auth',SIMKEY='learning-ifr-sim';
let auth=null,timer=null,busy=false,lastSync=0,status='';
try{auth=JSON.parse(localStorage.getItem(AKEY)||'null')}catch(e){}
const ok=()=>!!(CONF.url&&CONF.key);
const saveAuth=()=>{try{auth?localStorage.setItem(AKEY,JSON.stringify(auth)):localStorage.removeItem(AKEY)}catch(e){}};

async function api(path,opt={},retry=true){
 const h=Object.assign({apikey:CONF.key,'Content-Type':'application/json'},opt.headers||{});
 if(auth&&!opt.anon)h.Authorization='Bearer '+auth.access_token;
 const r=await fetch(CONF.url.replace(/\/$/,'')+path,Object.assign({},opt,{headers:h}));
 if(r.status===401&&retry&&auth&&!opt.anon){if(await refresh())return api(path,opt,false)}
 return r;
}
async function refresh(){
 try{const r=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',anon:true,body:JSON.stringify({refresh_token:auth.refresh_token})});
  if(!r.ok){auth=null;saveAuth();status='Session expirée : reconnecte-toi.';return false}
  setAuth(await r.json());return true}catch(e){return false}
}
function setAuth(j){auth={access_token:j.access_token,refresh_token:j.refresh_token,email:(j.user&&j.user.email)||(auth&&auth.email),id:(j.user&&j.user.id)||(auth&&auth.id)};saveAuth()}
const errMsg=j=>{const m=(j&&(j.msg||j.error_description||j.message||j.error))||'';
 if(/invalid login/i.test(m))return'E-mail ou mot de passe incorrect.';
 if(/not confirmed/i.test(m))return"Adresse pas encore confirmée : clique le lien reçu par e-mail.";
 if(/already registered/i.test(m))return'Ce compte existe déjà : connecte-toi.';
 if(/password/i.test(m))return'Mot de passe trop court (6 caractères minimum).';
 return m||'Erreur réseau.'};

/* ---- Fusion de deux progressions (on garde le plus avancé, sans perte) ---- */
function merge(a,b){
 a=a||{};b=b||{};const o={};
 o.tot=Math.max(a.tot||0,b.tot||0);o.ok=Math.max(a.ok||0,b.ok||0);o.best=Math.max(a.best||0,b.best||0);
 o.streak=(a.tot||0)>=(b.tot||0)?(a.streak||0):(b.streak||0);
 o.by={};new Set([...Object.keys(a.by||{}),...Object.keys(b.by||{})]).forEach(k=>{const x=(a.by||{})[k],y=(b.by||{})[k];o.by[k]=!x?y:!y?x:(x.t>=y.t?x:y)});
 {let t=0,k=0;Object.values(o.by).forEach(x=>{t+=x.t;k+=x.o});o.tot=Math.max(o.tot,t);o.ok=Math.max(o.ok,k)}
 o.q={};new Set([...Object.keys(a.q||{}),...Object.keys(b.q||{})]).forEach(k=>{const x=(a.q||{})[k],y=(b.q||{})[k];o.q[k]=!x?y:!y?x:(x[0]>=y[0]?x:y)});
 o.exams={};new Set([...Object.keys(a.exams||{}),...Object.keys(b.exams||{})]).forEach(k=>{const seen=new Set();
  o.exams[k]=[...((a.exams||{})[k]||[]),...((b.exams||{})[k]||[])].filter(e=>!seen.has(e.d)&&seen.add(e.d)).sort((x,y)=>x.d-y.d)});
 return o;
}
function localData(){let sim={};try{sim=JSON.parse(localStorage.getItem(SIMKEY)||'{}')}catch(e){}return{v:1,S,sim}}
function applyData(d){
 S=Object.assign({tot:0,ok:0,streak:0,best:0,by:{}},merge(S,d&&d.S));
 try{localStorage.setItem('learning-ifr-v1',JSON.stringify(S));if(d&&d.sim&&!localStorage.getItem(SIMKEY))localStorage.setItem(SIMKEY,JSON.stringify(d.sim))}catch(e){}
}

async function pull(){
 const r=await api('/rest/v1/progress?select=data,updated_at');
 if(!r.ok)throw new Error('lecture '+r.status);
 const rows=await r.json();if(rows[0])applyData(rows[0].data);
}
async function push(keep){
 const r=await api('/rest/v1/progress?on_conflict=user_id',{method:'POST',keepalive:!!keep,
  headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:auth.id,data:localData(),updated_at:new Date().toISOString()})});
 if(!r.ok)throw new Error('écriture '+r.status);
}
async function sync(){
 if(!ok()||!auth||busy)return;busy=true;
 try{await pull();await push();lastSync=Date.now();status=''}catch(e){status=navigator.onLine?'Synchro impossible ('+e.message+').':'Hors ligne : synchro au retour du réseau.'}
 busy=false;paint();
}
function dirty(){if(!ok()||!auth)return;clearTimeout(timer);timer=setTimeout(()=>{if(!busy)push().then(()=>{lastSync=Date.now();paint()}).catch(()=>{})},4000)}

async function login(email,pw,signup){
 const r=await api(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{method:'POST',anon:true,body:JSON.stringify({email,password:pw})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)return errMsg(j);
 if(!j.access_token)return'Compte créé. Confirme ton adresse avec le lien reçu par e-mail, puis connecte-toi ici.';
 setAuth(j);await sync();return'';
}
function logout(){
 if(auth)api('/auth/v1/logout',{method:'POST'}).catch(()=>{});
 auth=null;saveAuth();status='';paint();
}

/* ---- Vue « Compte » ---- */
function when(t){if(!t)return'pas encore';const s=Math.round((Date.now()-t)/1000);return s<60?"à l'instant":s<3600?'il y a '+Math.round(s/60)+' min':new Date(t).toLocaleString('fr-FR')}
function view(){
 $('brand').textContent='Compte';
 const v=$('view');
 if(!ok()){v.innerHTML=`<div><div class="eyebrow">Sauvegarde</div><h1>Compte</h1><p class="lead">La base de données n'est pas encore branchée. En attendant, ta progression reste enregistrée sur cet appareil.</p></div>`;return}
 if(!auth){
  v.innerHTML=`<div><div class="eyebrow">Sauvegarde</div><h1>Compte</h1><p class="lead">Connecte-toi pour sauvegarder ta progression en ligne et la retrouver sur tous tes appareils.</p></div>
  <form class="card" id="lg" autocomplete="on">
   <label class="field"><input id="em" type="email" autocomplete="username" placeholder="E-mail" required style="font-size:1rem"></label>
   <label class="field"><input id="pw" type="password" autocomplete="current-password" placeholder="Mot de passe" required minlength="6" style="font-size:1rem"></label>
   <div class="row"><button type="submit" class="primary" id="in">Se connecter</button><button type="button" id="up">Créer un compte</button></div>
   <p class="note" id="msg" role="status">${esc(status)}</p>
   <p class="note">Ce que tu as fait sur cet appareil sera ajouté à ton compte, rien n'est perdu.</p>
  </form>`;
  const run=async signup=>{const em=$('em').value.trim(),pw=$('pw').value;if(!em||pw.length<6){$('msg').textContent='E-mail et mot de passe (6 caractères min.) requis.';return}
   $('in').disabled=$('up').disabled=true;$('msg').textContent='…';const e=await login(em,pw,signup);
   if($('msg')){$('in').disabled=$('up').disabled=false;if(e)$('msg').textContent=e;else view()}};
  $('lg').onsubmit=e=>{e.preventDefault();run(false)};$('up').onclick=()=>run(true);
  return}
 const nEx=Object.values(S.exams||{}).reduce((a,x)=>a+x.length,0);
 v.innerHTML=`<div><div class="eyebrow">Sauvegarde</div><h1>Compte</h1><p class="lead">Connecté : <b>${esc(auth.email||'')}</b></p></div>
 <article class="card">
  <div class="score"><span><b>${S.tot}</b> réponses</span><span><b>${Object.keys(S.q||{}).length}</b> questions vues</span><span><b>${nEx}</b> examens blancs</span></div>
  <p class="note" id="st">Dernière synchro : ${when(lastSync)}${status?' · '+esc(status):''}</p>
  <div class="row"><button type="button" class="primary" id="sn">Synchroniser maintenant</button><button type="button" class="ghost" id="out">Se déconnecter</button></div>
  <p class="note">La progression se synchronise toute seule après chaque réponse.</p>
 </article>`;
 $('sn').onclick=async()=>{$('sn').disabled=true;await sync();if($('sn'))$('sn').disabled=false};
 $('out').onclick=()=>{logout();view()};
}
function paint(){if(route==='compte')view();const f=$('acct');if(f)f.textContent=label()}
function label(){return !ok()?'Compte':auth?'Compte · synchronisé':'Se connecter'}
function init(){
 if(!ok()||!auth)return;
 sync().then(()=>{if(route==='home'||route==='m')render()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&auth){clearTimeout(timer);push(true).catch(()=>{})}else if(auth)sync()});
 window.addEventListener('online',sync);
}
LI.sync={view,dirty,init,label,sync};
})();
