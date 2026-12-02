// A sessão permanece na memória da Área do Aluno, sem cópia de credenciais.
const status=document.getElementById('cloud-status');
const bridge=window.parent!==window?window.parent.chemistryPortal:null;
if(!bridge){location.replace('../aluno.html');}else{
 const values={};let queue=Promise.resolve();let failed=false;let saving=0;
 const key=track=>'chemistry-pending:'+bridge.userId+':'+track;
 const persist=(track,text)=>{
  values[track]=text;
  try{localStorage.setItem(key(track),text);}catch{}
  status.textContent='Salvando progresso…';saving++;
  queue=queue.catch(()=>{}).then(async()=>{
   try{
    await bridge.save(track,JSON.parse(text));
    try{if(localStorage.getItem(key(track))===text)localStorage.removeItem(key(track));}catch{}
    failed=false;status.textContent='Progresso salvo na sua conta.';
   }catch{failed=true;status.textContent='Não foi possível sincronizar. Seu progresso está pendente neste navegador. Use “Tentar sincronizar” antes de sair.';}finally{saving--;}
  });
 };
 const retry=document.createElement('button');retry.textContent='Tentar sincronizar';retry.type='button';retry.style.margin='8px';retry.onclick=()=>{
  for(const track of ['children','advanced']){let pending;try{pending=localStorage.getItem(key(track));}catch{}if(pending)persist(track,pending);}
 };status.after(retry);
 try{
  const rows=await bridge.load();for(const row of rows)values[row.track]=JSON.stringify(row.payload);
  window.chemistryStore={get:track=>values[track]||null,set:persist};
  status.textContent='Progresso conectado à sua conta.';
  for(const track of ['children','advanced']){let pending;try{pending=localStorage.getItem(key(track));}catch{}if(pending)persist(track,pending);}
  document.addEventListener('click',e=>{const link=e.target.closest('a[href="../aluno.html"]');if(link&&bridge.openArea){e.preventDefault();bridge.openArea();}});
  const script=document.createElement('script');script.src='app.js';document.body.append(script);
  window.addEventListener('online',()=>retry.click());
  window.addEventListener('beforeunload',e=>{if(failed||saving){e.preventDefault();e.returnValue='';}});
 }catch{status.textContent='Não foi possível carregar seu progresso. Volte à Área do Aluno, entre novamente e confira sua conexão.';}
}
