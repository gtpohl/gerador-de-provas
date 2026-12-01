const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const T='10000000-0000-4000-8000-000000000001',S='10000000-0000-4000-8000-000000000002',R='20000000-0000-4000-8000-000000000001',B='30000000-0000-4000-8000-000000000001';
let calls=[],duplicate=false,existing=false,request=null,profile=null,created=0,deleted=0;
async function mockFetch(url,opts={}){const p=new URL(url).pathname,method=opts.method||'GET',body=opts.body?JSON.parse(opts.body):null;calls.push({p,method,body});let data=null,status=200;
 if(p==='/rest/v1/portal_registration_batches')data=[{id:B,teacher_id:T}];
 else if(p==='/rest/v1/rpc/portal_registration_limit')data=true;
 else if(p==='/rest/v1/rpc/portal_reserve_self_signup'){if(duplicate)data=null;else{request={id:R,ra:'AL-00001001',name:body.p_name,email:body.p_email,class_name:body.p_class||'',teacher_id:T,registration_mode:'self',status:'processing',user_id:null};data={id:R,ra:request.ra};}}
 else if(p==='/auth/v1/admin/users'&&method==='POST'){if(existing){status=422;data={message:'Email exists'};}else{created++;data={id:S};}}
 else if(p==='/rest/v1/rpc/portal_finish_self_signup'){request.user_id=body.p_user;request.status='pending';profile={user_id:S,teacher_id:T,name:request.name,ra:request.ra,class_name:request.class_name,must_change_password:false,approval_status:'pending'};}
 else if(p==='/auth/v1/user'){const t=opts.headers.Authorization;if(t==='Bearer teacher')data={id:T,email:'prof@example.invalid'};else if(t==='Bearer student')data={id:S,email:'aluno@example.invalid'};else{status=401;data={message:'invalid token'};}}
 else if(p==='/rest/v1/portal_teachers')data=opts.method==='GET'&&url.includes(T)?[{user_id:T}]:[];
 else if(p==='/rest/v1/portal_registration_requests'){if(method==='DELETE'){request=null;deleted++;}else data=request?[request]:[];}
 else if(p==='/rest/v1/portal_students')data=profile?[profile]:[];
 else if(p==='/rest/v1/rpc/portal_decide_self_signup'){profile.approval_status=body.p_approve?'approved':'rejected';request.status=profile.approval_status;}
 else throw Error('Unexpected '+p+' '+method);
 return new Response(JSON.stringify(data),{status});}
const ctx={Deno:{env:{get:k=>({SUPABASE_URL:'https://example.supabase.co',SUPABASE_SECRET_KEYS:'{"default":"sb_secret_TEST"}'}[k])},serve:()=>{}},crypto,fetch:mockFetch,Response,Request,TextEncoder,AbortSignal,console};vm.createContext(ctx);vm.runInContext(fs.readFileSync('backend/portal-registration.js','utf8').replace('export async function handler','async function handler'),ctx);
const call=(b,t)=>ctx.handler(new Request('https://example.supabase.co/functions/v1/portal-registration',{method:'POST',headers:{Origin:'https://gtpohl.github.io','Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:JSON.stringify(b)}));
const payload={action:'self_signup',code:'a'.repeat(48),name:'Aluno fictício',email:'aluno@example.invalid',password:'Abcd123!'};
(async()=>{
 let r=await call({...payload,password:'Abc123!'});assert.equal(r.status,400);assert.equal(created,0);
 r=await call(payload);assert.equal(r.status,200);const out=await r.json();assert.equal(out.ra,'AL-00001001');assert.equal(out.credential,undefined);assert.equal(out.password,undefined);assert.equal(profile.must_change_password,false);assert.equal(profile.approval_status,'pending');assert.equal(profile.class_name,'');assert.equal(JSON.stringify(request).includes(payload.password),false);assert.equal(JSON.stringify(profile).includes(payload.password),false);
 r=await call({action:'approve',id:R},'student');assert.equal(r.status,403);assert.equal(profile.approval_status,'pending');
 const n=calls.length;r=await call({action:'approve',id:R},'teacher');assert.equal(r.status,200);const approved=await r.json();assert.equal(approved.credential,undefined);assert.equal(profile.approval_status,'approved');assert.equal(created,1);assert.equal(calls.slice(n).some(x=>x.p.includes('/auth/v1/admin/users')),false);
 request.status='pending';r=await call({action:'reject',id:R},'teacher');assert.equal(r.status,200);assert.equal(profile.approval_status,'rejected');
 duplicate=true;r=await call(payload);assert.equal(r.status,200);assert.equal((await r.json()).existing,true);assert.equal(created,1);duplicate=false;
 existing=true;r=await call({...payload,email:'existente@example.invalid'});assert.equal(r.status,400);assert.equal(deleted,1);assert.equal(created,1);assert.equal(calls.some(x=>x.method==='PUT'&&x.p.includes('/auth/v1/admin/users')),false);
 console.log('Autoinscrição aprovada: senha mínima, conta pendente sem troca obrigatória, senha ausente das listas, aprovação sem reset, rejeição, duplicatas e preservação de conta existente.');
})().catch(e=>{console.error(e);process.exitCode=1;});
