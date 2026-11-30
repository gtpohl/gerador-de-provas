const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const teacher='fd7ebc86-d1e5-44b1-8976-a8cfe84abd87',student='10000000-0000-4000-8000-000000000001',id='20000000-0000-4000-8000-000000000001';
let calls=[],authTeacher=true,duplicate=false,locked=false,profile=null,finishFail=false,studentCreated=false;
const registration={id,teacher_id:teacher,name:'Aluno fictício',ra:'0001',class_name:'M-1M1',email:'ficticio@example.invalid',status:'pending'};
async function fetchMock(url,opts={}){opts.method=opts.method||'GET';const path=new URL(url).pathname,q=new URL(url).search;const b=opts.body?JSON.parse(opts.body):null;calls.push({path,q,method:opts.method,body:b,headers:opts.headers});let data=null,status=200;
 if(path==='/auth/v1/user'){if(opts.headers.Authorization==='Bearer valid')data={id:teacher,email:'teacher@example.invalid'};else if(opts.headers.Authorization==='Bearer student')data={id:student,email:registration.email};else {status=401;data={message:'Sessão inválida'};}}
 else if(path==='/rest/v1/portal_teachers')data=authTeacher?[{user_id:teacher}]:[];
 else if(path==='/rest/v1/portal_registration_requests'&&opts.method==='GET')data=[registration];
 else if(path==='/rest/v1/portal_registration_requests'&&opts.method==='PATCH')data=b.status==='processing'?(locked?[]:[{...registration,status:'processing'}]):[];
 else if(path==='/rest/v1/portal_registration_requests'&&opts.method==='POST'){data=null;if(duplicate){status=409;data={message:'duplicate'};}}
 else if(path==='/rest/v1/portal_registration_batches')data=[{id,teacher_id:teacher}];
 else if(path==='/rest/v1/rpc/portal_registration_limit'||path==='/rest/v1/rpc/portal_submit_registration')data=true;
 else if(path==='/auth/v1/admin/users'&&opts.method==='POST'){studentCreated=true;data={id:student};}
 else if(path==='/rest/v1/rpc/portal_finish_registration'){if(finishFail){status=400;data={message:'Vínculo inválido'};}else data=null;}
 else if(path==='/rest/v1/portal_students')data=opts.method==='GET'?(profile?[profile]:[]):null;
 else if(path==='/auth/v1/token'){status=400;data={message:'Invalid login credentials'};}
 else if(path==='/auth/v1/admin/users/'+student)data={id:student};
 else throw Error('Unexpected mock '+path);
 return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','content-range':'0-0/1'}});
}
const c={Deno:{env:{get:key=>({SUPABASE_URL:'https://example.supabase.co',SUPABASE_SECRET_KEYS:'{"default":"sb_secret_TEST"}'}[key])},serve:()=>{}},fetch:fetchMock,crypto,TextEncoder,Response,Request,console,Date};vm.createContext(c);vm.runInContext(fs.readFileSync('backend/portal-registration.js','utf8').replace('export async function handler','async function handler'),c);
async function invoke(body,token='valid',origin='https://gtpohl.github.io'){return c.handler(new Request('https://example.supabase.co/functions/v1/portal-registration',{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{}),Origin:origin},body:JSON.stringify(body)}));}
(async()=>{
 let r=await invoke({action:'list'},'forged');assert.equal(r.status,401);
 authTeacher=false;r=await invoke({action:'approve',id},'student');assert.equal(r.status,403);assert.equal(studentCreated,false);authTeacher=true;
 r=await invoke({action:'submit',code:'x'},null);assert.equal(r.status,400);
 r=await invoke({action:'submit',code:'a'.repeat(48),name:'Aluno',ra:'001',class_name:'1A',email:'a@example.invalid'},null);assert.equal(r.status,200);assert.equal((await r.json()).ok,true);
 duplicate=true;r=await invoke({action:'submit',code:'a'.repeat(48),name:'Aluno',ra:'001',class_name:'1A',email:'a@example.invalid'},null);assert.equal(r.status,200);duplicate=false;
 r=await invoke({action:'approve',id});assert.equal(r.status,200);const out=await r.json();assert.ok(out.credential.password.length>=12);assert.match(out.credential.password,/[a-z]/);assert.match(out.credential.password,/[A-Z]/);assert.match(out.credential.password,/\d/);assert.match(out.credential.password,/[^A-Za-z0-9]/);assert.equal(out.credential.ra,'0001');assert.ok(calls.some(c=>c.path==='/rest/v1/rpc/portal_finish_registration'));
 locked=true;const count=calls.filter(c=>c.path==='/auth/v1/admin/users').length;r=await invoke({action:'approve',id});assert.equal(r.status,400);assert.equal(calls.filter(c=>c.path==='/auth/v1/admin/users').length,count);locked=false;
 finishFail=true;calls=[];r=await invoke({action:'approve',id});assert.equal(r.status,400);assert.ok(calls.some(c=>c.method==='DELETE'&&c.path==='/auth/v1/admin/users/'+student));assert.ok(calls.some(c=>c.body?.status==='pending'));finishFail=false;
 profile={user_id:student,teacher_id:teacher,...registration};calls=[];r=await invoke({action:'reset',user_id:student});assert.equal(r.status,200);assert.ok(calls.findIndex(c=>c.body?.must_change_password===true)<calls.findIndex(c=>c.path==='/auth/v1/admin/users/'+student));
 r=await invoke({action:'set_password',password:'fraca'},'student');assert.equal(r.status,400);
 calls=[];r=await invoke({action:'set_password',password:'NovaSenhaSegura!123'},'student');assert.equal(r.status,200);assert.ok(calls.findIndex(c=>c.path==='/auth/v1/admin/users/'+student)<calls.findIndex(c=>c.body?.must_change_password===false));
 r=await invoke({action:'list'},'valid','https://wrong.example');assert.equal(r.status,403);
 console.log('Backend: 11 cenários aprovados — autenticação, autorização, formulário, duplicatas, criação, concorrência, compensação, redefinição, senha e origem.');
})().catch(e=>{console.error(e);process.exitCode=1;});
