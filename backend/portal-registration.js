// Runs only in Supabase Edge Functions. No secrets belong in browser files.
const BASE=Deno.env.get('SUPABASE_URL');
const SECRET=JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}').default||Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const ORIGIN='https://gtpohl.github.io';
const headers={'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Headers':'authorization,apikey,content-type','Access-Control-Allow-Methods':'POST,OPTIONS','Content-Type':'application/json','Cache-Control':'no-store'};
class Fail extends Error{constructor(message,status=400){super(message);this.status=status;}}
const result=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
async function api(path,body,method=body?'POST':'GET',extra={}){
 const r=await fetch(BASE+path,{method,headers:{apikey:SECRET,...(SECRET?.startsWith('eyJ')?{Authorization:'Bearer '+SECRET}:{}),'Content-Type':'application/json',...extra},...(body?{body:JSON.stringify(body)}:{})});
 const data=await r.json().catch(()=>null);if(!r.ok){const e=new Fail(data?.msg||data?.message||data?.error_description||'Falha no serviço.',r.status);e.code=data?.code;e.backend=true;throw e;}return data;
}
const db=(table,query='')=>'/rest/v1/'+table+query;
const hash=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))).map(n=>n.toString(16).padStart(2,'0')).join('');
function random(n){const a=new Uint8Array(n);crypto.getRandomValues(a);return Array.from(a,v=>v.toString(16).padStart(2,'0')).join('');}
function password(){return 'Aa7!'+random(12);}
function validPassword(p){return typeof p==='string'&&p.length>=12&&p.length<=128&&/[a-z]/.test(p)&&/[A-Z]/.test(p)&&/[0-9]/.test(p)&&/[^A-Za-z0-9]/.test(p);}
const uuid=s=>typeof s==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s);
function fields(b){const name=String(b.name||'').trim(),ra=String(b.ra||'').trim(),class_name=String(b.class_name||'').trim(),email=String(b.email||'').trim().toLowerCase();if(name.length<2||name.length>150||!/^[-\w.]{1,40}$/.test(ra)||!class_name||class_name.length>80||email.length>254||!/^\S+@\S+\.\S+$/.test(email))throw new Fail('Confira nome, RA, turma e e-mail.');return {name,ra,class_name,email};}
async function identity(req){const token=(req.headers.get('Authorization')||'').replace(/^Bearer /,'');if(!token)throw new Fail('Entre com sua conta.',401);const u=await api('/auth/v1/user',null,'GET',{Authorization:'Bearer '+token});return {u,token};}
async function teacher(u){const rows=await api(db('portal_teachers','?user_id=eq.'+u.id+'&select=user_id'));if(!rows.length)throw new Fail('Acesso exclusivo do professor.',403);}
async function oneRequest(id,teacherId){if(!uuid(id))throw new Fail('Solicitação inválida.');const rows=await api(db('portal_registration_requests','?id=eq.'+id+'&teacher_id=eq.'+teacherId));if(!rows.length)throw new Fail('Solicitação não encontrada.',404);return rows[0];}
export async function handler(req){
 if(req.method==='OPTIONS')return new Response('ok',{headers});
 if(req.method!=='POST')return result({message:'Método inválido.'},405);
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==ORIGIN)return result({message:'Origem não permitida.'},403);
 try{
 const text=await req.text();if(text.length>12000)throw new Fail('Solicitação muito grande.');const b=JSON.parse(text);let out;
 if(b.action==='submit'){
  if(b.website)return result({ok:true});
  if(typeof b.code!=='string'||!/^[0-9a-f]{48}$/.test(b.code))throw new Fail('Use o link de cadastro fornecido pelo professor.');
  const data=fields(b),token_hash=await hash(b.code);
  const batches=await api(db('portal_registration_batches','?token_hash=eq.'+token_hash+'&active=eq.true&expires_at=gt.'+encodeURIComponent(new Date().toISOString())));
  if(!batches.length)throw new Fail('Este link de cadastro está fechado ou expirou.');const batch=batches[0];
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
  const allowed=await api('/rest/v1/rpc/portal_registration_limit',{p_bucket:await hash(batch.id+':'+ip)});if(!allowed)throw new Fail('Limite de solicitações atingido. Tente novamente em uma hora.',429);
  await api('/rest/v1/rpc/portal_submit_registration',{p_batch:batch.id,p_name:data.name,p_ra:data.ra,p_class:data.class_name,p_email:data.email});
  out={ok:true,message:'Solicitação recebida. Aguarde a conferência do professor. Se já enviou estes dados, não precisa repetir.'};
 }else{
  const {u}=await identity(req);
  if(b.action==='status'){
   const rows=await api(db('portal_students','?user_id=eq.'+u.id+'&select=name,ra,class_name,must_change_password,session_not_before'));
   out={student:rows[0]||null};
  }else if(b.action==='set_password'){
   const rows=await api(db('portal_students','?user_id=eq.'+u.id));if(!rows.length)throw new Fail('Conta não gerenciada por este cadastro.');
   if(!validPassword(b.password))throw new Fail('Use 12 a 128 caracteres, com maiúscula, minúscula, número e símbolo.');
   const current=await api('/auth/v1/token?grant_type=password',{email:u.email,password:b.password}).catch(()=>null);
   if(current?.access_token)throw new Fail('Escolha uma senha diferente da senha atual.');
   // Keep the gate closed if updating the password or profile fails.
   await api('/auth/v1/admin/users/'+u.id,{password:b.password},'PUT');
   await api(db('portal_students','?user_id=eq.'+u.id),{must_change_password:false,session_not_before:Math.floor(Date.now()/1000)+1},'PATCH');
   out={ok:true,message:'Senha criada. Entre novamente com a nova senha.'};
  }else{
   await teacher(u);
   if(b.action==='new_batch'){
    const code=random(24),title=String(b.title||'Cadastro de alunos').trim().slice(0,120);
    const rows=await api(db('portal_registration_batches'),{teacher_id:u.id,title,token_hash:await hash(code)},'POST',{Prefer:'return=representation'});
    out={id:rows[0].id,code,expires_at:rows[0].expires_at};
   }else if(b.action==='list'){
    out={requests:await api(db('portal_registration_requests','?teacher_id=eq.'+u.id+'&order=created_at.desc&limit=1000')),batches:await api(db('portal_registration_batches','?teacher_id=eq.'+u.id+'&select=id,title,active,expires_at&order=created_at.desc')),students:await api(db('portal_students','?teacher_id=eq.'+u.id+'&select=user_id,name,ra,class_name,email,must_change_password'))};
   }else if(b.action==='close_batch'){
    if(!uuid(b.id))throw new Fail('Lote inválido.');await api(db('portal_registration_batches','?id=eq.'+b.id+'&teacher_id=eq.'+u.id),{active:false},'PATCH');out={ok:true};
   }else if(b.action==='edit'||b.action==='reject'){
    const r=await oneRequest(b.id,u.id);if(!['pending','rejected'].includes(r.status))throw new Fail('Este cadastro já está em criação ou aprovado.');
    await api(db('portal_registration_requests','?id=eq.'+r.id+'&status=eq.'+r.status),b.action==='edit'?{...fields(b),status:'pending'}:{status:'rejected'},'PATCH');out={ok:true};
   }else if(b.action==='approve'){
    let r=await oneRequest(b.id,u.id);if(r.status!=='pending')throw new Fail('Apenas solicitações pendentes podem ser aprovadas.');
    const lock=await api(db('portal_registration_requests','?id=eq.'+r.id+'&status=eq.pending'),{status:'processing'},'PATCH',{Prefer:'return=representation'});if(!lock.length)throw new Fail('Solicitação já está sendo processada.');r=lock[0];
    const temporary=password();let created=null;
    try{
     const data=await api('/auth/v1/admin/users',{email:r.email,password:temporary,email_confirm:true,app_metadata:{portal_request:r.id}});created=data.id||data.user?.id;if(!created)throw new Fail('Não foi possível criar a conta.');
     await api('/rest/v1/rpc/portal_finish_registration',{p_request:r.id,p_user:created});
    }catch(e){
     if(created){try{await api('/auth/v1/admin/users/'+created,null,'DELETE');}catch{throw new Fail('Conta criada, mas o vínculo falhou. Não repita: solicite revisão administrativa.',500);}}
     await api(db('portal_registration_requests','?id=eq.'+r.id+'&status=eq.processing'),{status:'pending'},'PATCH');
     if(e.status===422||e.status===409)throw new Fail('Este e-mail já possui conta ou não pôde ser criado. Não alteramos contas existentes. Confira o cadastro.');throw e;
    }
    out={ok:true,credential:{name:r.name,ra:r.ra,class_name:r.class_name,email:r.email,password:temporary,user_id:created}};
   }else if(b.action==='reset'){
    if(!uuid(b.user_id))throw new Fail('Aluno inválido.');const rows=await api(db('portal_students','?user_id=eq.'+b.user_id+'&teacher_id=eq.'+u.id));if(!rows.length)throw new Fail('Aluno não encontrado.');const s=rows[0],temporary=password();
    // Block access before the password is changed, including existing JWT sessions.
    await api(db('portal_students','?user_id=eq.'+s.user_id),{must_change_password:true,session_not_before:Math.floor(Date.now()/1000)+1},'PATCH');
    await api('/auth/v1/admin/users/'+s.user_id,{password:temporary},'PUT');out={ok:true,credential:{...s,password:temporary}};
   }else throw new Fail('Ação desconhecida.');
  }
 }
 return result(out);
 }catch(e){if(e instanceof SyntaxError)return result({message:'Dados inválidos.'},400);const status=e.status||500;return result({message:status>=500?'Falha no serviço. Tente novamente ou consulte o professor.':e.message},status);}
}
Deno.serve(handler);
