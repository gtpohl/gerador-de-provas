import {edge} from './portal-api.js';
const $=id=>document.getElementById(id),code=new URLSearchParams(location.hash.slice(1)).get('codigo')||new URLSearchParams(location.search).get('codigo');
if(!code){$('submit').disabled=true;$('status').textContent='Abra o link de cadastro fornecido pelo professor. O link precisa conter o código da sua inscrição.';}
$('signup').onsubmit=async e=>{e.preventDefault();$('submit').disabled=true;try{const r=await edge({action:'submit',code,name:$('name').value,class_name:$('class_name').value,email:$('email').value,website:$('website').value});$('status').textContent=r.message+(r.ra?'\nSeu RA: '+r.ra+'. Anote para referência.':'');$('signup').reset();$('signup').hidden=true;}catch(e){$('status').textContent=e.message;$('submit').disabled=false;}};
