  
(()=>{'use strict';  
const SCHEMA_REV=2;const START='2027-01-05',END='2027-05-15';const CALENDAR_REV=2;const TODAY=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Rome'}); // Calendar dates are handled as local ISO dates.  
const roster=[];  
const OFFICIAL_MATCHES=[{"id":"fipav-1275","date":"2026-10-18","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs VIRTUS INVICTA POMEZIA","time":"16:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 1 · Gara 1275 · Casa · Risultato 1–3 (casa-ospite)","game":1275,"round":1,"home":"DIAGNOSTIC GROUP OSTIA","away":"VIRTUS INVICTA POMEZIA"},{"id":"fipav-1282","date":"2026-10-25","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ASD ROMA CENTRO","time":"19:00","place":"PALA FERRARI - via grottaferrata 40 - ROMA","note":"Giornata 2 · Gara 1282 · Trasferta · Risultato 2–3 (casa-ospite)","game":1282,"round":2,"home":"ASD ROMA CENTRO","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1294","date":"2026-11-01","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs SAN NILO GROTTAFERRATA","time":"16:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 3 · Gara 1294 · Casa · Risultato 0–3 (casa-ospite)","game":1294,"round":3,"home":"DIAGNOSTIC GROUP OSTIA","away":"SAN NILO GROTTAFERRATA"},{"id":"fipav-1300","date":"2026-11-07","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ACSD ITALO SVEVO","time":"18:00","place":"CAMPO POLIVALENTE - via muraccio dell' archetto, 23 - ROMA","note":"Giornata 4 · Gara 1300 · Trasferta · Risultato 3–1 (casa-ospite)","game":1300,"round":4,"home":"ACSD ITALO SVEVO","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1306","date":"2026-11-14","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs SEVEN VOLLEY&SPORT","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 5 · Gara 1306 · Casa · Risultato 2–3 (casa-ospite)","game":1306,"round":5,"home":"DIAGNOSTIC GROUP OSTIA","away":"SEVEN VOLLEY&SPORT"},{"id":"fipav-1313","date":"2026-11-21","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs CIAMPINO D","time":"18:15","place":"PALAZZETTO DELLO SPORT FRANCESCO TARQUINI - VIA MURA DEI FRANCESI 172 - CIAMPINO","note":"Giornata 6 · Gara 1313 · Trasferta · Risultato 3–0 (casa-ospite)","game":1313,"round":6,"home":"CIAMPINO D","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1320","date":"2026-11-28","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs PALLAVOLO ALBANO ALBALONGA","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 7 · Gara 1320 · Casa · Risultato 3–0 (casa-ospite)","game":1320,"round":7,"home":"DIAGNOSTIC GROUP OSTIA","away":"PALLAVOLO ALBANO ALBALONGA"},{"id":"fipav-1326","date":"2026-12-05","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ASD PALLAVOLO VELLETRI","time":"19:00","place":"PALESTRA POLIVALENTE - VIA DEL CAMPO SPORTIVO - VELLETRI","note":"Giornata 8 · Gara 1326 · Trasferta · Risultato 3–1 (casa-ospite)","game":1326,"round":8,"home":"ASD PALLAVOLO VELLETRI","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1333","date":"2026-12-12","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs NUOVAVOLLEYOSTIA","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 9 · Gara 1333 · Casa · Risultato 0–3 (casa-ospite)","game":1333,"round":9,"home":"DIAGNOSTIC GROUP OSTIA","away":"NUOVAVOLLEYOSTIA"},{"id":"fipav-1344","date":"2026-12-20","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs TVL ANGUILLARA G","time":"16:30","place":"PALAZZETTO DELLO SPORT A.FAGIANI - VIA DUCA DEGLI ABRUZZI - ANGUILLARA SABAZIA","note":"Giornata 10 · Gara 1344 · Trasferta","game":1344,"round":10,"home":"TVL ANGUILLARA G","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1345","date":"2027-01-09","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs INVICTA ROMA VOLLEY","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 11 · Gara 1345 · Casa","game":1345,"round":11,"home":"DIAGNOSTIC GROUP OSTIA","away":"INVICTA ROMA VOLLEY"},{"id":"fipav-1355","date":"2027-01-16","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs BCC COLLI ALBANI VOLLEY SCHOOL GENZANO","time":"19:30","place":"PALESTRA S.E. MARCHESI - VIA DELLA SELVA 62A - GENZANO DI ROMA","note":"Giornata 12 · Gara 1355 · Trasferta","game":1355,"round":12,"home":"BCC COLLI ALBANI VOLLEY SCHOOL GENZANO","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1359","date":"2027-01-23","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs BIZZAGLIA PALLAVOLO POMEZIA","time":"20:30","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 13 · Gara 1359 · Casa","game":1359,"round":13,"home":"DIAGNOSTIC GROUP OSTIA","away":"BIZZAGLIA PALLAVOLO POMEZIA"},{"id":"fipav-1366","date":"2027-02-13","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs VIRTUS INVICTA POMEZIA","time":"16:00","place":"PALA ENEA - Via levante snc - torvaIANICA-POMEZIA - POMEZIA","note":"Giornata 14 · Gara 1366 · Trasferta","game":1366,"round":14,"home":"VIRTUS INVICTA POMEZIA","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1373","date":"2027-02-20","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ASD ROMA CENTRO","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 15 · Gara 1373 · Casa","game":1373,"round":15,"home":"DIAGNOSTIC GROUP OSTIA","away":"ASD ROMA CENTRO"},{"id":"fipav-1385","date":"2027-02-28","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs SAN NILO GROTTAFERRATA","time":"18:30","place":"PALAZZETTO SAVERIO COSCIA - VIA GUGLIELMO QUATTRUCCI snc - GROTTAFERRATA","note":"Giornata 16 · Gara 1385 · Trasferta","game":1385,"round":16,"home":"SAN NILO GROTTAFERRATA","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1391","date":"2027-03-06","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ACSD ITALO SVEVO","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 17 · Gara 1391 · Casa","game":1391,"round":17,"home":"DIAGNOSTIC GROUP OSTIA","away":"ACSD ITALO SVEVO"},{"id":"fipav-1397","date":"2027-03-14","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs SEVEN VOLLEY&SPORT","time":"19:30","place":"IC RAFFAELLO - SCUOLA MONDRIAN - via giuseppe capograssi 37 - ROMA","note":"Giornata 18 · Gara 1397 · Trasferta","game":1397,"round":18,"home":"SEVEN VOLLEY&SPORT","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1404","date":"2027-03-20","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs CIAMPINO D","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 19 · Gara 1404 · Casa","game":1404,"round":19,"home":"DIAGNOSTIC GROUP OSTIA","away":"CIAMPINO D"},{"id":"fipav-1411","date":"2027-04-04","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs PALLAVOLO ALBANO ALBALONGA","time":"16:00","place":"PALAZZETTO L. AGLIOCCHI - EX VASCARELLE - VIA VASCARELLE 110 - ALBANO LAZIALE","note":"Giornata 20 · Gara 1411 · Trasferta","game":1411,"round":20,"home":"PALLAVOLO ALBANO ALBALONGA","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1417","date":"2027-04-10","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs ASD PALLAVOLO VELLETRI","time":"21:00","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 21 · Gara 1417 · Casa","game":1417,"round":21,"home":"DIAGNOSTIC GROUP OSTIA","away":"ASD PALLAVOLO VELLETRI"},{"id":"fipav-1424","date":"2027-04-17","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs NUOVAVOLLEYOSTIA","time":"21:00","place":"ORATORIO SAN PAOLO PALESTRA INTERNA - VIALE di San PAOLO 12 - ROMA","note":"Giornata 22 · Gara 1424 · Trasferta","game":1424,"round":22,"home":"NUOVAVOLLEYOSTIA","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1435","date":"2027-04-24","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs TVL ANGUILLARA G","time":"20:30","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 23 · Gara 1435 · Casa","game":1435,"round":23,"home":"DIAGNOSTIC GROUP OSTIA","away":"TVL ANGUILLARA G"},{"id":"fipav-1436","date":"2027-05-01","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs INVICTA ROMA VOLLEY","time":"20:30","place":"PALA ANDREA SCOZZESE - via roberto rossellini 19, roma - ROMA","note":"Giornata 24 · Gara 1436 · Trasferta","game":1436,"round":24,"home":"INVICTA ROMA VOLLEY","away":"DIAGNOSTIC GROUP OSTIA"},{"id":"fipav-1446","date":"2027-05-08","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs BCC COLLI ALBANI VOLLEY SCHOOL GENZANO","time":"20:30","place":"PALACIVETTA - via gian carlo passeroni - ROMA","note":"Giornata 25 · Gara 1446 · Casa","game":1446,"round":25,"home":"DIAGNOSTIC GROUP OSTIA","away":"BCC COLLI ALBANI VOLLEY SCHOOL GENZANO"},{"id":"fipav-1450","date":"2027-05-15","type":"partita","name":"DIAGNOSTIC GROUP OSTIA vs BIZZAGLIA PALLAVOLO POMEZIA","time":"19:30","place":"PALESTRA S.E. MARGHERITA HACK - Via P. NENNI angolo via singen - POMEZIA","note":"Giornata 26 · Gara 1450 · Trasferta","game":1450,"round":26,"home":"BIZZAGLIA PALLAVOLO POMEZIA","away":"DIAGNOSTIC GROUP OSTIA"}];
const statusOptions=['presente','assente'];const roleOptions=['Palleggiatrice','Centrale','Attaccante','Libero'];const roleLabels={'Palleggiatrice':'Palleggiatrici','Centrale':'Centrali','Attaccante':'Attaccanti','Libero':'Liberi','':'Senza ruolo'};let db,selectedId=null,selectedMatchId=null,month='2027-01',filter='tutti',roleFilter='tutti',tab='dashboard';
// Il token esiste solo nella memoria di questa scheda, mai in HTML, Git o localStorage.
let connection=null,remoteSha=null,localRevision=0,savedRevision=0,writing=false,saveBlocked=false;
const decoder=new TextDecoder(), encoder=new TextEncoder();
const toBase64=text=>{const bytes=encoder.encode(text);let bin='';for(let i=0;i<bytes.length;i+=32768)bin+=String.fromCharCode(...bytes.subarray(i,i+32768));return btoa(bin);};
const fromBase64=b64=>decoder.decode(Uint8Array.from(atob(b64.replace(/\s/g,'')),c=>c.charCodeAt(0)));
function setSyncStatus(status,message){const root=document.querySelector('#sync-status');if(!root)return;root.dataset.status=status;root.textContent=message;document.querySelector('#sync-retry').hidden=!(status==='error');document.querySelector('#sync-backup').hidden=!(status==='error'||status==='blocked');}
async function api(path,options={}){
 if(!connection)throw Error('Connessione GitHub non attiva.');
 const r=await fetch('https://api.github.com'+path,{...options,cache:'no-store',headers:{'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','Authorization':'Bearer '+connection.token,...options.headers}});
 const txt=await r.text();let result;try{result=txt?JSON.parse(txt):{}}catch{throw Error('Risposta inattesa da GitHub (HTTP '+r.status+').');}
 if(!r.ok){const e=new Error('GitHub HTTP '+r.status+': '+(result.message||'operazione non riuscita'));e.status=r.status;throw e;}
 return result;
}
const repoPath=()=>'/repos/'+encodeURIComponent(connection.owner)+'/'+encodeURIComponent(connection.repo);
async function remoteDocument(){
 const r=await api(repoPath()+'/contents/database.json?nocache='+Date.now());
 if(!r.sha||r.encoding!=='base64'||typeof r.content!=='string')throw Error('database.json non è un file Base64 valido.');
 return {sha:r.sha,data:JSON.parse(fromBase64(r.content))};
}
async function fetchLatest(){
 if(writing){setSyncStatus('pending','Attendi la conclusione del salvataggio prima di ricaricare.');return;}
 if(localRevision!==savedRevision){if(!confirm('Ci sono modifiche non confermate. Vuoi SCARTARLE per ricaricare GitHub? Prima esporta un backup.'))return;}
 setSyncStatus('pending','Lettura degli ultimi dati da GitHub…');
 try{
  const latest=await remoteDocument();const newdb=migrateCalendar(normalize(latest.data));
  loadRemoteState(newdb);remoteSha=latest.sha;localRevision=0;savedRevision=0;saveBlocked=false;
  refresh();setSyncStatus('ok','Sincronizzato con GitHub · Ultima lettura '+new Date().toLocaleTimeString('it-IT'));
 }catch(e){setSyncStatus('error','Aggiornamento fallito: '+e.message);}
}
async function flushWrites(){
 if(writing||saveBlocked||!connection||savedRevision>=localRevision)return;
 writing=true;
 try{
  while(savedRevision<localRevision){
   const rev=localRevision,snapshot=JSON.stringify(db),expectedSha=remoteSha;
   // Pre-flight: non sovrascrivere altri dispositivi e non risolvere i conflitti alla cieca.
   const fresh=await remoteDocument();
   if(fresh.sha!==expectedSha){saveBlocked=true;setSyncStatus('blocked','CONFLITTO: un altro dispositivo ha cambiato il database. Esporta il backup locale, poi ricarica GitHub. Nessuna sovrascrittura effettuata.');break;}
   const saved=await api(repoPath()+'/contents/database.json',{
    method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Aggiorna registro presenze Ostia Volley',content:toBase64(snapshot),sha:expectedSha})
   });
   if(!saved.content?.sha)throw Error('GitHub non ha confermato il salvataggio.');
   remoteSha=saved.content.sha;savedRevision=rev;
  }
  if(!saveBlocked&&localRevision===savedRevision)setSyncStatus('ok','Tutte le modifiche salvate su GitHub · '+new Date().toLocaleTimeString('it-IT'));
 }catch(e){
  if(e.status===409||e.status===422){saveBlocked=true;setSyncStatus('blocked','CONFLITTO DI VERSIONE: modifiche non salvate. Scarica backup e ricarica. '+e.message);}
  else setSyncStatus('error','NON SALVATO su GitHub: '+e.message+' · Premi Riprova o esporta un backup.');
 }finally{writing=false;}
}
function installConnectionUi(){
 const form=document.querySelector('#connect-form'),msg=document.querySelector('#connect-message');
 const user=document.querySelector('#github-owner');
 user.value=sessionStorage.getItem('ostia-github-owner')||'';
 form.onsubmit=async e=>{
  e.preventDefault();const owner=user.value.trim(),repo=document.querySelector('#github-repo').value.trim(),token=document.querySelector('#github-token').value.trim();
  if(!/^[a-zA-Z0-9-]{1,39}$/.test(owner)||!/^[\w.\-]{1,100}$/.test(repo)||!token){msg.textContent='Controlla username, repository e token.';return;}
  const btn=document.querySelector('#connect-submit');btn.disabled=true;msg.textContent='Verifica accesso e lettura dei dati privati…';
  connection={owner,repo,token};
  try{
   const r=await api(repoPath());if(r.private!==true)throw Error('Il repository dati deve essere PRIVATO. Nessun dato è stato caricato.');
   const latest=await remoteDocument();loadRemoteState(latest.data);
   remoteSha=latest.sha;localRevision=savedRevision=0;saveBlocked=false;
   sessionStorage.setItem('ostia-github-owner',owner);
   document.querySelector('#github-token').value='';document.body.classList.add('connected');refresh();
   setSyncStatus('ok','Connesso a '+owner+'/'+repo+' · dati sincronizzati.');
  }catch(err){connection=null;msg.textContent='Connessione non riuscita: '+err.message;}
  finally{btn.disabled=false;}
 };
 document.querySelector('#sync-retry').onclick=()=>{if(!saveBlocked)void flushWrites();};
 document.querySelector('#sync-backup').onclick=()=>download('backup_locale_NON_SALVATO_'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(db,null,2),'application/json');
 document.querySelector('#sync-reload').onclick=()=>void fetchLatest();
 document.querySelector('#sync-disconnect').onclick=()=>{if(localRevision!==savedRevision&&!confirm('Le modifiche non salvate andranno perse. Prima esporta un backup. Vuoi uscire?'))return;window.location.reload();};
}
  
const $=(s,root=document)=>root.querySelector(s),$$=(s,root=document)=>[...root.querySelectorAll(s)];  
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));  
const dUTC=s=>new Date(s+'T12:00:00Z');const iso=d=>d.toISOString().slice(0,10);const fmt=(s,options={})=>new Intl.DateTimeFormat('it-IT',{timeZone:'UTC',...options}).format(dUTC(s));const eventSort=(a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id);  
function scheduledEvents(){let events=[];for(let d=dUTC(START);iso(d)<=END;d.setUTCDate(d.getUTCDate()+1)){if([2,4,5].includes(d.getUTCDay())){let date=iso(d);events.push({id:'a'+date,date,type:'allenamento',name:'Allenamento',time:'',place:'',note:''});}}return events;}
function officialEvents(){return OFFICIAL_MATCHES.map(({id,date,type,name,time,place,note})=>({id,date,type,name,time,place,note}));}
function seed(){return {version:1,schemaRevision:SCHEMA_REV,calendarRevision:CALENDAR_REV,players:roster.map((r,i)=>({id:'p'+(i+1),number:r[0],name:r[1],birth:r[2],role:r[3],captain:false})),events:[...scheduledEvents(),...officialEvents()].sort(eventSort),attendance:{},convocations:{},updatedAt:null};}
// Migrazione automatica e non distruttiva: gli allenamenti esclusi (e relative presenze)
// rimangono nel backup sotto legacyArchive, mentre le presenze delle partite già presenti
// sono trasferite ai nuovi identificatori ufficiali quando la corrispondenza è chiara.
function migrateCalendar(data){if(data.calendarRevision===CALENDAR_REV)return data;
 const archived={events:[],attendance:{}};const planned=scheduledEvents();const byTrainDate=new Map(data.events.filter(e=>e.type==='allenamento').map(e=>[e.date,e]));
 const newTrain=planned.map(e=>byTrainDate.get(e.date)||e);
 const chosenIds=new Set(newTrain.map(e=>e.id));
 for(const old of data.events.filter(e=>e.type==='allenamento'&&!chosenIds.has(e.id))){archived.events.push(old);if(data.attendance[old.id]){archived.attendance[old.id]=data.attendance[old.id];delete data.attendance[old.id];}}
 const manualMatches=data.events.filter(e=>e.type==='partita');const used=new Set();
 const official=OFFICIAL_MATCHES.map(src=>{
  const clean=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const opponent=src.home==='DIAGNOSTIC GROUP OSTIA'?src.away:src.home;
  const previous=manualMatches.find(e=>!used.has(e.id)&&(e.id===src.id||
   (e.date===src.date&&(clean(e.name).includes(clean(opponent))||clean(e.note).includes('gara'+src.game)))));
  if(previous){used.add(previous.id);if(previous.id!==src.id&&data.attendance[previous.id]){
    data.attendance[src.id]={...data.attendance[previous.id],...data.attendance[src.id]};delete data.attendance[previous.id];
   }
   archived.events.push(previous); // conserva le note/variazioni precedenti nel backup
  }
  const {id,date,type,name,time,place,note}=src;return {id,date,type,name,time,place,note};
 });
 const custom=manualMatches.filter(e=>!used.has(e.id)&&!official.some(f=>f.id===e.id));
 data.events=[...newTrain,...official,...custom].sort(eventSort);data.calendarRevision=CALENDAR_REV;
 if(archived.events.length){data.legacyArchive=data.legacyArchive||[];data.legacyArchive.push({reason:'Aggiornamento calendario FIPAV 2026/27',...archived});}
 return data;
}  
function normalize(x){if(!x||x.version!==1||!Array.isArray(x.players)||!Array.isArray(x.events)||!x.attendance||typeof x.attendance!=='object'||Array.isArray(x.attendance))throw Error('Formato backup non valido');if(x.players.length>200||x.events.length>2000)throw Error('File troppo grande');let pids=new Set(),eids=new Set();for(const p of x.players){if(typeof p.id!=='string'||typeof p.name!=='string'||p.name.length>150||pids.has(p.id))throw Error('Anagrafica non valida');pids.add(p.id);for(const k of ['number','birth','role'])if(typeof p[k]!=='string')throw Error('Anagrafica incompleta');}for(const e of x.events){if(typeof e.id!=='string'||eids.has(e.id)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||iso(dUTC(e.date))!==e.date||!['allenamento','partita'].includes(e.type)||typeof e.name!=='string')throw Error('Evento non valido');eids.add(e.id);for(const k of ['time','place','note'])if(typeof e[k]!=='string')throw Error('Dettagli evento non validi');}for(const [eid,entries] of Object.entries(x.attendance)){if(!eids.has(eid)||!entries||typeof entries!=='object'||Array.isArray(entries))throw Error('Registro presenze non valido');for(const [pid,a] of Object.entries(entries)){if(!pids.has(pid)||!a||![...statusOptions,'indisponibile'].includes(a.status)||typeof a.note!=='string')throw Error('Stato di presenza non valido');}}
// Aggiorna i dati delle versioni precedenti senza perdere note, date o presenze.
// Una vecchia indisponibilità diventa un'assenza; il valore originale rimane in legacyStatus.
for(const entries of Object.values(x.attendance))for(const a of Object.values(entries)){if(a.status==='indisponibile'){a.legacyStatus='indisponibile';a.status='assente';}}
for(const p of x.players){if(p.role==='Libero L1'||p.role==='Libero L2')p.role='Libero';else if(!roleOptions.includes(p.role)){let old=p.role;if(old&&old!=='Non indicato'&&!p.previousRole)p.previousRole=old;if(old==='Capitana')p.captain=true;p.role='';}}
// Compatibility with all previous backups: unregistered convocations remain blank.
if(x.convocations===undefined)x.convocations={};
if(!x.convocations||typeof x.convocations!=='object'||Array.isArray(x.convocations))throw Error('Convocazioni non valide');
for(const [eid,entries] of Object.entries(x.convocations)){
 const event=x.events.find(e=>e.id===eid);
 if(!event||event.type!=='partita'||!entries||typeof entries!=='object'||Array.isArray(entries))throw Error('Convocazioni non valide');
 for(const [pid,state] of Object.entries(entries))if(!pids.has(pid)||typeof state!=='boolean')throw Error('Convocazione non valida');
}
x.schemaRevision=SCHEMA_REV;return x;}  
function loadRemoteState(remote){
  db=migrateCalendar(normalize(remote));
  selectedId=db.events.find(e=>e.date>=TODAY)?.id||db.events[0]?.id||null;
  selectedMatchId=db.events.find(e=>e.type==='partita'&&e.date>=TODAY)?.id||db.events.filter(e=>e.type==='partita').at(-1)?.id||null;
  if(selectedId)month=db.events.find(e=>e.id===selectedId).date.slice(0,7);
 }
 function persist(){
  if(!connection){toast('Connetti prima il repository privato.');return false;}
  if(saveBlocked){setSyncStatus('blocked','Salvataggio bloccato: scarica un backup e ricarica i dati dal repository.');return false;}
  db.updatedAt=new Date().toISOString();localRevision++;
  setSyncStatus('pending','Modifiche non ancora confermate su GitHub…');
  void flushWrites();return true;
 }
 function toast(text){let root=$('#toast-root');root.innerHTML='<div class="notification">'+esc(text)+'</div>';clearTimeout(toast.timer);toast.timer=setTimeout(()=>root.replaceChildren(),3500);}  
// Ordine personalizzato della rosa, condiviso fra calendario, riepilogo, schede e menu multipresenze.
function sortedPlayers(){return [...db.players].sort((a,b)=>{
 const ia=roleOptions.indexOf(a.role),ib=roleOptions.indexOf(b.role);
 const ra=ia<0?roleOptions.length:ia,rb=ib<0?roleOptions.length:ib;
 return ra-rb||a.name.localeCompare(b.name,'it',{sensitivity:'base'});
});}
function visiblePlayers(){return sortedPlayers().filter(p=>roleFilter==='tutti'||(roleFilter==='senza'?!roleOptions.includes(p.role):p.role===roleFilter));}
function roleSelectOptions(){return '<option value="tutti">Tutti i ruoli</option>'+roleOptions.map(r=>`<option value="${r}">${roleLabels[r]}</option>`).join('')+'<option value="senza">Senza ruolo</option>';}
function syncRoleFilters(){$$('[data-role-filter]').forEach(el=>{el.innerHTML=roleSelectOptions();el.value=roleFilter;});}
function roleFilterMarkup(){return `<label class="inline-role-filter" for="detail-role-filter">Ruolo <select id="detail-role-filter" data-role-filter aria-label="Filtra le presenze per ruolo">${roleSelectOptions()}</select></label>`;}
function eventFor(id){return db.events.find(e=>e.id===id)}function presentEntries(id){return db.attendance[id]||{}}function counts(e){let out={presente:0,assente:0,pending:0};for(const p of db.players){let s=presentEntries(e.id)[p.id]?.status;if(s&&out[s]!==undefined)out[s]++;else out.pending++;}return out;}  
function eventsThroughToday(type='tutti'){return db.events.filter(e=>e.date<=TODAY&&(type==='tutti'||e.type===type));}
function playerStats(p,type='tutti'){
 let present=0,absent=0,pending=0;
 for(const e of eventsThroughToday(type)){
  let status=presentEntries(e.id)[p.id]?.status;
  if(status==='presente')present++;else if(status==='assente')absent++;else pending++;
 }
 const registered=present+absent;
 return {present,absent,pending,registered,rate:registered?Math.round(present/registered*100):null};
}
function metricHtml(label,n,sub){return `<div class="metric"><span>${esc(label)}</span><b>${esc(n)}</b><small>${esc(sub)}</small></div>`;}  
function renderMetrics(){
 let trains=db.events.filter(e=>e.type==='allenamento'),matches=db.events.filter(e=>e.type==='partita'),shown=visiblePlayers();
 let recorded=0;for(const e of eventsThroughToday())for(const p of shown)if(['presente','assente'].includes(presentEntries(e.id)[p.id]?.status))recorded++;
 $('#metrics').innerHTML=metricHtml('Giocatrici',shown.length,'Su '+db.players.length+' · filtro ruolo attivo')+metricHtml('Allenamenti',trains.length,'5 gen – 14 mag 2027')+metricHtml('Partite',matches.length,'Diagnostic Group Ostia · FIPAV')+metricHtml('Stati registrati ad oggi',recorded,'Su '+(eventsThroughToday().length*shown.length)+' possibilità trascorse');
}
function renderDashboard(){
 $('#dashboard-asof').textContent='Situazione al '+fmt(TODAY,{day:'numeric',month:'long',year:'numeric'})+' · dati letti dal repository privato.';
 const labels=[...roleOptions,''];
 $('#dashboard-roster-total').textContent=db.players.length+' giocatrici totali · clicca su un ruolo per filtrare';
 $('#role-breakdown').innerHTML=labels.map(role=>{
   let n=db.players.filter(p=>(role? p.role===role : !roleOptions.includes(p.role))).length;
   let value=role||'senza',active=roleFilter===value?' active':'';
   return `<button type="button" class="role-count${active}" data-dashboard-role="${esc(value)}" aria-pressed="${roleFilter===value}"><span>${esc(roleLabels[role])}</span><strong>${n}</strong></button>`;
 }).join('');
 $$('[data-dashboard-role]').forEach(b=>b.onclick=()=>{roleFilter=b.dataset.dashboardRole;refresh();});
 let shown=visiblePlayers();$('#dashboard-stats-caption').textContent=shown.length+' di '+db.players.length+' giocatrici · '+eventsThroughToday().length+' eventi trascorsi';
 let body=shown.map(p=>{
  const all=playerStats(p),t=playerStats(p,'allenamento'),m=playerStats(p,'partita');
  return `<tr><td><strong>${esc(p.name)}</strong><br><span class="smallprint">#${esc(p.number)} · ${esc(p.role||'Ruolo da assegnare')}</span></td><td>${t.present} / ${t.absent}</td><td>${m.present} / ${m.absent}</td><td>${all.present} / ${all.absent}</td><td>${all.pending}</td><td>${all.rate===null?'—':all.rate+'%'}</td></tr>`;
 }).join('');
 $('#dashboard-player-stats').innerHTML=body||'<tr><td colspan="6" class="empty">Nessuna giocatrice con questo ruolo.</td></tr>';
 syncRoleFilters();
}
function matchEvents(){return db.events.filter(e=>e.type==='partita').sort(eventSort);}
function renderConvocations(){
 const matches=matchEvents();if(!matches.some(e=>e.id===selectedMatchId))selectedMatchId=matches.find(e=>e.date>=TODAY)?.id||matches.at(-1)?.id||null;
 let picker=$('#convocations-match');picker.innerHTML=matches.map(e=>`<option value="${esc(e.id)}" ${e.id===selectedMatchId?'selected':''}>${esc(fmt(e.date,{day:'2-digit',month:'2-digit',year:'numeric'}))} · ${esc(e.name)}</option>`).join('');
 let root=$('#convocations-detail'),e=matches.find(x=>x.id===selectedMatchId);
 if(!e){root.innerHTML='<p class="empty">Nessuna partita presente nel calendario.</p>';syncRoleFilters();return;}
 let states=db.convocations?.[e.id]||{},shown=visiblePlayers(),yes=0,no=0;
 for(const p of db.players){if(states[p.id]===true)yes++;else if(states[p.id]===false)no++;}
 let lastRole=null,rows='';for(const p of shown){
  let role=roleOptions.includes(p.role)?p.role:'',state=states[p.id];
  if(role!==lastRole){rows+=`<h3 class="convo-group">${esc(roleLabels[role])}</h3>`;lastRole=role;}
  rows+=`<div class="convo-row"><div class="athlete"><span class="shirt">${esc(p.number||'–')}</span><div><div class="athlete-name">${esc(p.name)}</div><div class="athlete-sub">${esc(p.role||'Ruolo da assegnare')}</div></div></div><div class="status-group"><button type="button" class="status ${state===true?'on':''}" data-convo-player="${esc(p.id)}" data-convo-state="true" aria-pressed="${state===true}">✓ Convocata</button><button type="button" class="status ${state===false?'on':''}" data-convo-player="${esc(p.id)}" data-convo-state="false" aria-pressed="${state===false}">✕ Non convocata</button></div></div>`;
 }
 root.innerHTML=`<div class="convo-summary"><span>${yes} convocate</span><span>${no} non convocate</span><span>${db.players.length-yes-no} da definire</span><span>${shown.length} visualizzate</span></div>${rows||'<p class="empty">Nessuna giocatrice con questo ruolo.</p>'}`;
 $$('[data-convo-player]',root).forEach(b=>b.onclick=()=>{
  const pid=b.dataset.convoPlayer,value=b.dataset.convoState==='true';
  db.convocations||={};db.convocations[e.id]||={};
  if(db.convocations[e.id][pid]===value)delete db.convocations[e.id][pid];else db.convocations[e.id][pid]=value;
  if(!Object.keys(db.convocations[e.id]).length)delete db.convocations[e.id];
  persist();refresh();
 });
 syncRoleFilters();
}
  
function goTab(name){tab=name;$$('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));$$('.section').forEach(s=>s.classList.toggle('active',s.id===name));if(name==='campionato')renderChampionship();if(name==='dashboard')renderDashboard();if(name==='convocazioni')renderConvocations();if(name==='riepilogo')renderSummary();if(name==='giocatrici')renderPlayers();if(name==='dati')renderData();if(name==='calendario')renderCalendar();}  
function renderCalendar(){renderGrid();renderDetail();}  
function renderGrid(){let [y,m]=month.split('-').map(Number),date=new Date(Date.UTC(y,m-1,1,12)),days=new Date(Date.UTC(y,m,0,12)).getUTCDate();$('#month-title').textContent=fmt(month+'-01',{month:'long',year:'numeric'});$('#prev-month').disabled=month<='2026-10';$('#next-month').disabled=month>='2027-05';let pad=(date.getUTCDay()+6)%7,html='';for(let i=0;i<pad;i++)html+='<div aria-hidden="true"></div>';for(let day=1;day<=days;day++){let dt=month+'-'+String(day).padStart(2,'0'),evs=db.events.filter(e=>e.date===dt),sel=evs.some(e=>e.id===selectedId),all=evs.length?evs.every(e=>counts(e).pending===0):false,classes=['daycell'];if(evs.length)classes.push('hasevent');if(sel)classes.push('selected');if(dt===TODAY)classes.push('today');html+=`<button type="button" class="${classes.join(' ')}" data-date="${dt}" ${evs.length?'':'disabled'} aria-label="${esc(fmt(dt,{weekday:'long',day:'numeric',month:'long'}))}; ${evs.length} eventi" aria-pressed="${sel}"><span class="num">${day}</span><span class="dots">${evs.map(e=>'<i class="dot '+(e.type==='partita'?'match':'')+'"></i>').join('')}${all?'<span class="progress">✓</span>':''}</span></button>`;}$('#day-grid').innerHTML=html;$$('[data-date]').forEach(b=>b.addEventListener('click',()=>selectDate(b.dataset.date)));}  
function selectDate(date){let evs=db.events.filter(e=>e.date===date).sort((a,b)=>a.type.localeCompare(b.type));if(!evs.length)return;selectedId=evs[0].id;month=date.slice(0,7);renderCalendar();}  
function renderDetail(){
 let root=$('#detail'),e=eventFor(selectedId);
 if(!e){root.innerHTML='<div class="empty">Nessun evento selezionato.</div>';return;}
 let c=counts(e),same=db.events.filter(x=>x.date===e.date),shown=visiblePlayers();
 let options=same.length>1?`<select id="event-picker" aria-label="Seleziona evento">${same.map(x=>`<option value="${esc(x.id)}" ${x.id===e.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`:'';
 let rows=shown.map(p=>{let a=presentEntries(e.id)[p.id],s=a?.status||'';
 return `<div class="player-row"><div class="athlete"><span class="shirt">${esc(p.number||'–')}</span><div><div class="athlete-name">${esc(p.name)}</div><div class="athlete-sub">${esc(p.role||'Ruolo da assegnare')}${p.captain?' · Capitana':''}</div></div></div><div class="status-group">${statusOptions.map(k=>`<button type="button" class="status ${s===k?'on':''}" data-status="${k}" data-player="${esc(p.id)}" aria-pressed="${s===k}" title="${s===k?'Clicca per cancellare la registrazione':''}">${k==='presente'?'✓ Presente':'✕ Assente'}</button>`).join('')}</div><button type="button" class="note-btn ${a?.note?'has-note':''}" data-note-player="${esc(p.id)}" title="Nota personale per ${esc(p.name)}" aria-label="Nota per ${esc(p.name)}">✎</button></div>`;}).join('');
 let scopeText=roleFilter==='tutti'?'tutte le '+db.players.length+' giocatrici':'le '+shown.length+' giocatrici visualizzate';
 root.innerHTML=`<div class="detail-head"><div><div class="label">${e.type==='partita'?'● Partita':'● Allenamento'}</div><h3>${esc(fmt(e.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h3><p>${esc(e.name)}${e.time?' · '+esc(e.time):''}${e.place?' · '+esc(e.place):''}${e.note?' · '+esc(e.note):''}</p></div><span class="pill">${c.pending} non registrate (totale)</span></div><div class="detail-tools">${options}${roleFilterMarkup()}<span class="role-result-count">${shown.length} di ${db.players.length} giocatrici</span><button type="button" class="btn small lime" id="all-present">✓ Tutte presenti</button><button type="button" class="btn small" id="all-clear">Azzera stati</button>${e.type==='partita'?'<button type="button" class="btn small" id="edit-event">Modifica partita</button>':''}</div><div class="roster-rows">${rows||'<div class="empty">Nessuna giocatrice con questo ruolo.</div>'}</div>`;
 const roleEl=$('#detail-role-filter');roleEl.value=roleFilter;
 $$('[data-status]',root).forEach(b=>b.addEventListener('click',()=>setStatus(e.id,b.dataset.player,b.dataset.status)));
 $$('[data-note-player]',root).forEach(b=>b.addEventListener('click',()=>noteModal(e.id,b.dataset.notePlayer)));
 $('#all-present').onclick=()=>{if(!shown.length)return;if(!confirm('Segnare presenti '+scopeText+'? Gli stati già inseriti saranno sovrascritti.'))return;db.attendance[e.id]||={};for(const p of shown)db.attendance[e.id][p.id]={status:'presente',note:db.attendance[e.id][p.id]?.note||''};persist();refresh();};
 $('#all-clear').onclick=()=>{if(!shown.length)return;if(confirm('Azzerare gli stati di '+scopeText+'? Verranno eliminate anche le note associate.')){for(const p of shown)if(db.attendance[e.id])delete db.attendance[e.id][p.id];if(db.attendance[e.id]&&!Object.keys(db.attendance[e.id]).length)delete db.attendance[e.id];persist();refresh();}};
 if($('#event-picker'))$('#event-picker').onchange=ev=>{selectedId=ev.target.value;renderDetail()};
 if($('#edit-event'))$('#edit-event').onclick=()=>eventModal(e);
}
function setStatus(eid,pid,status){db.attendance[eid]||={};let old=db.attendance[eid][pid];if(old?.status===status){delete db.attendance[eid][pid];}else{db.attendance[eid][pid]={status,note:old?.note||''};}if(!Object.keys(db.attendance[eid]).length)delete db.attendance[eid];persist();refresh();}  
function refresh(){renderMetrics();if(tab==='campionato')renderChampionship();else if(tab==='dashboard')renderDashboard();else if(tab==='convocazioni')renderConvocations();else if(tab==='calendario')renderCalendar();else if(tab==='riepilogo')renderSummary();else if(tab==='giocatrici')renderPlayers();else renderData();}  
function renderSummary(){let body='';for(const p of visiblePlayers()){let c=playerStats(p,filter),rate=c.rate;body+=`<tr><td><strong>${esc(p.name)}</strong><br><span class="smallprint">#${esc(p.number)} · ${esc(p.role||'Ruolo da assegnare')}</span></td><td>${c.present}</td><td>${c.absent}</td><td>${c.pending}</td><td>${rate===null?'—':`<strong>${rate}%</strong><div class="progress-track"><div class="progress-fill" style="width:${rate}%"></div></div>`}</td></tr>`;}$('#summary-body').innerHTML=body||'<tr><td colspan="5" class="empty">Nessuna giocatrice con questo ruolo.</td></tr>';$$('#summary-filters button').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));syncRoleFilters();}
function renderPlayers(){let shown=visiblePlayers();$('#player-count-label').textContent=shown.length+' di '+db.players.length+' giocatrici · Anagrafica iniziale tratta dal CAMP3 del 14/11/2026.';let lastRole=null,html='';for(const p of shown){let role=roleOptions.includes(p.role)?p.role:'';if(role!==lastRole){html+=`<h3 class="role-group-heading">${esc(roleLabels[role])}</h3>`;lastRole=role;}html+=`<div class="card player-card"><div class="big-shirt">${esc(p.number||'–')}</div><h3>${esc(p.name)}</h3><p>${esc(p.role||'Ruolo da assegnare')}${p.captain?' · Capitana':''}</p><p>Nata il ${p.birth?esc(fmt(p.birth,{day:'2-digit',month:'2-digit',year:'numeric'})):'—'}</p><button type="button" class="btn small" data-edit-player="${esc(p.id)}">Modifica scheda →</button></div>`;}$('#player-cards').innerHTML=html||'<div class="empty">Nessuna giocatrice con questo ruolo.</div>';$$('[data-edit-player]').forEach(b=>b.onclick=()=>playerModal(db.players.find(p=>p.id===b.dataset.editPlayer)));syncRoleFilters();}
function renderData(){$('#data-info').textContent='Ultima modifica locale: '+(db.updatedAt?new Date(db.updatedAt).toLocaleString('it-IT'):'nessuna modifica ancora registrata')+' · '+db.events.length+' eventi · '+db.players.length+' giocatrici.';}  
function modal(title,description,inner,submitText,submit,extra=''){let root=$('#modal-root');root.innerHTML=`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><h2 id="dialog-title">${esc(title)}</h2><p>${esc(description)}</p><form class="form" id="dialog-form">${inner}<div class="actions">${extra}<button type="button" class="btn" id="close-modal">Annulla</button><button type="submit" class="btn primary">${esc(submitText)}</button></div></form></div></div>`;let backdrop=$('.modal-backdrop',root);$('#close-modal').onclick=closeModal;backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal()});$('#dialog-form').onsubmit=e=>{e.preventDefault();submit(new FormData(e.target));};root.querySelector('input,select,textarea,button')?.focus();}  
function closeModal(){$('#modal-root').replaceChildren()}document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});  
function noteModal(eid,pid){let p=db.players.find(x=>x.id===pid),old=presentEntries(eid)[pid];modal('Nota · '+p.name,'Aggiungi un dettaglio alla situazione della giocatrice per questa data.',`<label>Nota<textarea name="note" maxlength="500" placeholder="Es. visita medica, impegno lavorativo…">${esc(old?.note||'')}</textarea></label>`,'Salva nota',f=>{let note=String(f.get('note')).trim();if(!old&&!note){closeModal();return;}db.attendance[eid]||={};if(!old){toast('Seleziona prima lo stato di presenza per salvare una nota.');return;}db.attendance[eid][pid]={...old,note};persist();closeModal();refresh();});}  
function playerModal(p){let editing=!!p;modal(editing?'Modifica giocatrice':'Nuova giocatrice','Modifica i dati essenziali della scheda.',`<label>Nome e cognome<input required name="name" maxlength="150" value="${esc(p?.name||'')}"></label><div class="two"><label>Numero maglia<input name="number" maxlength="5" value="${esc(p?.number||'')}"></label><label>Data di nascita<input type="date" name="birth" value="${esc(p?.birth||'')}"></label></div><label>Ruolo<select name="role"><option value="">Seleziona un ruolo</option>${roleOptions.map(r=>`<option value="${r}" ${p?.role===r?'selected':''}>${r}</option>`).join('')}</select></label>`,'Salva scheda',f=>{let obj={id:p?.id||'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:String(f.get('name')).trim(),number:String(f.get('number')).trim(),birth:String(f.get('birth')).trim(),role:String(f.get('role')).trim()};if(!roleOptions.includes(obj.role)&&obj.role!==''){toast('Seleziona un ruolo valido.');return;}if(!obj.name){toast('Inserisci il nome.');return;}if(editing)Object.assign(p,obj);else db.players.push(obj);persist();closeModal();refresh();toast('Scheda salvata');},editing?'<button class="btn danger" type="button" id="delete-player">Elimina</button>':'');if(editing)$('#delete-player').onclick=()=>{if(confirm('Eliminare '+p.name+' e tutte le sue registrazioni?')){db.players=db.players.filter(x=>x.id!==p.id);for(const entries of Object.values(db.attendance))delete entries[p.id];for(const entries of Object.values(db.convocations||{}))delete entries[p.id];persist();closeModal();refresh();}};}  
function eventModal(e){let editing=!!e;modal(editing?'Modifica partita':'Aggiungi partita','Puoi modificare questa partita. Gli aggiornamenti al calendario FIPAV non sono automatici.',`<label>Descrizione / avversaria<input required name="name" maxlength="150" placeholder="Es. Ostia vs Seven Sport" value="${esc(e?.name||'')}"></label><div class="two"><label>Data<input required name="date" type="date" value="${esc(e?.date||'2027-01-01')}"></label><label>Ora (facoltativa)<input name="time" type="time" value="${esc(e?.time||'')}"></label></div><label>Luogo<input name="place" maxlength="150" placeholder="Casa / trasferta / palestra" value="${esc(e?.place||'')}"></label><label>Note evento<textarea name="note" maxlength="500">${esc(e?.note||'')}</textarea></label>`,'Salva partita',f=>{let date=String(f.get('date')),name=String(f.get('name')).trim();if(!date||!name)return;let obj={id:e?.id||'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),type:'partita',date,name,time:String(f.get('time')),place:String(f.get('place')).trim(),note:String(f.get('note')).trim()};if(editing)Object.assign(e,obj);else db.events.push(obj);db.events.sort(eventSort);selectedId=obj.id;month=date.slice(0,7);persist();closeModal();refresh();toast('Partita salvata');},editing?'<button class="btn danger" type="button" id="delete-event">Elimina</button>':'');if(editing)$('#delete-event').onclick=()=>{if(confirm('Eliminare la partita e tutte le sue presenze?')){db.events=db.events.filter(x=>x.id!==e.id);delete db.attendance[e.id];if(db.convocations)delete db.convocations[e.id];selectedId=db.events.find(x=>x.date===e.date)?.id||db.events[0]?.id||null;month=eventFor(selectedId)?.date.slice(0,7)||'2027-01';persist();closeModal();refresh();}};}  
function bulkModal(){modal('Presenze su più date','Applica uno stato a una giocatrice per gli eventi inclusi nell’intervallo (anche partite). Sovrascrive gli stati già inseriti in quelle date.',`<label>Giocatrice<select name="pid" required>${sortedPlayers().map(p=>`<option value="${esc(p.id)}">${esc(roleLabels[p.role]||'Senza ruolo')} · ${esc(p.name)}</option>`).join('')}</select></label><div class="two"><label>Dal<input type="date" name="from" value="${esc(eventFor(selectedId)?.date||START)}" required></label><label>Al<input type="date" name="to" value="${esc(eventFor(selectedId)?.date||END)}" required></label></div><label>Stato<select name="status"><option value="assente">Assente</option><option value="presente">Presente</option></select></label><label>Motivo (facoltativo)<textarea name="note" maxlength="500"></textarea></label>`,'Applica alle date',f=>{let from=String(f.get('from')),to=String(f.get('to')),pid=String(f.get('pid')),status=String(f.get('status')),note=String(f.get('note')).trim();if(from>to){toast('La data finale deve seguire quella iniziale.');return;}let evs=db.events.filter(e=>e.date>=from&&e.date<=to);if(!evs.length){toast('Nessun allenamento o partita nell’intervallo.');return;}if(!confirm(`Applicare “${status}” a ${evs.length} eventi? Gli stati esistenti della giocatrice nelle date interessate verranno sovrascritti.`))return;for(const e of evs){db.attendance[e.id]||={};db.attendance[e.id][pid]={status,note};}persist();closeModal();refresh();toast('Aggiornati '+evs.length+' eventi');});}  
function download(name,text,type){let blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}  
function exportCsv(){let rows=[['Data','Tipo','Evento','Numero maglia','Giocatrice','Ruolo','Stato','Nota','Convocazione']];for(const e of [...db.events].sort(eventSort))for(const p of sortedPlayers()){let a=presentEntries(e.id)[p.id],c=db.convocations?.[e.id]?.[p.id];rows.push([e.date,e.type,e.name,p.number,p.name,p.role||'',a?.status||'non registrato',a?.note||'',e.type==='partita'?(c===true?'convocata':c===false?'non convocata':'da definire'):'']);}let text='\ufeff'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\r\n');download('presenze_ostia_volley_2026-27.csv',text,'text/csv;charset=utf-8');}  
$$('.nav button').forEach(b=>b.onclick=()=>goTab(b.dataset.tab));$('#prev-month').onclick=()=>{let [y,m]=month.split('-').map(Number);month=iso(new Date(Date.UTC(y,m-2,1,12))).slice(0,7);renderGrid();};$('#next-month').onclick=()=>{let [y,m]=month.split('-').map(Number);month=iso(new Date(Date.UTC(y,m,1,12))).slice(0,7);renderGrid();};$('#go-today').onclick=()=>{let e=db.events.find(e=>e.date>=TODAY)||db.events.at(-1);if(e){selectedId=e.id;month=e.date.slice(0,7);renderCalendar();}};$('#new-match').onclick=()=>eventModal(null);$('#bulk-open').onclick=bulkModal;$('#new-player').onclick=()=>playerModal(null);$('#convocations-match').onchange=e=>{selectedMatchId=e.target.value;renderConvocations();};$$('#summary-filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderSummary()});document.addEventListener('change',e=>{if(e.target.matches('[data-role-filter]')){const id=e.target.id;roleFilter=e.target.value;refresh();document.getElementById(id)?.focus();}});$('#backup-json').onclick=()=>download('backup_ostia_volley_'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(db,null,2),'application/json');$('#restore-trigger').onclick=()=>$('#restore-file').click();$('#restore-file').onchange=async e=>{let f=e.target.files?.[0];if(!f)return;try{if(f.size>4000000)throw Error('File troppo grande');let other=migrateCalendar(normalize(JSON.parse(await f.text())));if(confirm('Ripristinare il backup? Tutti i dati attuali saranno sostituiti.')){let previous=db;db=other;selectedMatchId=null;if(!persist()){db=previous;throw Error('Non è stato possibile salvare il backup');}selectedId=db.events[0]?.id||null;month=eventFor(selectedId)?.date.slice(0,7)||'2027-01';refresh();toast('Backup ripristinato');}}catch(err){alert('Importazione non riuscita: '+err.message);}e.target.value='';};$('#export-csv').onclick=exportCsv;$('#reset-data').onclick=()=>{if(confirm('ATTENZIONE: eliminare tutte le registrazioni e ripristinare il registro iniziale? Esporta prima un backup.')){db={...db,attendance:{},convocations:{},updatedAt:null};selectedMatchId=null;selectedId=db.events.find(e=>e.date>=TODAY)?.id||db.events[0]?.id||null;month=eventFor(selectedId)?.date.slice(0,7)||'2027-01';persist();refresh();toast('Registro ripristinato');}};  

const INITIAL_STANDINGS=[{"team": "NUOVAVOLLEYOSTIA", "points": 30, "played": 10, "won": 10, "lost": 0, "setsWon": 30, "setsLost": 4, "setRatio": 7.5, "pointsFor": 848, "pointsAgainst": 601, "pointRatio": 1.41}, {"team": "ACSD ITALO SVEVO", "points": 24, "played": 10, "won": 8, "lost": 2, "setsWon": 25, "setsLost": 9, "setRatio": 2.78, "pointsFor": 807, "pointsAgainst": 662, "pointRatio": 1.22}, {"team": "INVICTA ROMA VOLLEY", "points": 24, "played": 10, "won": 8, "lost": 2, "setsWon": 27, "setsLost": 11, "setRatio": 2.45, "pointsFor": 883, "pointsAgainst": 713, "pointRatio": 1.24}, {"team": "CIAMPINO D", "points": 23, "played": 10, "won": 8, "lost": 2, "setsWon": 25, "setsLost": 10, "setRatio": 2.5, "pointsFor": 813, "pointsAgainst": 689, "pointRatio": 1.18}, {"team": "ASD PALLAVOLO VELLETRI", "points": 20, "played": 10, "won": 7, "lost": 3, "setsWon": 22, "setsLost": 15, "setRatio": 1.47, "pointsFor": 841, "pointsAgainst": 797, "pointRatio": 1.06}, {"team": "SAN NILO GROTTAFERRATA", "points": 19, "played": 10, "won": 7, "lost": 3, "setsWon": 23, "setsLost": 14, "setRatio": 1.64, "pointsFor": 813, "pointsAgainst": 771, "pointRatio": 1.05}, {"team": "ASD ROMA CENTRO", "points": 16, "played": 10, "won": 4, "lost": 6, "setsWon": 21, "setsLost": 18, "setRatio": 1.17, "pointsFor": 815, "pointsAgainst": 803, "pointRatio": 1.01}, {"team": "SEVEN VOLLEY&SPORT", "points": 12, "played": 10, "won": 4, "lost": 6, "setsWon": 18, "setsLost": 23, "setRatio": 0.78, "pointsFor": 878, "pointsAgainst": 937, "pointRatio": 0.94}, {"team": "BCC COLLI ALBANI VOLLEY SCHOOL GENZANO", "points": 12, "played": 10, "won": 4, "lost": 6, "setsWon": 17, "setsLost": 22, "setRatio": 0.77, "pointsFor": 832, "pointsAgainst": 873, "pointRatio": 0.95}, {"team": "VIRTUS INVICTA POMEZIA", "points": 11, "played": 10, "won": 4, "lost": 6, "setsWon": 15, "setsLost": 23, "setRatio": 0.65, "pointsFor": 769, "pointsAgainst": 831, "pointRatio": 0.93}, {"team": "DIAGNOSTIC GROUP OSTIA", "points": 9, "played": 10, "won": 3, "lost": 7, "setsWon": 14, "setsLost": 24, "setRatio": 0.58, "pointsFor": 794, "pointsAgainst": 855, "pointRatio": 0.93}, {"team": "TVL ANGUILLARA G", "points": 7, "played": 10, "won": 3, "lost": 7, "setsWon": 11, "setsLost": 26, "setRatio": 0.42, "pointsFor": 663, "pointsAgainst": 839, "pointRatio": 0.79}, {"team": "BIZZAGLIA PALLAVOLO POMEZIA", "points": 2, "played": 10, "won": 0, "lost": 10, "setsWon": 8, "setsLost": 30, "setRatio": 0.27, "pointsFor": 723, "pointsAgainst": 885, "pointRatio": 0.82}, {"team": "PALLAVOLO ALBANO ALBALONGA", "points": 1, "played": 10, "won": 0, "lost": 10, "setsWon": 3, "setsLost": 30, "setRatio": 0.1, "pointsFor": 578, "pointsAgainst": 801, "pointRatio": 0.72}];
let championshipFilter='tutte';
function renderChampionship(){
 const standings=Array.isArray(db.standings)?db.standings:INITIAL_STANDINGS;
 $('#standings-updated').textContent=db.standingsUpdatedAt?'Aggiornata '+new Date(db.standingsUpdatedAt).toLocaleString('it-IT'):'Classifica FIPAV dopo 10 partite per squadra (screenshot)';
 $('#standings-body').innerHTML=standings.map((s,i)=>`<tr class="${s.team==='DIAGNOSTIC GROUP OSTIA'?'ostia-highlight':''}"><td>${i+1}</td><td>${esc(s.team)}</td><td><b>${s.points}</b></td><td>${s.played}</td><td>${s.won}</td><td>${s.lost}</td><td>${s.setsWon}</td><td>${s.setsLost}</td><td>${s.setRatio.toFixed(2).replace('.',',')}</td><td>${s.pointsFor}</td><td>${s.pointsAgainst}</td><td>${s.pointRatio.toFixed(2).replace('.',',')}</td></tr>`).join('');
 const matches=matchEvents().filter(e=>{const m=OFFICIAL_MATCHES.find(x=>x.id===e.id);return championshipFilter==='tutte'||championshipFilter==='future'&&e.date>=TODAY||championshipFilter==='passate'&&e.date<TODAY||championshipFilter==='casa'&&m?.home==='DIAGNOSTIC GROUP OSTIA'||championshipFilter==='trasferta'&&m&&m.home!=='DIAGNOSTIC GROUP OSTIA';});
 $('#championship-matches').innerHTML=matches.map(e=>{const m=OFFICIAL_MATCHES.find(x=>x.id===e.id);return `<tr><td>${m?.round||'—'}</td><td>${esc(fmt(e.date,{day:'2-digit',month:'2-digit',year:'numeric'}))}</td><td>${esc(e.time||'—')}</td><td>${esc(m?m.home+' vs '+m.away:e.name)}</td><td>${m?(m.home==='DIAGNOSTIC GROUP OSTIA'?'Casa':'Trasferta'):'—'}</td><td>${esc(e.place||'—')}</td><td>${esc(e.note||'—')}</td><td><button class="btn small" data-open-match="${esc(e.id)}">Convocazioni</button></td></tr>`;}).join('')||'<tr><td colspan="8">Nessuna partita.</td></tr>';
 $$('[data-open-match]').forEach(b=>b.onclick=()=>{selectedMatchId=b.dataset.openMatch;goTab('convocazioni');});
}
$('#matches-filter').onchange=e=>{championshipFilter=e.target.value;renderChampionship();};
$('#standings-import').onclick=()=>$('#standings-file').click();
$('#standings-file').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{
 if(file.size>100000)throw Error('File troppo grande');const parsed=JSON.parse(await file.text());const data=Array.isArray(parsed)?parsed:parsed.standings;
 const fields=['points','played','won','lost','setsWon','setsLost','setRatio','pointsFor','pointsAgainst','pointRatio'];
 if(!Array.isArray(data)||data.length!==14||data.some(x=>!x||typeof x.team!=='string'||!x.team.trim()||x.team.length>120||fields.some(k=>typeof x[k]!=='number'||!Number.isFinite(x[k])||x[k]<0||x[k]>100000)))throw Error('Sono richieste 14 squadre e tutte le colonne numeriche.');
 if(new Set(data.map(x=>x.team.toUpperCase())).size!==14||!data.some(x=>x.team.toUpperCase()==='DIAGNOSTIC GROUP OSTIA'))throw Error('Squadre duplicate o Ostia mancante.');
 if(!confirm('Aggiornare la classifica e salvarla su GitHub?'))return;
 db.standings=data;db.standingsUpdatedAt=new Date().toISOString();persist();renderChampionship();toast('Classifica aggiornata. Controlla la sincronizzazione.');
 }catch(err){alert('Importazione fallita: '+err.message);}finally{e.target.value='';}};

installConnectionUi();  
})();  
