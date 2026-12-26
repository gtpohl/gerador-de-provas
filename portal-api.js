import {config} from './portal-config.js';
let session=null,refreshing=null,generation=0;
export function configured(){return config.provider==='neon' && /^https:\/\/[^/]+\.neon\.tech\/?$/.test(config.url);}
async function call(path,body,method=body===undefined?'GET':'POST',options={}){
 if(!configured())throw Error('Conexão Neon ainda não configurada.');
 const r=await fetch(config.url.replace(/\/$/,'')+path,{method,credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json',...(options.headers||{})},...(body!==undefined?{body:JSON.stringify(body)}:{})});
 const data=await r.json().catch(()=>null);if(!r.ok){const e=Error(data?.message||'Falha de conexão.');e.status=r.status;throw e;}return data;
}
function validate(s){if(!s?.token||!s?.handle||!s?.user?.id||!Number.isFinite(s.expiresAt))throw Error('Sessão inválida.');return s;}
async function refresh(){
 if(!session)throw Error('Entre com sua conta.');
 if(session.expiresAt-Date.now()>60000)return session;
 if(!refreshing){const old=session,version=generation;refreshing=call('/auth/refresh',{handle:old.handle}).then(s=>{if(generation!==version)throw Error('Sessão encerrada.');session=validate(s);return session;}).catch(e=>{if(generation===version)session=null;throw e;}).finally(()=>{refreshing=null;});}
 return refreshing;
}
export async function request(path,body,method=body===undefined?'GET':'POST',options={}){
 if(!path.startsWith('/rest/v1/'))throw Error('Rota não habilitada.');
 const s=await refresh();return call(path,body,method,{headers:{...(options.headers||{}),Authorization:'Bearer '+s.token}});
}
export async function login(email,password){generation++;session=null;const version=generation;const s=validate(await call('/auth/login',{email,password}));if(generation!==version)throw Error('Sessão encerrada.');session=s;return s.user;}
export async function logout(){const old=session;generation++;session=null;if(old)await call('/auth/logout',{handle:old.handle});}
export function acceptRecovery(){return false;}
export async function recover(email){return call('/auth/recovery/request',{email});}
export async function resetRecovery(email,otp,password){return call('/auth/recovery/reset',{email,otp,password});}
export async function sendVerification(email){return call('/auth/recovery/verify-request',{email});}
export async function verifyEmail(email,otp){return call('/auth/recovery/verify',{email,otp});}
export async function changePassword(){throw Error('Use a opção de recuperação ou troca de senha no portal.');}
export async function edge(body){if(['self_signup','self_signup_verify','self_signup_confirm','self_signup_resend_confirm'].includes(body?.action))return call('/registration',body);const s=await refresh();return call('/registration',body.action==='set_password'?{...body,handle:s.handle}:body,'POST',{headers:{Authorization:'Bearer '+s.token}});}
export const currentToken=()=>session?.token||null;

export async function fileRequest(id,method='GET',file,mime){
 if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)||!['GET','PUT','DELETE'].includes(method))throw Error('Arquivo inválido.');
 const s=await refresh();
 const r=await fetch(config.url.replace(/\/$/,'')+'/files/'+encodeURIComponent(id),{method,credentials:'omit',cache:'no-store',headers:{Authorization:'Bearer '+s.token,...(mime?{'Content-Type':mime}:{})},...(method==='PUT'?{body:file}:{})});
 if(!r.ok){const data=await r.json().catch(()=>null);throw Error(data?.message||'Não foi possível acessar o arquivo.');}
 return method==='GET'?r.blob():r.json();
}
