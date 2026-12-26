const SB_URL='https://ebinlqzyeisityniwjwd.supabase.co';
const SB_KEY='sb_publishable_g-R4BDd6LBR1qf9T7-tVEQ_hHpawejQ';
const SITE='amelia';
const ADMIN='rafaelcosta.884@outlook.com';
async function api(p,m,b,t){let r=await fetch(SB_URL+p,{method:m,headers:{apikey:SB_KEY,Authorization:'Bearer '+(t||SB_KEY),'Content-Type':'application/json',Prefer:'return=representation'},body:b?JSON.stringify(b):undefined});let x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok)throw new Error((j&&(j.message||j.msg||j.error_description||j.hint))||x||r.status);return j;}
const logado=()=>!!localStorage.amelia_token;
const emailAtual=()=>localStorage.amelia_email||'';
function num(p){let d=new Date();return p+'-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();}
async function registar(nome,email,senha){let j=await api('/auth/v1/signup','POST',{email:email,password:senha,data:{name:nome}});if(j&&j.access_token){localStorage.amelia_token=j.access_token;localStorage.amelia_email=email;localStorage.amelia_nome=nome;return 'ok';}return 'confirmar';}
async function entrar(email,senha){let j=await api('/auth/v1/token?grant_type=password','POST',{email:email,password:senha});localStorage.amelia_token=j.access_token;localStorage.amelia_email=email;return j;}
function sair(){delete localStorage.amelia_token;delete localStorage.amelia_email;location.hash='#conta';render();}
async function guardarEncomenda(items,nome,telefone,total,pagamento,endereco,notas){
 let n=num('AME');let linha={site:SITE,order_number:n,customer_name:nome,phone:telefone,email:emailAtual(),address:endereco||'',payment_method:pagamento,items:items,subtotal:total,total:total,status:'pendente',notes:notas||''};
 let hist=JSON.parse(localStorage.amelia_hist||'[]');hist.unshift(Object.assign({data:new Date().toISOString()},linha));localStorage.amelia_hist=JSON.stringify(hist);
 try{await api('/rest/v1/site_orders','POST',linha,localStorage.amelia_token);}catch(e){console.warn('order',e.message);}
 try{await api('/rest/v1/site_payments','POST',{site:SITE,order_number:n,provider:pagamento,phone:telefone,amount:total,status:'pendente'},localStorage.amelia_token);}catch(e){}
 try{await api('/rest/v1/rpc/upsert_site_customer','POST',{p_site:SITE,p_name:nome,p_email:emailAtual(),p_phone:telefone,p_address:endereco||''},localStorage.amelia_token);}catch(e){}
 return n;}
async function enviarChatDB(texto){
 if(!/^[0-9a-f-]{36}$/.test(localStorage.amelia_conv||''))localStorage.amelia_conv=crypto.randomUUID();
 await api('/rest/v1/site_chat_messages','POST',{site:SITE,conversation_id:localStorage.amelia_conv,sender:'cliente',message:(emailAtual()||'Cliente')+': '+texto},localStorage.amelia_token);}
async function lerChatDB(){if(!localStorage.amelia_conv)return[];return await api('/rest/v1/rpc/get_site_chat_messages','POST',{p_site:SITE,p_conversation:localStorage.amelia_conv},localStorage.amelia_token)||[];}
async function adminDados(){
 let enc=await api('/rest/v1/site_orders?site=eq.'+SITE+'&order=created_at.desc&limit=50','GET',null,localStorage.amelia_token);
 let chat=[];try{chat=await api('/rest/v1/site_chat_messages?site=eq.'+SITE+'&order=created_at.desc&limit=50','GET',null,localStorage.amelia_token);}catch(e){}
 return{enc:enc||[],chat:chat||[]};}
