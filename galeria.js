/* Galeria de fotos por serviço - MasterServ Limeira
   Clique num card de serviço (ou numa foto de "Nossos trabalhos")
   para abrir a galeria daquele serviço, com link para o Instagram. */
(function () {
'use strict';
var PERFIL = 'https://www.instagram.com/masterservlimeira_/';
function f(nome, legenda) { return { src: 'assets/' + nome, legenda: legenda }; }
var SERVICOS = [
{ chave:'ar', titulo:'Ar-Condicionado', videos:[['Vídeo: higienização','https://www.instagram.com/reel/Dg0Usi6RjWx/'],['Vídeo: instalação','https://www.instagram.com/reel/DgX5sXQR_r8/']], instagram:'https://www.instagram.com/reel/Dg0Usi6RjWx/', termos:['ar condicionado','ar-condicionado','climatiza','serpentina','turbina','trabalho-ar'], fotos:[
f('ar-condicionado-tecnico-luva-web.jpg','Técnico trabalhando no ar-condicionado'),
 
f('ar-manutencao-web.jpg','Manutenção de ar-condicionado'),
f('ar.jpg','Ar-condicionado instalado'),
f('trabalho-ar.jpg','Serviço em ar-condicionado'),
f('trabalho-ar1.jpg','Serviço em ar-condicionado'),
f('trabalho-serpentina-suja.jpg','Turbina suja - antes da limpeza'),
f('trabalho-serpentina-limpa.jpg','Turbina limpa - depois da limpeza')] },
{ chave:'cameras', titulo:'Câmeras de Segurança', videos:[['Vídeo: câmeras','https://www.instagram.com/reel/Dgc6WEXRq94/']],instagram:'https://www.instagram.com/reel/Dgc6WEXRq94/', termos:['camera','cftv','dvr','monitoramento'], fotos:[
f('camera.jpg','Câmera de segurança instalada'),
f('trabalho-camera.jpg','Instalação de câmera de segurança')] },
{ chave:'cerca', titulo:'Cerca Elétrica', instagram:'https://www.instagram.com/p/DhJAIWskT8u/', termos:['cerca'], fotos:[
f('cerca.jpg','Cerca elétrica instalada')] },
{ chave:'interfone-fechadura', titulo:'Interfone e Fechadura', videos:[['Vídeo: fechadura eletrônica','https://www.instagram.com/reel/DeutG2Bvybn/'],['Vídeo: interfone','https://www.instagram.com/reel/DgdFvCGCue4/'],['Vídeo: vídeo porteiro','https://www.instagram.com/reel/Dd9iDJ0ipD3/']],instagram:'https://www.instagram.com/reel/DeutG2Bvybn/', termos:['interfone','fechadura','porteiro'], fotos:[
f('interfone.jpg','Interfone instalado'),
f('trabalho-interfone.jpg','Instalação de interfone')] },
{ chave:'ventilador', titulo:'Ventilador de Teto', videos:[['Vídeo: ventilador','https://www.instagram.com/reel/DgQNT5qA6sd/']], instagram:'https://www.instagram.com/reel/DgQNT5qA6sd/', termos:['ventilador'], fotos:[
f('ventilador.jpg','Ventilador de teto instalado'),
f('trabalho-ventilador.jpg','Instalação de ventilador de teto'),
f('depois-ventilador-ligado-web.jpg','Ventilador instalado e ligado')] },
{ chave:'chuveiro', titulo:'Troca de Chuveiro', instagram:PERFIL, termos:['chuveiro','shower'], fotos:[
f('chuveiro-instalado-web.jpg','Chuveiro instalado'),
f('shower-installation.jpg','Instalação de chuveiro')] },
{ chave:'tv', titulo:'Instalação de TV', videos:[['Vídeo: instalação de TV','https://www.instagram.com/reel/DfnFLhNv99I/']], instagram:'https://www.instagram.com/reel/DfnFLhNv99I/', termos:['instalacao-tv','trabalho-tv','tv-installation','tv.jpg',' tv','tvs','televisao'], fotos:[
f('instalacao-tv-web.jpg','TV instalada na parede'),
f('trabalho-tv1.jpg','Instalação de TV'),
f('tv-installation.jpg','Instalação de TV na parede'),
f('tv.jpg','TV instalada')] },
{ chave:'portao', titulo:'Portão Elétrico', videos:[['Vídeo: reparo de portão','https://www.instagram.com/reel/DgyHwfYx3Le/']], instagram:'https://www.instagram.com/reel/DgyHwfYx3Le/', termos:['portao'], fotos:[
f('portao.jpg','Portão elétrico')] },
{ chave:'eletrica', titulo:'Elétrica em Geral', instagram:PERFIL, termos:['eletric','cable','outlet','cabos','iluminacao','quadro','disjuntor'], fotos:[
f('eletrica.jpg','Serviço de elétrica'),
f('cable-installation.jpg','Instalação de cabos'),
f('outlet-installation.jpg','Instalação de tomada'),
f('trabalho-cabos1.jpg','Passagem de cabos')] }
];
function normalizar(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function servicoDe(texto){var t=normalizar(texto);for(var i=0;i<SERVICOS.length;i++){var s=SERVICOS[i];for(var j=0;j<s.termos.length;j++){if(t.indexOf(normalizar(s.termos[j]))!==-1)return s;}}return null;}
var css=document.createElement('style');
css.textContent=
'.service-card{cursor:pointer}'+
'.service-card .ver-fotos{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 12px;border:1px solid currentColor;border-radius:999px;font-size:.85rem;font-weight:600;opacity:.85}'+
'.service-card:hover .ver-fotos{opacity:1}'+
'.gallery-item{cursor:pointer}'+
'.galeria-overlay{position:fixed;inset:0;z-index:2147483000;background:#080a0e;display:none;flex-direction:column;color:#fff}'+
'.galeria-overlay.aberta{display:flex}'+
'.galeria-topo{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px}'+
'.galeria-topo h3{margin:0;font-size:1.15rem;color:#fff}'+
'.galeria-fechar{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:999px;width:44px;height:44px;font-size:1.4rem;line-height:1;cursor:pointer;flex:0 0 auto}'+
'.galeria-palco{position:relative;flex:1;display:flex;align-items:center;justify-content:center;min-height:0;padding:0 8px}'+
'.galeria-palco img{max-width:100%;max-height:100%;object-fit:contain;border-radius:10px}'+
'.galeria-seta{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;width:48px;height:48px;font-size:1.6rem;cursor:pointer;z-index:2}'+
'.galeria-anterior{left:10px}.galeria-proxima{right:10px}'+
'.galeria-legenda{text-align:center;padding:10px 16px 4px;font-size:1rem}'+
'.galeria-contador{text-align:center;opacity:.75;font-size:.85rem;padding-bottom:8px}'+
'.galeria-miniaturas{display:flex;gap:8px;overflow-x:auto;padding:8px 16px}'+
'.galeria-miniaturas img{width:64px;height:64px;object-fit:cover;border-radius:8px;opacity:.55;cursor:pointer;flex:0 0 auto}'+
'.galeria-miniaturas img.ativa{opacity:1;outline:2px solid #fff}'+
'.galeria-rodape{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding:12px 16px 20px}'+
'.galeria-instagram{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:#fff!important;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:999px;font-size:1rem}';
document.head.appendChild(css);
var overlay=document.createElement('div');
overlay.className='galeria-overlay';
overlay.setAttribute('role','dialog');
overlay.setAttribute('aria-modal','true');
overlay.innerHTML=
'<div class="galeria-topo"><h3></h3><button type="button" class="galeria-fechar" aria-label="Fechar galeria">&times;</button></div>'+
'<div class="galeria-palco"><button type="button" class="galeria-seta galeria-anterior" aria-label="Foto anterior">&#8249;</button><img alt=""><button type="button" class="galeria-seta galeria-proxima" aria-label="Próxima foto">&#8250;</button></div>'+
'<div class="galeria-legenda"></div><div class="galeria-contador"></div><div class="galeria-miniaturas"></div>'+
'<div class="galeria-rodape"><a class="galeria-instagram" target="_blank" rel="noopener noreferrer">Ver vídeo no Instagram</a></div>';
document.body.appendChild(overlay);
var tituloEl=overlay.querySelector('h3');
var imgEl=overlay.querySelector('.galeria-palco img');
var legendaEl=overlay.querySelector('.galeria-legenda');
var contadorEl=overlay.querySelector('.galeria-contador');
var miniaturasEl=overlay.querySelector('.galeria-miniaturas');
var rodapeEl=overlay.querySelector('.galeria-rodape');
var atual=null,indice=0,toqueX=null;
function montarMiniaturas(){miniaturasEl.innerHTML='';atual.fotos.forEach(function(foto,i){var t=document.createElement('img');t.src=foto.src;t.alt=foto.legenda;t.loading='lazy';t.addEventListener('click',function(){mostrar(i);});t.addEventListener('error',function(){t.remove();});miniaturasEl.appendChild(t);});}
function mostrar(i){if(!atual||!atual.fotos.length)return;indice=(i+atual.fotos.length)%atual.fotos.length;var foto=atual.fotos[indice];imgEl.src=foto.src;imgEl.alt=foto.legenda;legendaEl.textContent=foto.legenda;contadorEl.textContent=(indice+1)+' de '+atual.fotos.length;var thumbs=miniaturasEl.children;for(var k=0;k<thumbs.length;k++)thumbs[k].className=k===indice?'ativa':'';if(thumbs[indice])thumbs[indice].scrollIntoView({block:'nearest',inline:'center'});}
imgEl.addEventListener('error',function(){if(!atual)return;atual.fotos.splice(indice,1);if(atual.fotos.length){montarMiniaturas();mostrar(indice);}else fechar();});
function abrir(servico,fotoInicial){atual={titulo:servico.titulo,instagram:servico.instagram,fotos:servico.fotos.slice()};tituloEl.textContent=servico.titulo;rodapeEl.innerHTML='';(servico.videos||[['Ver video no Instagram',servico.instagram]]).forEach(function(v){var a=document.createElement('a');a.className='galeria-instagram';a.href=v[1];a.target='_blank';a.rel='noopener noreferrer';a.textContent=v[0];rodapeEl.appendChild(a);});montarMiniaturas();overlay.classList.add('aberta');document.body.style.overflow='hidden';var inicio=0;if(fotoInicial){for(var i=0;i<atual.fotos.length;i++){if(fotoInicial.indexOf(atual.fotos[i].src)!==-1){inicio=i;break;}}}mostrar(inicio);overlay.querySelector('.galeria-fechar').focus();}
function fechar(){overlay.classList.remove('aberta');document.body.style.overflow='';atual=null;}
overlay.querySelector('.galeria-fechar').addEventListener('click',fechar);
overlay.querySelector('.galeria-anterior').addEventListener('click',function(){mostrar(indice-1);});
overlay.querySelector('.galeria-proxima').addEventListener('click',function(){mostrar(indice+1);});
overlay.addEventListener('click',function(e){if(e.target===overlay)fechar();});
document.addEventListener('keydown',function(e){if(!overlay.classList.contains('aberta'))return;if(e.key==='Escape')fechar();if(e.key==='ArrowLeft')mostrar(indice-1);if(e.key==='ArrowRight')mostrar(indice+1);});
overlay.addEventListener('touchstart',function(e){toqueX=e.changedTouches[0].clientX;},{passive:true});
overlay.addEventListener('touchend',function(e){if(toqueX===null)return;var dx=e.changedTouches[0].clientX-toqueX;if(Math.abs(dx)>50)mostrar(indice+(dx<0?1:-1));toqueX=null;},{passive:true});
/* Cards de serviço clicáveis (sem atrapalhar botões/links do card) */
document.querySelectorAll('.service-card').forEach(function(card){
var titulo=card.querySelector('h3');
var servico=servicoDe(titulo?titulo.textContent:card.textContent);
if(!servico)return;
var dica=document.createElement('span');
dica.className='ver-fotos';
dica.textContent='Ver fotos';
(card.querySelector('.service-body')||card).appendChild(dica);
card.setAttribute('role','button');card.setAttribute('tabindex','0');
card.setAttribute('aria-label','Ver fotos de '+servico.titulo);
card.addEventListener('click',function(e){if(e.target.closest('a,button')&&!e.target.closest('.ver-fotos'))return;abrir(servico);});
card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(servico);}});
});
/* Galeria geral organizada: sem fotos repetidas, sem itens quebrados,
   clicável e com a legenda da turbina corrigida (não é serpentina). */
var vistas={};
document.querySelectorAll('.gallery-item').forEach(function(item){
var img=item.querySelector('img');
if(!img){item.remove();return;}
var src=img.getAttribute('src')||'';
if(vistas[src]){item.remove();return;}
vistas[src]=true;
img.addEventListener('error',function(){item.remove();});
if(img.complete&&img.naturalWidth===0){item.remove();return;}
var servico=servicoDe(src+' '+img.alt);
item.querySelectorAll('.overlay,figcaption,p,span').forEach(function(el){
if(/serpentina/i.test(el.textContent))el.textContent=el.textContent.replace(/serpentina/gi,'turbina');
if(servico&&servico.chave==='tv'&&/ar.?condicionado/i.test(el.textContent))el.textContent='Instalação de TV';
});
if(/serpentina/i.test(img.alt))img.alt=img.alt.replace(/serpentina/gi,'turbina');
if(!servico)return;
item.setAttribute('role','button');item.setAttribute('tabindex','0');
item.setAttribute('aria-label','Ver fotos de '+servico.titulo);
item.addEventListener('click',function(){abrir(servico,src);});
item.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(servico,src);}});
});
})();
