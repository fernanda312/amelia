const app=document.getElementById('app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let filtroCor='todas',ordem='destaque',tamSel='',pagSel='M-Pesa';
function carrinho(){try{let c=JSON.parse(localStorage.amelia_cart||'[]');c.forEach(i=>{let p=P.find(x=>x.id===i.id);if(p){i.preco=p.preco;i.nome=p.nome}});return c}catch(e){return[]}}
function guardar(c){localStorage.amelia_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);let e=document.getElementById('encCount');if(e)e.textContent=n>0?' ('+n+')':'';
 let l=document.getElementById('loginBtn');if(l)l.textContent=logado()?'Conta':'Entrar';}
function aviso(t){let a=document.getElementById('aviso');a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2800);}
function adicionar(id,tam){let c=carrinho();let k=id+'|'+(tam||'');let i=c.find(x=>x.k===k);
 if(i)i.q++;else{let p=P.find(x=>x.id===id);c.push({k:k,id:id,nome:p.nome,preco:p.preco,tam:tam||'',q:1});}
 guardar(c);aviso('Adicionado à encomenda.');}
function card(p){return '<article class="card rv"><a href="#produto/'+p.id+'"><div class="ph"><img src="'+IMG[p.img]+'" data-orig="'+p.img+'" alt="'+esc(p.nome)+'" loading="lazy"></div><h3>'+esc(p.nome)+'</h3><p class="pr">'+(p.antes?'<span class="antes">'+fmt(p.antes)+'</span>':'')+fmt(p.preco)+'</p></a><button class="btn small" onclick="adicionar(\''+p.id+'\')">Adicionar</button></article>';}
function revelar(){let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.05,rootMargin:'0px 0px -4% 0px'});
 document.querySelectorAll('.rv').forEach((e,i)=>{e.style.transitionDelay=((i%4)*35)+'ms';io.observe(e);});}
const cats={todos:'Loja',vestidos:'Vestidos e Vestidos de Noite',malas:'Malas',sapatos:'Sapatos',oculos:'Óculos',novidades:'Novidades',saldos:'Saldos — até 50% de desconto'};
function home(){
 let nova=P.filter(p=>p.cat==='novidades'||['vestido-dourado-lantejoulas','vestido-vermelho-gala','mala-acolchoada-corrente'].includes(p.id)).slice(0,8);
 app.innerHTML=
 '<section class="hero"><img class="hero-poster" src="'+IMG['img/hero-video-poster.jpg']+'" data-orig="img/hero-video-poster.jpg" alt="" fetchpriority="high"><video class="hero-video" autoplay muted loop playsinline preload="auto" poster="'+IMG['img/hero-video-poster.jpg']+'" disablepictureinpicture aria-label="Vídeo editorial AMÉLIA"></video><div class="hero-copy"><i class="gold-line" aria-hidden="true"></i><h1><span class="hline"><span>A Seleção</span></span><span class="hline"><span>de Festa</span></span></h1></div></section>'
 +'<section class="sec"><h2 class="rv">Nova Temporada</h2><div class="rail" id="rail">'+nova.map(card).join('')+'</div></section>'
 +'<section class="band rv"><img src="'+IMG['img/sale.jpg']+'" data-orig="img/sale.jpg" alt="Saldos AMÉLIA"><div class="cap"><h2>Saldos</h2><a class="linkline" href="#loja/saldos">Comprar agora — até 50% de desconto</a></div></section>'
 +'<section class="split rv"><div class="ph"><img src="'+IMG['img/dresses.jpg']+'" data-orig="img/dresses.jpg" alt="Vestidos AMÉLIA"></div><div class="tx"><h2>Vestidos</h2><p>Sensual e sem esforço: midi clássicos, silhuetas de cintura franzida e vestidos de noite polidos.</p><a class="linkline" href="#loja/vestidos">Ver todos</a></div></section>'
 +'<section class="split rv"><div class="tx"><h2>Malas</h2><p>Pele estruturada, armações engenheiradas e luxo contido, do dia à noite.</p><a class="linkline" href="#loja/malas">Comprar agora</a></div><div class="ph"><img src="'+IMG['img/bags.jpg']+'" data-orig="img/bags.jpg" alt="Malas AMÉLIA"></div></section>'
 +'<section class="band rv"><img src="'+IMG['img/new.jpg']+'" data-orig="img/new.jpg" alt="Novidades AMÉLIA"><div class="cap"><h2>Novidades</h2><a class="linkline" href="#loja/novidades">Comprar agora</a></div></section>'
 +'<section class="split rv on-dark"><div class="ph"><img src="'+IMG['img/gifts.jpg']+'" data-orig="img/gifts.jpg" alt="Presentes AMÉLIA"></div><div class="tx"><h2>Presentes, com Curadoria</h2><p>Um estudo em oferecer com intenção. De malas esculturais a acessórios marcantes, peças distintas para dar, usar e guardar.</p><a class="linkline" href="#loja/malas">Descobrir presentes</a></div></section>'
 +'<section class="sec on-dark"><h2 class="rv">A Casa Amélia</h2><div class="tiles">'
 +'<a class="tile rv" href="#loja/vestidos"><img src="'+IMG['img/dresses.jpg']+'" data-orig="img/dresses.jpg" alt="Atelier"><span>O Atelier</span></a>'
 +'<a class="tile rv" href="#loja/novidades"><img src="'+IMG['img/worn.jpg']+'" data-orig="img/worn.jpg" alt="Usado por Amélia"><span>Usado por Amélia</span></a>'
 +'<a class="tile rv" href="#loja/oculos"><img src="'+IMG['img/eyewear.jpg']+'" data-orig="img/eyewear.jpg" alt="Óculos"><span>Óculos</span></a>'
 +'<a class="tile rv" href="#loja/malas"><img src="'+IMG['img/gifts.jpg']+'" data-orig="img/gifts.jpg" alt="A Boutique"><span>A Boutique</span></a>'
 +'</div></section>';
 revelar();
 let hv=document.querySelector('.hero-video');
 if(hv){hv.muted=true;let tocar=()=>{let p=hv.play();if(p&&p.catch)p.catch(()=>{})};
  hv.addEventListener('ended',()=>{hv.currentTime=0;tocar()});
  hv.addEventListener('pause',()=>{if(!document.hidden&&document.body.contains(hv))tocar()});
  hv.addEventListener('canplay',tocar,{once:true});
  if(window._heroVideo)window._heroVideo.then(u=>{if(u&&document.body.contains(hv)){hv.src=u;tocar()}});}
 let r=document.getElementById('rail'),pausa=false;
 r.addEventListener('touchstart',()=>pausa=true,{passive:true});r.addEventListener('touchend',()=>setTimeout(()=>pausa=false,2600),{passive:true});
 r.addEventListener('mouseenter',()=>pausa=true);r.addEventListener('mouseleave',()=>pausa=false);
 window._rail=setInterval(()=>{if(pausa||!document.body.contains(r))return;
  if(r.scrollLeft+r.clientWidth>=r.scrollWidth-10)r.scrollTo({left:0,behavior:'smooth'});
  else r.scrollBy({left:280,behavior:'smooth'});},2800);
}
function loja(cat){
 let lista=P.filter(p=>cat==='todos'?true:cat==='saldos'?!!p.antes:p.cat===cat);
 let cores=['todas',...new Set(lista.map(p=>p.cor))];
 if(filtroCor!=='todas')lista=lista.filter(p=>p.cor===filtroCor);
 if(ordem==='menor')lista=[...lista].sort((a,b)=>a.preco-b.preco);
 if(ordem==='maior')lista=[...lista].sort((a,b)=>b.preco-a.preco);
 if(ordem==='az')lista=[...lista].sort((a,b)=>a.nome.localeCompare(b.nome));
 app.innerHTML='<div class="page"><h1>'+cats[cat]+'</h1><p class="sub">Sensual e sem esforço, esta seleção de luxo reúne peças polidas e versáteis, dos midi clássicos às silhuetas de cintura franzida.</p>'
 +'<div class="filters">'+Object.keys(cats).map(c=>'<button class="'+(c===cat?'on':'')+'" onclick="location.hash=\'#loja/'+c+'\'">'+cats[c].split(' —')[0]+'</button>').join('')
 +'<select onchange="filtroCor=this.value;loja(\''+cat+'\')" aria-label="Filtrar por cor">'+cores.map(c=>'<option '+(c===filtroCor?'selected':'')+' value="'+esc(c)+'">'+(c==='todas'?'Todas as cores':esc(c))+'</option>').join('')+'</select>'
 +'<select onchange="ordem=this.value;loja(\''+cat+'\')" aria-label="Ordenar"><option value="destaque">Destaque</option><option value="menor" '+(ordem==='menor'?'selected':'')+'>Preço: menor primeiro</option><option value="maior" '+(ordem==='maior'?'selected':'')+'>Preço: maior primeiro</option><option value="az" '+(ordem==='az'?'selected':'')+'>Nome A–Z</option></select></div>'
 +(lista.length?'<div class="grid">'+lista.map(card).join('')+'</div>':'<p class="sub">Sem peças nesta seleção.</p>')+'</div>';
 revelar();
}
function produto(id){
 let p=P.find(x=>x.id===id)||P[0];tamSel=(p.cat==='malas'||p.cat==='oculos')?'Tamanho único':'';
 let tams=p.cat==='sapatos'?['36','37','38','39','40','41']:(p.cat==='malas'||p.cat==='oculos')?['Tamanho único']:['4','6','8','10','12','14'];
 let rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 app.innerHTML='<div class="page"><div class="prod"><div class="ph rv in"><img src="'+IMG[p.img]+'" data-orig="'+p.img+'" alt="'+esc(p.nome)+'"></div><div>'
 +'<h1>'+esc(p.nome)+'</h1><p class="pr">'+(p.antes?'<span class="antes" style="text-decoration:line-through;color:#8a8175;margin-right:10px">'+fmt(p.antes)+'</span>':'')+fmt(p.preco)+'</p>'
 +'<p>'+esc(p.desc)+'</p><p class="lbl">Cor — '+esc(p.cor)+'</p><p class="lbl">Tamanho</p><div class="sizes">'
 +tams.map(t=>'<button class="'+(t===tamSel?'on':'')+'" onclick="tamSel=\''+t+'\';document.querySelectorAll(\'.sizes button\').forEach(b=>b.classList.toggle(\'on\',b.textContent===\''+t+'\'))">'+t+'</button>').join('')+'</div>'
 +'<button class="btn" style="width:100%" onclick="comprar(\''+p.id+'\')">Adicionar à encomenda</button>'
 +'<a class="btn ghost" style="width:100%;margin-top:10px" href="#chat">Falar no chat</a>'
 +'<div class="det"><div><b>Material e cuidado</b>'+esc(p.mat)+'</div>'
 +'<div><b>Entrega</b>2 a 5 dias úteis. Gratuita em encomendas acima de 15.000 MT.</div>'
 +'<div><b>Pagamento</b>M-Pesa ou e-Mola na confirmação da encomenda. Sem cobrança antes da confirmação.</div>'
 +'<div><b>Trocas</b>Troca imediata e gratuita por outro tamanho ou peça, conforme disponibilidade.</div></div>'
 +'</div></div>'
 +(rel.length?'<section class="sec" style="padding-left:0;padding-right:0"><h2>Também pode gostar</h2><div class="grid">'+rel.map(card).join('')+'</div></section>':'')
 +'</div>';revelar();
}
function comprar(id){if(!tamSel){aviso('Escolha um tamanho primeiro.');return;}adicionar(id,tamSel);location.hash='#encomenda';}
function conta(next){
 if(logado()){
  let hist=JSON.parse(localStorage.amelia_hist||'[]');
  app.innerHTML='<div class="page"><h1>A minha conta</h1><p class="sub">'+esc(emailAtual())+'</p><div class="duo">'
  +'<div class="box"><h2>Histórico de encomendas</h2>'+(hist.length?hist.map(h=>'<div class="line"><span><b>'+esc(h.order_number)+'</b><br>'+h.items.map(i=>esc(i.nome)+' × '+i.q).join('<br>')+'<br>Pagamento: '+esc(h.payment_method)+' — '+esc(h.status)+'</span><b>'+fmt(h.total)+'</b></div>').join(''):'<p class="msg">Ainda sem encomendas.</p>')+'</div>'
  +'<div class="box"><h2>Atalhos</h2><a class="btn" style="width:100%;margin-bottom:10px" href="#encomenda">A minha encomenda</a><a class="btn ghost" style="width:100%;margin-bottom:10px" href="#chat">Chat</a>'
  +(emailAtual()===ADMIN?'<a class="btn ghost" style="width:100%;margin-bottom:10px" href="#admin">Administração</a>':'')
  +'<button class="btn ghost" style="width:100%" onclick="sair()">Sair</button></div></div></div>';return;
 }
 app.innerHTML='<div class="page"><h1>Conta</h1><p class="sub">Entre ou crie conta para encomendar, falar no chat e ver o seu histórico.</p><div class="duo">'
 +'<div class="box"><h2>Entrar</h2><form id="fLogin"><div class="fld"><label>E-mail</label><input type="email" name="email" required></div><div class="fld"><label>Senha</label><input type="password" name="senha" required></div><button class="btn" style="width:100%">Entrar</button><p class="msg" id="mLogin"></p></form></div>'
 +'<div class="box"><h2>Criar conta</h2><form id="fReg"><div class="fld"><label>Nome</label><input name="nome" required></div><div class="fld"><label>E-mail</label><input type="email" name="email" required></div><div class="fld"><label>Senha</label><input type="password" name="senha" required minlength="6"></div><button class="btn" style="width:100%">Criar conta</button><p class="msg" id="mReg"></p></form></div>'
 +'</div></div>';
 document.getElementById('fLogin').onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),m=document.getElementById('mLogin');
  try{await entrar(f.get('email'),f.get('senha'));contar();aviso('Bem-vinda à AMÉLIA.');location.hash=next||'#conta';render();}
  catch(err){m.className='msg err';m.textContent='Não foi possível entrar: '+err.message;}};
 document.getElementById('fReg').onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),m=document.getElementById('mReg');
  try{let r=await registar(f.get('nome'),f.get('email'),f.get('senha'));contar();
   if(r==='ok'){aviso('Conta criada. Bem-vinda.');location.hash=next||'#conta';render();}
   else{m.className='msg ok';m.textContent='Conta criada. Confirme o e-mail que enviámos e depois entre.';}}
  catch(err){m.className='msg err';m.textContent='Não foi possível criar a conta: '+err.message;}};
}
function encomenda(){
 let c=carrinho(),total=c.reduce((a,i)=>a+i.preco*i.q,0);
 app.innerHTML='<div class="page"><h1>A minha encomenda</h1><p class="sub">'+(logado()?'Confirme os dados e o pagamento. Sem cobrança antes da confirmação.':'Entre na sua conta para concluir a encomenda.')+'</p>'
 +'<div class="duo"><div class="box"><h2>Peças</h2>'
 +(c.length?c.map((i,x)=>'<div class="line"><span>'+esc(i.nome)+(i.tam?'<br>Tamanho: '+esc(i.tam):'')+'<br>'+fmt(i.preco)+'</span><span class="qty"><button onclick="mudarQ('+x+',-1)">−</button> '+i.q+' <button onclick="mudarQ('+x+',1)">+</button></span></div>').join('')+'<p class="total">Total: '+fmt(total)+'</p>'
 :'<p class="msg">A encomenda está vazia.</p><a class="btn" href="#loja/todos" style="margin-top:14px">Ver a loja</a>')
 +'</div><div class="box"><h2>Entrega e pagamento</h2>'
 +(logado()?'<form id="fEnc"><div class="fld"><label>Nome completo</label><input name="nome" required value="'+esc(localStorage.amelia_nome||'')+'"></div>'
 +'<div class="fld"><label>Telefone (M-Pesa / e-Mola)</label><input name="telefone" required inputmode="tel" placeholder="84 000 0000"></div>'
 +'<div class="fld"><label>Endereço de entrega</label><input name="endereco" required></div>'
 +'<label>Pagamento</label><div class="pay"><button type="button" class="on" onclick="pagSel=\'M-Pesa\';document.querySelectorAll(\'.pay button\').forEach(b=>b.classList.toggle(\'on\',b.textContent===\'M-Pesa\'))">M-Pesa</button><button type="button" onclick="pagSel=\'e-Mola\';document.querySelectorAll(\'.pay button\').forEach(b=>b.classList.toggle(\'on\',b.textContent===\'e-Mola\'))">e-Mola</button></div>'
 +'<div class="fld"><label>Notas (opcional)</label><textarea name="notas" rows="2"></textarea></div>'
 +'<button class="btn" style="width:100%" '+(c.length?'':'disabled')+'>Confirmar encomenda</button><p class="msg" id="mEnc"></p></form>'
 :'<a class="btn" style="width:100%" href="#conta/encomenda">Entrar / Criar conta</a>')
 +'</div></div></div>';
 let f=document.getElementById('fEnc');
 if(f)f.onsubmit=async e=>{e.preventDefault();let fd=new FormData(f),m=document.getElementById('mEnc');
  m.textContent='A registar a encomenda…';
  let n=await guardarEncomenda(c,fd.get('nome'),fd.get('telefone'),total,pagSel,fd.get('endereco'),fd.get('notas'));
  guardar([]);m.className='msg ok';
  m.innerHTML='Encomenda <b>'+n+'</b> registada e pendente de confirmação de pagamento por '+pagSel+'. Falaremos consigo no chat e por telefone. Obrigada.';
  aviso('Encomenda registada: '+n);};
}
function mudarQ(x,d){let c=carrinho();c[x].q+=d;if(c[x].q<1)c.splice(x,1);guardar(c);encomenda();}
function chat(){
 if(!logado()){conta('#chat');return;}
 app.innerHTML='<div class="page"><h1>Chat</h1><p class="sub">Fale connosco sobre peças, tamanhos, entrega e pagamento.</p><div class="chatbox">'
 +'<div class="chatHist" id="chatHist"><p class="msg">A carregar…</p></div>'
 +'<form id="fChat"><div class="fld"><label>A sua mensagem</label><textarea name="texto" rows="3" required></textarea></div>'
 +'<button class="btn" style="width:100%">Enviar mensagem</button><p class="msg" id="mChat"></p></form></div></div>';
 carregarChat();
 document.getElementById('fChat').onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),m=document.getElementById('mChat');
  try{await enviarChatDB(f.get('texto'));e.target.reset();m.className='msg ok';m.textContent='Mensagem enviada. Obrigada.';carregarChat();}
  catch(err){m.className='msg err';m.textContent='Não foi possível enviar: '+err.message;}};
}
async function carregarChat(){let h=document.getElementById('chatHist');if(!h)return;
 try{let rows=await lerChatDB();
  h.innerHTML=rows.length?rows.map(r=>'<div class="line"><span><b>'+(r.sender==='admin'?'AMÉLIA':'Você')+':</b> '+esc(String(r.message).replace(/^[^:]+:\s*/,''))+'</span></div>').join(''):'<p class="msg">Sem mensagens ainda. Escreva a primeira.</p>';
 }catch(e){h.innerHTML='<p class="msg">Sem mensagens ainda. Escreva a primeira.</p>';}}
async function admin(){
 if(!logado()||emailAtual()!==ADMIN){app.innerHTML='<div class="page"><h1>Administração</h1><p class="sub">Área reservada à administração da loja.</p><p style="text-align:center"><a class="btn" href="#conta/admin">Entrar</a></p></div>';return;}
 app.innerHTML='<div class="page"><h1>Administração</h1><p class="sub">Encomendas e mensagens da AMÉLIA.</p><div id="adm"><p class="msg" style="text-align:center">A carregar…</p></div></div>';
 try{let d=await adminDados();
  document.getElementById('adm').innerHTML='<div class="duo"><div class="box"><h2>Encomendas ('+d.enc.length+')</h2>'
  +(d.enc.length?d.enc.map(h=>'<div class="line"><span><b>'+esc(h.order_number)+'</b> — '+esc(h.customer_name)+'<br>'+esc(h.phone)+' · '+esc(h.payment_method)+' · '+esc(h.status)+'</span><b>'+fmt(h.total)+'</b></div>').join(''):'<p class="msg">Sem encomendas.</p>')
  +'</div><div class="box"><h2>Mensagens ('+d.chat.length+')</h2>'
  +(d.chat.length?d.chat.map(r=>'<div class="line"><span>'+esc(r.message)+'</span></div>').join(''):'<p class="msg">Sem mensagens.</p>')+'</div></div>';
 }catch(e){document.getElementById('adm').innerHTML='<p class="msg err" style="text-align:center">Não foi possível carregar: '+esc(e.message)+'</p>';}
}
function legal(tipo){
 let priv=tipo==='privacidade';
 app.innerHTML='<div class="page"><h1>'+(priv?'Privacidade':'Termos')+'</h1><div class="legal" style="margin-top:36px">'
 +(priv?'<p>A AMÉLIA recolhe apenas os dados necessários para criar a sua conta, processar encomendas, entregar peças e responder no chat: nome, e-mail, telefone e endereço de entrega.</p><p>Os dados ficam guardados de forma segura e nunca são vendidos a terceiros. O pagamento por M-Pesa ou e-Mola é confirmado consigo antes de qualquer cobrança; não guardamos PINs.</p><p>Pode pedir acesso, correção ou eliminação dos seus dados a qualquer momento através do chat da loja.</p>'
 :'<p>Ao encomendar na AMÉLIA, a encomenda fica registada como pendente até à confirmação do pagamento por M-Pesa ou e-Mola. Nenhuma cobrança é feita antes dessa confirmação.</p><p>Entrega em 2 a 5 dias úteis, gratuita em encomendas acima de 15.000 MT. Trocas de tamanho gratuitas conforme disponibilidade, com a peça sem uso e com etiquetas.</p><p>Os preços são apresentados em meticais (MT) e incluem impostos aplicáveis. Peças em saldos têm desconto já aplicado no preço mostrado.</p>')
 +'</div></div>';
}
function render(){
 clearInterval(window._rail);
 let h=(location.hash||'#inicio').slice(1),partes=h.split('/');
 document.body.dataset.pagina=partes[0]||'inicio';
 window.scrollTo(0,0);contar();
 if(partes[0]==='loja')loja(cats[partes[1]]?partes[1]:'todos');
 else if(partes[0]==='produto')produto(partes[1]);
 else if(partes[0]==='conta')conta(partes[1]?'#'+partes[1]:'');
 else if(partes[0]==='encomenda')encomenda();
 else if(partes[0]==='chat')chat();
 else if(partes[0]==='admin')admin();
 else if(partes[0]==='privacidade'||partes[0]==='termos')legal(partes[0]);
 else home();
}
addEventListener('hashchange',render);
let burger=document.getElementById('burger'),menu=document.getElementById('menu');
function abrirMenu(abrir){menu.classList.toggle('open',abrir);menu.setAttribute('aria-hidden',String(!abrir));burger.setAttribute('aria-expanded',String(abrir));document.body.style.overflow=abrir?'hidden':'';}
burger.onclick=()=>abrirMenu(true);
menu.querySelector('.fechar').onclick=()=>abrirMenu(false);
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>abrirMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')abrirMenu(false);});
addEventListener('scroll',()=>{document.getElementById('hdr').classList.toggle('scrolled',scrollY>40);},{passive:true});
render();
