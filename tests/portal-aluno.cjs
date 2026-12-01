const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const raw=fs.readFileSync('student-portal-config.js','utf8');const config=JSON.parse(raw.slice(raw.indexOf('=')+1).trim().replace(/;$/,''));
const source=fs.readFileSync('portal-aluno.js','utf8').replace(/^import[^\n]+\n/,'');
const link={href:null,disabled:true,removeAttribute(name){if(name==='aria-disabled')this.disabled=false;}},status={textContent:''};
const context={document:{getElementById:id=>id==='create-account'?link:status},studentPortal:config,Date,URL,location:{href:'https://gtpohl.github.io/gerador-de-provas/portal-aluno.html'}};vm.createContext(context);vm.runInContext(source,context);
assert.equal(link.disabled,false);const target=new URL(link.href);assert.equal(target.pathname,'/gerador-de-provas/cadastro.html');assert.equal(new URLSearchParams(target.hash.slice(1)).get('codigo'),config.registrationCode);assert.equal(status.textContent,'');
const closed={document:{getElementById:id=>id==='create-account'?{removeAttribute(){throw Error('Link fechado habilitado');}}:{textContent:''}},studentPortal:{...config,expiresAt:'2020-01-01T00:00:00Z'},Date,URL,location:context.location};vm.createContext(closed);vm.runInContext(source,closed);
console.log('Portal do aluno aprovado: cadastro vinculado, endereço fixo, código válido e bloqueio por expiração.');
