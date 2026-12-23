/* Galeria de fotos por servico - MasterServ Limeira */
(function () {
'use strict';
var PERFIL = 'https://www.instagram.com/masterservlimeira_/';
function f(nome, legenda) { return { src: 'assets/' + nome, legenda: legenda }; }
var SERVICOS = [
{ chave:'ar', titulo:'Ar-Condicionado', instagram:'https://www.instagram.com/p/Dg91Gi-kzQQ/', termos:['ar-condicionado','ar condicionado','climatiza'], fotos:[
f('ar-condicionado-instalado.jpg','Ar-condicionado instalado'),
f('ar-condicionado-instalacao-depois.jpg','Instalação de ar-condicionado - depois'),
f('ar-condicionado-instalacao-vacuo.jpg','Vácuo na instalacao do ar-condicionado'),
f('ar-condicionado-instalacao-painel.jpg','Painel do ar-condicionado'),
f('ar-condicionado-limpeza.jpg','Limpeza de ar-condicionado'),
f('limpeza-ar-condicionado.jpg','Higienização de ar-condicionado'),
f('serpentina-suja.jpg','Turbina suja - antes da limpeza'),
f('ar-condicionado-limpeza-interna.jpg','Limpeza interna do ar-condicionado'),
f('ar-condicionado-limpeza-pecas.jpg','Peças do ar-condicionado na limpeza'),
f('limpeza-ar-condicionado-desmontado.jpg','Ar-condicionado desmontado para limpeza')] },
{ chave:'câmeras', titulo:'Câmeras de Segurança', instagram:'https://www.instagram.com/p/DhC-tb1CThz/', termos:['câmera','cftv','dvr','monitoramento'], fotos:[
f('câmeras-seguranca.jpg','Câmeras de seguranca instaladas'),
f('camera-instalacao-1.jpg','Instalação de câmera'),
f('camera-instalacao-2.jpg','Instalação de câmera'),
f('camera-instalacao-3.jpg','Instalação de câmera'),
f('camera-instalacao-externa.jpg','Camera externa instalada'),
f('camera-instalacao-teto.jpg','Camera instalada no teto'),
f('camera-monitoramento-tv.jpg','Monitoramento das câmeras na TV'),
f('dvr-câmeras-instalacao.jpg','DVR das câmeras instalado')] },
{ chave:'cerca', titulo:'Cerca Elétrica', instagram:'https://www.instagram.com/p/DhJAIWskT8u/', termos:['cerca'], fotos:[
f('cerca-eletrica.jpg','Cerca elétrica instalada'),
f('cerca-eletrica-instalacao.jpg','Instalação de cerca elétrica'),
f('cerca-eletrica-instalacao-2.jpg','Instalação de cerca elétrica'),
f('cerca-eletrica-instalacao-3.jpg','Instalação de cerca elétrica'),
f('central-cerca-eletrica.jpg','Central da cerca elétrica'),
f('galeria/galeria-cerca-eletrica-1.jpg','Cerca elétrica')] },
{ chave:'fechadura', titulo:'Fechadura Eletrônica', instagram:'https://www.instagram.com/p/DhNULx7pAIF/', termos:['fechadura'], fotos:[
f('fechadura-eletronica.jpg','Fechadura eletrônica instalada'),
f('fechadura-digital-instalacao.jpg','Instalação de fechadura digital'),
f('fechadura-instalacao-1.jpg','Instalação de fechadura eletrônica'),
f('fechadura-instalacao-2.jpg','Instalação de fechadura eletrônica'),
f('fechadura-instalacao-3.jpg','Instalação de fechadura eletrônica'),
f('fechadura-instalacao-4.jpg','Instalação de fechadura eletrônica')] },
{ chave:'interfone', titulo:'Interfone', instagram:PERFIL, termos:['interfone','porteiro'], fotos:[
f('interfone.jpg','Interfone instalado'),
f('interfone-instalacao.jpg','Instalação de interfone'),
f('interfone-instalacao-1.jpg','Instalação de interfone'),
f('interfone-instalacao-2.jpg','Instalação de interfone'),
f('interfone-instalacao-3.jpg','Instalação de interfone'),
f('porteiro-eletronico-instalacao.jpg','Porteiro eletronico instalado')] },
{ chave:'ventilador', titulo:'Ventilador de Teto', instagram:PERFIL, termos:['ventilador'], fotos:[
f('ventilador-teto.jpg','Ventilador de teto instalado'),
f('ventilador-instalado.jpg','Ventilador instalado'),
f('ventilador-instalacao-teto.jpg','Instalação de ventilador de teto'),
f('ventilador-instalacao-1.jpg','Instalação de ventilador'),
f('ventilador-instalacao-2.jpg','Instalação de ventilador'),
f('ventilador-instalacao-3.jpg','Instalação de ventilador')] },
{ chave:'chuveiro', titulo:'Chuveiro Eletrico', instagram:PERFIL, termos:['chuveiro'], fotos:[
f('chuveiro-eletrico.jpg','Chuveiro elétrico instalado'),
f('chuveiro-instalacao.jpg','Instalação de chuveiro elétrico'),
f('chuveiro-instalacao-1.jpg','Instalação de chuveiro'),
f('chuveiro-instalacao-2.jpg','Instalação de chuveiro')] },
{ chave:'tv', titulo:'Instalação de TV', instagram:PERFIL, termos:['tv','televisao','suporte'], fotos:[
f('instalacao-tv.jpg','TV instalada na parede'),
f('tv-instalacao-parede.jpg','Instalação de TV na parede'),
f('tv-instalacao-parede-1.jpg','Instalação de TV na parede'),
f('tv-instalacao-parede-2.jpg','Instalação de TV na parede'),
f('suporte-tv-instalacao.jpg','Suporte de TV instalado')] },
{ chave:'portão', titulo:'Portão Automatico', instagram:PERFIL, termos:['portão','motor'], fotos:[
f('portao-automatico.jpg','Portão automático'),
f('motor-portao.jpg','Motor de portão'),
f('motor-portao-instalacao.jpg','Instalação de motor de portão'),
f('portao-automatico-instalacao.jpg','Instalação de portão automático'),
f('controle-portao.jpg','Controle do portão automático')] },
{ chave:'elétrica', titulo:'Elétrica', instagram:PERFIL, termos:['eletric','iluminacao','quadro','disjuntor','padrao'], fotos:[
f('eletrica-residencial.jpg','Elétrica residencial'),
f('manutencao-eletrica.jpg','Manutenção elétrica'),
f('quadro-distribuicao.jpg','Quadro de distribuição'),
f('quadro-eletrico-instalacao.jpg','Instalação de quadro elétrico'),
f('quadro-eletrico-disjuntores.jpg','Disjuntores do quadro elétrico'),
f('padrao-entrada-eletrica.jpg','Padrao de entrada elétrica'),
f('iluminacao-instalacao.jpg','Instalação de iluminacao'),
f('lustre-instalacao.jpg','Instalação de lustre'),
f('fita-led-instalacao.jpg','Instalação de fita de LED')] }
];
function normalizar(t){return (t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function servicoDe(texto){var t=normalizar(texto);for(var i=0;i<SERVICOS.length;i++){var s=SERVICOS[i];for(var j=0;j<s.termos.length;j++){if(t.indexOf(normalizar(s.termos[j]))!==-1)return s;}}return null;}
var css=document.createElement('style');
css.textContent=
'.service-card{cursor:pointer}'+
'.service-card .ver-fotos{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 12px;border:1px solid currentColor;border-radius:999px;font-size:.85rem;font-weight:600;opacity:.85}'+
'.service-card:hover .ver-fotos{opacity:1}'+
'.gallery-item{cursor:pointer}'+
'.galeria-overlay{position:fixed;inset:0;z-index:99999;background:rgba(8,10,14,.96);display:none;flex-direction:column;color:#fff}'+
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
'.galeria-rodape{display:flex;justify-content:center;padding:12px 16px 20px}'+
'.galeria-instagram{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:#fff!important;text-decoration:none;font-weight:700;padding:13px 22px;border-radius:999px;font-size:1rem}';
document.head.appendChild(css);
var overlay=document.createElement('div');
overlay.className='galeria-overlay';
overlay.setAttribute('role','dialog');
overlay.setAttribute('aria-modal','true');
overlay.innerHTML=
'<div class="galeria-topo"><h3></h3><button type="button" class="galeria-fechar" aria-label="Fechar galeria">&times;</button></div>'+
'<div class="galeria-palco"><button type="button" class="galeria-seta galeria-anterior" aria-label="Foto anterior">&#8249;</button><img alt=""><button type="button" class="galeria-seta galeria-proxima" aria-label="Proxima foto">&#8250;</button></div>'+
'<div class="galeria-legenda"></div><div class="galeria-contador"></div><div class="galeria-miniaturas"></div>'+
'<div class="galeria-rodape"><a class="galeria-instagram" target="_blank" rel="noopener noreferrer">Ver vídeo no Instagram</a></div>';
document.body.appendChild(overlay);
var tituloEl=overlay.querySelector('h3');
var imgEl=overlay.querySelector('.galeria-palco img');
var legendaEl=overlay.querySelector('.galeria-legenda');
var contadorEl=overlay.querySelector('.galeria-contador');
var miniaturasEl=overlay.querySelector('.galeria-miniaturas');
var instagramEl=overlay.querySelector('.galeria-instagram');
var atual=null,indice=0,toqueX=null;
function montarMiniaturas(){miniaturasEl.innerHTML='';atual.fotos.forEach(function(foto,i){var t=document.createElement('img');t.src=foto.src;t.alt=foto.legenda;t.loading='lazy';t.addEventListener('click',function(){mostrar(i);});t.addEventListener('error',function(){t.remove();});miniaturasEl.appendChild(t);});}
function mostrar(i){if(!atual||!atual.fotos.length)return;indice=(i+atual.fotos.length)%atual.fotos.length;var foto=atual.fotos[indice];imgEl.src=foto.src;imgEl.alt=foto.legenda;legendaEl.textContent=foto.legenda;contadorEl.textContent=(indice+1)+' de '+atual.fotos.length;var thumbs=miniaturasEl.children;for(var k=0;k<thumbs.length;k++)thumbs[k].className=k===indice?'ativa':'';if(thumbs[indice])thumbs[indice].scrollIntoView({block:'nearest',inline:'center'});}
imgEl.addEventListener('error',function(){if(!atual)return;atual.fotos.splice(indice,1);if(atual.fotos.length){montarMiniaturas();mostrar(indice);}else fechar();});
function abrir(servico,fotoInicial){atual={titulo:servico.titulo,instagram:servico.instagram,fotos:servico.fotos.slice()};tituloEl.textContent=servico.titulo;instagramEl.href=servico.instagram;montarMiniaturas();overlay.classList.add('aberta');document.body.style.overflow='hidden';var inicio=0;if(fotoInicial){for(var i=0;i<atual.fotos.length;i++){if(fotoInicial.indexOf(atual.fotos[i].src)!==-1){inicio=i;break;}}}mostrar(inicio);overlay.querySelector('.galeria-fechar').focus();}
function fechar(){overlay.classList.remove('aberta');document.body.style.overflow='';atual=null;}
overlay.querySelector('.galeria-fechar').addEventListener('click',fechar);
overlay.querySelector('.galeria-anterior').addEventListener('click',function(){mostrar(indice-1);});
overlay.querySelector('.galeria-proxima').addEventListener('click',function(){mostrar(indice+1);});
overlay.addEventListener('click',function(e){if(e.target===overlay)fechar();});
document.addEventListener('keydown',function(e){if(!overlay.classList.contains('aberta'))return;if(e.key==='Escape')fechar();if(e.key==='ArrowLeft')mostrar(indice-1);if(e.key==='ArrowRight')mostrar(indice+1);});
overlay.addEventListener('touchstart',function(e){toqueX=e.changedTouches[0].clientX;},{passive:true});
overlay.addEventListener('touchend',function(e){if(toqueX===null)return;var dx=e.changedTouches[0].clientX-toqueX;if(Math.abs(dx)>50)mostrar(indice+(dx<0?1:-1));toqueX=null;},{passive:true});
document.querySelectorAll('.service-card').forEach(function(card){
var titulo=card.querySelector('h3');
var servico=servicoDe(titulo?titulo.textContent:card.textContent);
if(!servico)return;
var dica=document.createElement('span');
dica.className='ver-fotos';
dica.textContent='Ver fotos';
(card.querySelector('.service-content')||card).appendChild(dica);
card.setAttribute('role','button');card.setAttribute('tabindex','0');
card.setAttribute('aria-label','Ver fotos de '+servico.titulo);
card.addEventListener('click',function(e){if(e.target.closest('a,button')&&!e.target.closest('.ver-fotos'))return;abrir(servico);});
card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(servico);}});
});
var vistas={};
document.querySelectorAll('.gallery-item').forEach(function(item){
var img=item.querySelector('img');
if(!img){item.remove();return;}
var src=img.getAttribute('src')||'';
if(vistas[src]){item.remove();return;}
vistas[src]=true;
img.addEventListener('error',function(){item.remove();});
if(img.complete&&img.naturalWidth===0){item.remove();return;}
item.querySelectorAll('figcaption,p,span').forEach(function(el){if(/serpentina/i.test(el.textContent))el.textContent=el.textContent.replace(/serpentina/gi,'turbina');});
if(/serpentina/i.test(img.alt))img.alt=img.alt.replace(/serpentina/gi,'turbina');
var servico=servicoDe(src+' '+img.alt+' '+item.textContent);
if(!servico)return;
item.setAttribute('role','button');item.setAttribute('tabindex','0');
item.setAttribute('aria-label','Ver fotos de '+servico.titulo);
item.addEventListener('click',function(){abrir(servico,src);});
item.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();abrir(servico,src);}});
});
})();
