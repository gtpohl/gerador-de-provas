import {studentPortal} from './student-portal-config.js';
const button=document.getElementById('create-account'),status=document.getElementById('home-status');
if(/^[0-9a-f]{48}$/.test(studentPortal.registrationCode)&&Date.parse(studentPortal.expiresAt)>Date.now()){
 const url=new URL('cadastro.html',location.href);url.hash='codigo='+studentPortal.registrationCode;button.href=url.href;button.removeAttribute('aria-disabled');
}else{status.textContent='Novas inscrições estão temporariamente fechadas. Se já possui uma conta, use “Já tenho conta”. Para se cadastrar, fale com o professor.';}
