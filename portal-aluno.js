import {studentPortal} from './student-portal-config.js';
const button=document.getElementById('create-account'),status=document.getElementById('home-status');
const invite=new URLSearchParams(location.hash.slice(1)).get('codigo');
const code=/^[0-9a-f]{48}$/.test(invite||'')?invite:(Date.parse(studentPortal.expiresAt)>Date.now()?studentPortal.registrationCode:'');
if(/^[0-9a-f]{48}$/.test(code)){
 const url=new URL('cadastro.html',location.href);url.hash='codigo='+code;button.href=url.href;button.removeAttribute('aria-disabled');
}else{status.textContent='Novas inscrições estão temporariamente fechadas. Se já possui uma conta, use “Já tenho conta”. Para se cadastrar, fale com o professor.';}
