import {recover,resetRecovery,sendVerification,verifyEmail} from './portal-api.js';
const $=id=>document.getElementById(id);
const origin=new URLSearchParams(location.search).get('origem');
const destination=origin==='professor'?'professor-cadastros.html':origin==='avaliacoes'?'professor.html':'aluno.html';
$('back').href=destination;$('done').href=destination;
let email='',busy=false;
const status=s=>$('status').textContent=s;
const clear=()=>{for(const id of ['otp','new-password','confirm-password'])$(id).value='';};
function toggleBusy(v){busy=v;for(const b of document.querySelectorAll('form button'))b.disabled=v;}
$('send').onsubmit=async e=>{
 e.preventDefault();if(busy)return;toggleBusy(true);status('Solicitando código…');
 try{const candidate=$('email').value.trim().toLowerCase();await recover(candidate);email=candidate;$('send').hidden=true;$('reset-code').hidden=false;$('otp').focus();status('');}
 catch(e){status(e.message);}finally{toggleBusy(false);}
};
$('reset-code').onsubmit=async e=>{
 e.preventDefault();if(busy)return;
 const p=$('new-password').value;
 if(p!==$('confirm-password').value){status('As senhas não coincidem.');return;}
 if(p.length<8||p.length>128||!/[a-z]/.test(p)||!/[A-Z]/.test(p)||!/[0-9]/.test(p)||! /[^A-Za-z0-9]/.test(p)){status('Escolha uma senha forte.');return;}
 toggleBusy(true);status('Validando código…');
 try{await resetRecovery(email,$('otp').value,p);clear();$('reset-code').hidden=true;$('verify-code').hidden=false;$('done').hidden=false;status('Senha redefinida. Se seu e-mail ainda não foi confirmado, confirme abaixo.');}
 catch(e){clear();status(e.message);}finally{toggleBusy(false);}
};
$('restart').onclick=()=>{if(busy)return;clear();email='';$('reset-code').hidden=true;$('send').hidden=false;status('');$('email').focus();};

$('confirm-only').onclick=()=>{if(busy)return;const field=$('email');if(!field.checkValidity()){field.reportValidity();return;}email=field.value.trim().toLowerCase();$('send').hidden=true;$('verify-code').hidden=false;status('Solicite o código de confirmação.');};
$('send-verify').onclick=async()=>{if(busy)return;toggleBusy(true);try{await sendVerification(email);status('Se o endereço estiver habilitado, confira seu e-mail.');$('verify-otp').focus();}catch(e){status(e.message);}finally{toggleBusy(false);}};
$('verify-code').onsubmit=async e=>{e.preventDefault();if(busy)return;toggleBusy(true);try{await verifyEmail(email,$('verify-otp').value);$('verify-otp').value='';$('email').value='';email='';$('verify-code').hidden=true;$('done').hidden=false;status('E-mail confirmado. Entre com sua senha.');}catch(e){$('verify-otp').value='';status(e.message);}finally{toggleBusy(false);}};
