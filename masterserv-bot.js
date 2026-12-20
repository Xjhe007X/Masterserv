// MasterServ Limeira — Assistente Virtual (versão guiada pelo guia de atendimento)
// Sem custo de API: fluxos por serviço, preços de referência do guia oficial,
// perguntas certas e resumo pronto para o WhatsApp (19) 99300-7408.
// Regras do guia: preços são referência de mão de obra (nunca orçamento final),
// uma pergunta por vez, nunca inventar preço/prazo/garantia, segurança primeiro.
(function () {
  var WHATS = "5519993007408";

  var SERVICOS = {
    ar: {
      nome: "Ar-condicionado",
      opcoes: [
        { id: "instalacao", rotulo: "Instalação", preco: "a partir de R$ 500 (parede a parede); com acesso pelo telhado, a partir de R$ 550; embutido com infraestrutura pronta, R$ 600",
          perguntas: [
            { id: "btus", texto: "Qual a capacidade do aparelho? (ex.: 9.000, 12.000, 18.000 BTUs — se não souber, tudo bem)", opcoes: ["9.000", "12.000", "18.000 ou mais", "Não sei"] },
            { id: "local", texto: "É casa ou apartamento? A condensadora fica em parede, telhado ou já tem infraestrutura pronta?", opcoes: ["Casa — parede", "Casa — telhado", "Apartamento — infraestrutura pronta", "Não sei"] }
          ] },
        { id: "higienizacao", rotulo: "Higienização / limpeza", preco: "básica R$ 150, completa R$ 250, premium R$ 480 (valores de referência da mão de obra)",
          perguntas: [
            { id: "qtd", texto: "Quantos aparelhos são?", opcoes: ["1", "2", "3 ou mais"] },
            { id: "sintoma", texto: "O aparelho está com algum sintoma? (cheiro, vazamento, não gela bem)", opcoes: ["Só limpeza de rotina", "Cheiro ruim", "Vazando água", "Não gela bem"] }
          ] },
        { id: "manutencao", rotulo: "Manutenção / não está gelando", preco: "o diagnóstico é feito na visita; visita técnica R$ 50, abatida do serviço contratado conforme condições",
          perguntas: [
            { id: "sintoma", texto: "O que está acontecendo com o aparelho?", opcoes: ["Não gela", "Gela pouco", "Vazando água", "Barulho estranho", "Não liga"] }
          ] }
      ]
    },
    eletrica: {
      nome: "Elétrica",
      opcoes: [
        { id: "tomada", rotulo: "Tomadas / interruptores", preco: "R$ 35 por unidade; em quantidade, a partir de R$ 30 por unidade",
          perguntas: [ { id: "qtd", texto: "Quantas tomadas/interruptores são?", opcoes: ["1", "2 a 5", "Mais de 5"] } ] },
        { id: "chuveiro", rotulo: "Chuveiro / torneira elétrica", preco: "chuveiro convencional R$ 80 (mão de obra; resistência/material à parte)",
          perguntas: [ { id: "tipo", texto: "É troca do chuveiro, da resistência ou instalação nova?", opcoes: ["Troca do chuveiro", "Troca da resistência", "Instalação nova"] } ] },
        { id: "reparo", rotulo: "Reparo / problema elétrico", preco: "pequenos reparos a partir de R$ 90; média complexidade a partir de R$ 150; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "sintoma", texto: "O que está acontecendo?", opcoes: ["Disjuntor desarmando", "Tomada sem energia", "Cheiro de queimado / faíscas", "Luz falhando", "Outro"] } ] },
        { id: "iluminacao", rotulo: "Iluminação / refletor / LED", preco: "refletor padrão a partir de R$ 60; perfil de LED e automação sob orçamento",
          perguntas: [ { id: "tipo", texto: "O que você quer instalar?", opcoes: ["Refletor", "Luminárias", "Perfil de LED", "Automação residencial"] } ] }
      ]
    },
    cameras: {
      nome: "Câmeras de segurança",
      opcoes: [
        { id: "instalacao", rotulo: "Instalar câmeras", preco: "sob orçamento conforme quantidade e pontos; a visita técnica de R$ 50 é abatida do serviço contratado",
          perguntas: [
            { id: "qtd", texto: "Quantas câmeras você imagina?", opcoes: ["1 a 2", "3 a 4", "5 ou mais", "Quero uma sugestão"] },
            { id: "local", texto: "É para casa ou comércio?", opcoes: ["Casa", "Comércio"] }
          ] },
        { id: "manutencao", rotulo: "Câmera parou / manutenção", preco: "sob avaliação; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "sintoma", texto: "O que aconteceu?", opcoes: ["Parou de gravar", "Sem imagem no celular", "Imagem ruim", "Quero ampliar o sistema"] } ] }
      ]
    },
    cerca: {
      nome: "Cerca elétrica",
      opcoes: [
        { id: "instalacao", rotulo: "Instalar cerca elétrica", preco: "sob orçamento conforme metragem do muro; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "local", texto: "É casa ou comércio?", opcoes: ["Casa", "Comércio"] } ] },
        { id: "manutencao", rotulo: "Cerca com problema", preco: "sob avaliação; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "sintoma", texto: "Qual o problema?", opcoes: ["Disparando sozinha", "Não arma", "Fio rompido", "Outro"] } ] }
      ]
    },
    fechadura: {
      nome: "Fechaduras",
      opcoes: [
        { id: "digital", rotulo: "Fechadura eletrônica / digital", preco: "mão de obra a partir de R$ 300 (fechadura à parte; acessos por senha, biometria ou cartão conforme o modelo)",
          perguntas: [ { id: "porta", texto: "A porta é de madeira, metal ou vidro?", opcoes: ["Madeira", "Metal", "Vidro", "Não sei"] } ] },
        { id: "troca", rotulo: "Troca de fechadura / cilindro", preco: "sob orçamento conforme o modelo; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "tipo", texto: "É troca completa ou só o cilindro (miolo)?", opcoes: ["Fechadura completa", "Só o cilindro", "Não sei"] } ] }
      ]
    },
    interfone: {
      nome: "Interfone / porteiro eletrônico",
      opcoes: [
        { id: "instalacao", rotulo: "Instalar interfone", preco: "sob orçamento; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "tipo", texto: "Você quer só áudio (interfone) ou com vídeo (vídeo porteiro)?", opcoes: ["Só áudio", "Com vídeo", "Quero uma sugestão"] } ] },
        { id: "manutencao", rotulo: "Interfone com problema", preco: "sob avaliação; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "sintoma", texto: "Qual o problema?", opcoes: ["Não chama", "Sem áudio", "Não abre o portão", "Outro"] } ] }
      ]
    },
    ventilador: {
      nome: "Ventilador de teto / parede",
      opcoes: [
        { id: "instalacao", rotulo: "Instalar ventilador", preco: "sob orçamento conforme o ponto; visita técnica R$ 50 (abatida do serviço contratado)",
          perguntas: [ { id: "tipo", texto: "É ventilador de teto ou de parede? Já tem o aparelho?", opcoes: ["Teto — já tenho", "Parede — já tenho", "Ainda vou comprar"] } ] }
      ]
    },
    outros: {
      nome: "Outros serviços",
      opcoes: [
        { id: "caixa", rotulo: "Limpeza de caixa d'água", preco: "a partir de R$ 230 por unidade",
          perguntas: [ { id: "qtd", texto: "Quantas caixas são?", opcoes: ["1", "2 ou mais"] } ] },
        { id: "suporte", rotulo: "Suporte de TV / câmeras", preco: "sob orçamento",
          perguntas: [ { id: "tipo", texto: "Suporte fixo ou articulado? Qual o tamanho da TV?", opcoes: ["Fixo", "Articulado"] } ] },
        { id: "geral", rotulo: "Outro serviço", preco: "me conta o que você precisa que o James avalia",
          perguntas: [] }
      ]
    }
  };

  var state = { servico: null, opcao: null, respostas: {}, etapa: "inicio" };

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }

  var css = ""
    + ".ms-bot{position:fixed;right:16px;bottom:16px;z-index:9999;font-family:inherit}"
    + ".ms-bot-btn{background:#0a2d5f;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}"
    + ".ms-bot-panel{display:none;width:min(360px,92vw);max-height:70vh;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.3);flex-direction:column}"
    + ".ms-bot-panel.open{display:flex}"
    + ".ms-bot-head{background:#0a2d5f;color:#fff;padding:12px 14px;font-weight:700}"
    + ".ms-bot-body{padding:12px;overflow-y:auto;background:#f4f7fb}"
    + ".ms-msg{background:#fff;border-radius:12px;padding:10px 12px;margin:0 0 8px;font-size:14px;line-height:1.45;color:#12263f;box-shadow:0 1px 3px rgba(0,0,0,.08)}"
    + ".ms-msg.user{background:#dff3e4;margin-left:40px}"
    + ".ms-opts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}"
    + ".ms-opt{border:1px solid #0a2d5f;color:#0a2d5f;background:#fff;border-radius:999px;padding:7px 12px;font-size:13px;cursor:pointer}"
    + ".ms-opt:hover{background:#0a2d5f;color:#fff}"
    + ".ms-cta{display:block;text-align:center;background:#25d366;color:#fff;text-decoration:none;font-weight:700;border-radius:10px;padding:11px;margin-top:6px}"
    + ".ms-note{font-size:12px;color:#5b6b7f}";

  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  var root = el('<div class="ms-bot"><div class="ms-bot-panel" id="msPanel">'
    + '<div class="ms-bot-head">Assistente MasterServ Limeira</div>'
    + '<div class="ms-bot-body" id="msBody"></div></div>'
    + '<button class="ms-bot-btn" id="msToggle">💬 Orçamento rápido</button></div>');
  document.body.appendChild(root);

  var body = root.querySelector("#msBody");
  var panel = root.querySelector("#msPanel");

  function msg(texto, usuario) {
    var m = el('<div class="ms-msg' + (usuario ? " user" : "") + '"></div>');
    m.textContent = texto; body.appendChild(m); body.scrollTop = body.scrollHeight;
  }
  function opcoes(lista, aoClicar) {
    var wrap = el('<div class="ms-opts"></div>');
    lista.forEach(function (o) {
      var b = el('<button class="ms-opt"></button>'); b.textContent = o.rotulo || o;
      b.onclick = function () { wrap.remove(); msg(o.rotulo || o, true); aoClicar(o); };
      wrap.appendChild(b);
    });
    body.appendChild(wrap); body.scrollTop = body.scrollHeight;
  }
  function linkWhats(texto) { return "https://wa.me/" + WHATS + "?text=" + encodeURIComponent(texto); }

  function inicio() {
    state = { servico: null, opcao: null, respostas: {}, etapa: "inicio" };
    msg("Olá! Sou o assistente da MasterServ Limeira. 🔧 Em menos de 1 minuto eu monto seu pedido de orçamento e te passo para o WhatsApp do James. O que você precisa?");
    opcoes(Object.keys(SERVICOS).map(function (k) { return { id: k, rotulo: SERVICOS[k].nome }; }), function (o) {
      state.servico = o.id; escolherOpcao();
    });
  }
  function escolherOpcao() {
    var s = SERVICOS[state.servico];
    msg("Certo: " + s.nome + ". O que seria?");
    opcoes(s.opcoes, function (o) {
      state.opcao = o;
      msg("Preço de referência: " + o.preco + ". O valor final é confirmado após avaliação — materiais são à parte, quando houver.");
      perguntar(0);
    });
  }
  function perguntar(i) {
    var ps = state.opcao.perguntas || [];
    if (i >= ps.length) return bairro();
    var p = ps[i];
    msg(p.texto);
    opcoes(p.opcoes.map(function (t) { return { rotulo: t }; }), function (o) {
      state.respostas[p.id] = o.rotulo;
      if (o.rotulo === "Cheiro de queimado / faíscas") {
        msg("⚠️ Segurança primeiro: não use esse circuito e não abra o quadro. Desligue o disjuntor desse ponto, se souber qual é, e chame atendimento profissional o quanto antes.");
      }
      perguntar(i + 1);
    });
  }
  function bairro() {
    msg("Qual bairro/cidade do serviço? (atendemos Limeira e região, conforme disponibilidade)");
    var wrap = el('<div class="ms-opts"></div>');
    var inp = el('<input type="text" placeholder="Ex.: Centro, Limeira" style="flex:1;padding:9px;border:1px solid #b9c6d6;border-radius:8px">');
    var b = el('<button class="ms-opt">Enviar</button>');
    b.onclick = function () {
      var v = inp.value.trim(); if (!v) return;
      wrap.remove(); msg(v, true); state.respostas.bairro = v; finalizar();
    };
    wrap.appendChild(inp); wrap.appendChild(b); body.appendChild(wrap);
  }
  function finalizar() {
    var s = SERVICOS[state.servico], o = state.opcao;
    var linhas = ["Olá, MasterServ Limeira! Vim pelo site e quero um orçamento:", "",
      "Serviço: " + s.nome + " — " + o.rotulo];
    Object.keys(state.respostas).forEach(function (k) { linhas.push("• " + state.respostas[k]); });
    linhas.push("", "Pode me passar o orçamento e a disponibilidade?");
    msg("Perfeito! Montei seu pedido. É só tocar no botão para enviar ao WhatsApp do James — ele confirma o orçamento final e o horário.");
    var a = el('<a class="ms-cta" target="_blank" rel="noopener">Enviar para o WhatsApp</a>');
    a.href = linkWhats(linhas.join("\n")); body.appendChild(a);
    var n = el('<div class="ms-note">Atendimento em Limeira/SP e região. Garantia de 90 dias (elétrica) e 6 meses em determinados serviços de ar-condicionado, conforme o serviço.</div>');
    body.appendChild(n);
    opcoes([{ rotulo: "Pedir outro serviço" }], inicio);
    body.scrollTop = body.scrollHeight;
  }

  var aberto = false;
  root.querySelector("#msToggle").onclick = function () {
    aberto = !aberto; panel.classList.toggle("open", aberto);
    if (aberto && !body.children.length) inicio();
  };
})();
