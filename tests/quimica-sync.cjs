const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('quimica/portal-boot.js','utf8');
(async()=>{
 const storage=new Map();let fail=false,saved=[],status={textContent:'',after(){}};
 const bridge={userId:'A',load:async()=>[{track:'children',payload:{best:{0:2}}}],save:async(t,p)=>{if(fail)throw Error('offline');saved.push([t,p]);}};
 const context={document:{getElementById:()=>status,createElement:()=>({style:{}}),body:{append(){}},addEventListener(){}},location:{replace(){throw Error('unexpected redirect');}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
 context.window={parent:{chemistryPortal:bridge},addEventListener(){}};
 await vm.runInNewContext('(async()=>{'+source+'})()',context);
 const store=context.window.chemistryStore;
 assert.equal(JSON.parse(store.get('children')).best[0],2);
 store.set('children',JSON.stringify({best:{0:3}}));await new Promise(setImmediate);
 assert.equal(saved[0][1].best[0],3);assert.equal(storage.size,0);
 fail=true;store.set('advanced','{"best":{"0":1}}');await new Promise(setImmediate);
 assert(storage.has('chemistry-pending:A:advanced'));assert(status.textContent.includes('pendente'));
 // Pending values are scoped to the signed-in account.
 bridge.userId='B';const contextB={...context,window:{parent:{chemistryPortal:bridge},addEventListener(){}}};
 await vm.runInNewContext('(async()=>{'+source+'})()',contextB);
 assert.equal(contextB.window.chemistryStore.get('advanced'),null);
 console.log('Sincronização: carregamento, gravação, falha de rede e isolamento entre contas OK.');
})().catch(e=>{console.error(e);process.exitCode=1;});
