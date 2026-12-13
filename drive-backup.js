/* Local IndexedDB durability + Google Drive appDataFolder automatic backup.
 * Configure a Google OAuth Web client ID in Settings before Drive backup can run.
 */
(function(){
  'use strict';
  const DB='irmps_local_db', STORE='kv', KEY='result_bundle_v1';
  const CFG='irmps_drive_client_id_v1', FILE='irmps_auto_backup.json';
  let dbPromise;
  function db(){
    if(!dbPromise) dbPromise=new Promise((resolve,reject)=>{
      const req=indexedDB.open(DB,1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE)};
      req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error);
    });
    return dbPromise;
  }
  async function putLocal(bundle,key){try{const d=await db();await new Promise((res,rej)=>{const tx=d.transaction(STORE,'readwrite');tx.objectStore(STORE).put(bundle,key||KEY);tx.oncomplete=res;tx.onerror=()=>rej(tx.error)});}catch(e){console.warn('IndexedDB mirror failed',e)}}
  async function getLocal(){try{const d=await db();return await new Promise((res,rej)=>{const r=d.transaction(STORE).objectStore(STORE).get(KEY);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error)})}catch(e){return null}}
  function bundle(){const b=typeof window.irmpsGetBackupBundle==='function'?window.irmpsGetBackupBundle():{version:2,exportedAt:new Date().toISOString(),school:null,data:null}; b.localSettings={certOptions:localStorage.getItem('irmps_cert_opts'),samUI:localStorage.getItem('irmps_sam_ui_v1'),casUI:localStorage.getItem('irmps_cas_ui_v1')}; return b;}
  const originalSave=window.saveData;
  window.saveData=function(){
    if(typeof originalSave==='function')originalSave();
    try{putLocal(bundle())}catch(e){}
    scheduleDriveBackup();
  };
  function status(s){const el=document.getElementById('driveBackupStatus');if(el)el.textContent=s;}
  function clientId(){return localStorage.getItem(CFG)||''}
  const FLAG='irmps_drive_connected_v1';
  let token=null, tokenExp=0, timer=null, busy=false, pending=false, armed=false;
  const errMsg=e=>({popup_failed_to_open:'পপ-আপ খোলেনি (ব্রাউজার ব্লক করেছে)',popup_closed:'Google উইন্ডো বন্ধ করা হয়েছে',access_denied:'অনুমতি দেওয়া হয়নি',origin_mismatch:'অ্যাপের ঠিকানা Google Cloud-এর Authorized JavaScript origins-এ মেলেনি'}[e&&e.message]||(e&&e.message)||String(e));
  function tokenValid(){return !!token&&Date.now()<tokenExp}
  // একবার ট্যাপ/ক্লিক করলেই (ব্রাউজার যাতে পপ-আপ ব্লক না করে) টোকেন নবায়ন করে ব্যাকআপ চালায়
  function armGesture(){if(armed)return;armed=true;
    const h=()=>{armed=false;document.removeEventListener('click',h,true);
      getToken().then(()=>pending?uploadBackup():null).catch(e=>status('Drive সংযোগ লাগবে — "Google Drive সংযোগ / Backup" বাটন চাপুন ('+errMsg(e)+')'))};
    document.addEventListener('click',h,true)}
  function scheduleDriveBackup(){if(!clientId())return;pending=true;clearTimeout(timer);timer=setTimeout(tryUpload,1800)}
  async function tryUpload(){
    if(!clientId())return;
    try{
      if(!tokenValid()){
        if(!localStorage.getItem(FLAG)){status('Drive সংযোগ দেওয়া হয়নি — সেটিংসে "Google Drive সংযোগ / Backup" বাটন চাপুন');return}
        try{await getToken()}catch(e){status('Drive ব্যাকআপ অপেক্ষায় — স্ক্রিনে একবার ট্যাপ করলে স্বয়ংক্রিয়ভাবে সম্পন্ন হবে');armGesture();return}
      }
      await uploadBackup();
    }catch(e){console.error(e);status('Drive ব্যাকআপ হয়নি: '+errMsg(e))}
  }
  function getToken(){return new Promise((resolve,reject)=>{
    if(!clientId())return reject(new Error('প্রথমে Google OAuth Client ID সংরক্ষণ করুন'));
    if(!window.google||!google.accounts||!google.accounts.oauth2)return reject(new Error('Google sign-in library লোড হয়নি; ইন্টারনেট সংযোগ পরীক্ষা করুন'));
    let done=false;
    const fin=(fn,v)=>{if(done)return;done=true;clearTimeout(to);fn(v)};
    const to=setTimeout(()=>fin(reject,new Error('Google থেকে সাড়া পাওয়া যায়নি (পপ-আপ ব্লক হতে পারে)')),120000);
    const c=google.accounts.oauth2.initTokenClient({client_id:clientId(),scope:'https://www.googleapis.com/auth/drive.appdata',
      callback:r=>{if(r.error)fin(reject,new Error(r.error_description||r.error));else{token=r.access_token;tokenExp=Date.now()+Math.max(60,(+r.expires_in||3600)-120)*1000;localStorage.setItem(FLAG,'1');fin(resolve,token)}},
      error_callback:e=>fin(reject,new Error((e&&e.type)||'popup_failed_to_open'))});
    c.requestAccessToken({prompt:localStorage.getItem(FLAG)?'':'consent'});
  })}
  async function api(url,opts={},retry=true){const t=tokenValid()?token:await getToken();const r=await fetch(url,{...opts,headers:{Authorization:'Bearer '+t,...(opts.headers||{})}});if(r.status===401&&retry){token=null;await getToken();return api(url,opts,false)}if(!r.ok)throw new Error('Google Drive API '+r.status+': '+(await r.text()).slice(0,180));return r.status===204?null:r.json()}
  async function uploadBackup(){if(busy)return;busy=true;pending=false;status('Google Drive-এ ব্যাকআপ হচ্ছে…');try{
    const found=await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q='+encodeURIComponent("name='"+FILE+"' and trashed=false")+'&fields=files(id,name,modifiedTime)');
    const local=bundle();
    const hasRes=o=>!!(o&&o.data&&o.data.results&&Object.keys(o.data.results).length);
    if(found.files?.length&&!hasRes(local)){
      // এই ডিভাইসে কোনো ফলাফল নেই; Drive-এ ফলাফলসহ ব্যাকআপ থাকলে সেটি ওভাররাইট করা হবে না
      let remote=null;try{remote=await api('https://www.googleapis.com/drive/v3/files/'+found.files[0].id+'?alt=media')}catch(e){}
      if(hasRes(remote)){status('⚠️ এই ডিভাইসে ফলাফল নেই, কিন্তু Drive-এ ফলাফলসহ ব্যাকআপ আছে — পুরনো ব্যাকআপ রক্ষা করতে আপলোড বন্ধ আছে। «Drive থেকে রিস্টোর» বাটন চাপুন।');return}
    }
    const body=JSON.stringify(local);const boundary='irmps_'+Math.random().toString(36).slice(2);
    const meta={name:FILE,mimeType:'application/json'};if(!found.files?.length)meta.parents=['appDataFolder'];
    const multipart='--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+boundary+'\r\nContent-Type: application/json\r\n\r\n'+body+'\r\n--'+boundary+'--';
    const url='https://www.googleapis.com/upload/drive/v3/files'+(found.files?.length?'/'+found.files[0].id:'')+'?uploadType=multipart&fields=id,modifiedTime';
    await api(url,{method:found.files?.length?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body:multipart});
    status('✅ সর্বশেষ ব্যাকআপ Google Drive-এ সংরক্ষিত: '+new Date().toLocaleString('bn-BD'));
  }catch(e){pending=true;throw e}finally{busy=false}}
  async function connect(){try{status('Google-এর অনুমতি অপেক্ষা করা হচ্ছে… (পপ-আপ খুললে অনুমতি দিন)');await getToken();status('Google Drive সংযুক্ত। ব্যাকআপ শুরু হচ্ছে…');await uploadBackup();}catch(e){status('সংযোগ সমস্যা: '+errMsg(e));alert(errMsg(e))}}
  async function restore(){
    const btn=document.getElementById('driveRestoreBtn');
    try{
      if(btn)btn.disabled=true;
      status('Drive থেকে ব্যাকআপ খোঁজা হচ্ছে…');
      const found=await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&orderBy=modifiedTime desc&q='+encodeURIComponent("name='"+FILE+"' and trashed=false")+'&fields=files(id,name,modifiedTime)');
      if(!found.files||!found.files.length){status('Drive-এ কোনো ব্যাকআপ পাওয়া যায়নি।');alert('Google Drive-এ কোনো ব্যাকআপ পাওয়া যায়নি।');return}
      const f=found.files[0];
      status('ব্যাকআপ ডাউনলোড হচ্ছে…');
      const b=await api('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media');
      if(!b||!b.data||!Array.isArray(b.data.students))throw new Error('Drive-এর ব্যাকআপ ফাইলটি অবৈধ');
      const cur=bundle(), curN=(cur.data&&cur.data.students||[]).length;
      const when=new Date(f.modifiedTime).toLocaleString('bn-BD');
      const msg='Drive ব্যাকআপ:\n• সময়: '+when+'\n• শিক্ষার্থী: '+b.data.students.length+' জন\n\nএই ডিভাইসের বর্তমান ডাটা: '+curN+' জন শিক্ষার্থী।\n\nবর্তমান সব ডাটা মুছে Drive-এর ব্যাকআপ লোড হবে। নিশ্চিত?';
      if(!confirm(msg)){status('রিস্টোর বাতিল করা হয়েছে।');return}
      await putLocal(cur,'pre_restore_copy');
      if(typeof window.irmpsApplyBackupBundle!=='function')throw new Error('রিস্টোর ফাংশন পাওয়া যায়নি');
      window.irmpsApplyBackupBundle(b);
      const ls=b.localSettings||{};
      [['irmps_cert_opts','certOptions'],['irmps_sam_ui_v1','samUI'],['irmps_cas_ui_v1','casUI']].forEach(([k,n])=>{try{if(ls[n]!=null)localStorage.setItem(k,ls[n])}catch(e){}});
      status('✅ রিস্টোর সম্পন্ন ('+b.data.students.length+' জন শিক্ষার্থী)। অ্যাপ রিলোড হচ্ছে…');
      setTimeout(()=>location.reload(),900);
    }catch(e){console.error(e);status('রিস্টোর সমস্যা: '+errMsg(e));alert('রিস্টোর সমস্যা: '+errMsg(e))}
    finally{if(btn)btn.disabled=false}
  }
  function saveSettings(){const v=document.getElementById('driveClientId').value.trim();if(!v){alert('Google OAuth Client ID দিন');return}if(v!==clientId()){localStorage.removeItem(FLAG);token=null;tokenExp=0}localStorage.setItem(CFG,v);alert('Client ID সংরক্ষিত হয়েছে। এখন Google Drive সংযোগ করুন।')}
  function init(){const input=document.getElementById('driveClientId');if(input)input.value=clientId();const b=document.getElementById('driveConnectBtn');if(b)b.addEventListener('click',connect);const rb=document.getElementById('driveRestoreBtn');if(rb)rb.addEventListener('click',restore);const s=document.getElementById('driveSaveClientBtn');if(s)s.addEventListener('click',saveSettings);
    // Keep a durable IndexedDB mirror and attempt Drive backup on each app open.
    putLocal(bundle());if(!clientId())status('প্রথমবার Google OAuth Client ID সেট করে Drive সংযোগ করুন।');else if(!localStorage.getItem(FLAG))status('Client ID সংরক্ষিত। এখন "Google Drive সংযোগ / Backup" বাটন চাপুন।');else{status('Drive ব্যাকআপের জন্য সংযোগ যাচাই হচ্ছে…');pending=true;setTimeout(tryUpload,2200)}
  }
  window.addEventListener('load',init);
  window.irmpsLocalBackup={getLocal,putLocal}; window.irmpsTriggerDriveBackup=scheduleDriveBackup;
})();
