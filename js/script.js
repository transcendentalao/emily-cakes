/* =====================================================================
   Emily Cakes | script.js
   Catálogo, carrinho (localStorage), finalização da encomenda,
   modal de confirmação e envio por WhatsApp.
   ===================================================================== */
'use strict';

/* ---------------------------------------------------------------------
   1. CONFIGURAÇÃO (alterar aqui os contactos e dados bancários reais)
   --------------------------------------------------------------------- */
const CONFIGURACAO = {
  nomeLoja: 'Emily Cakes',
  // Número do WhatsApp Business no formato internacional, só dígitos (fictício)
  whatsappNumero: '244900000000',
  whatsappExibicao: '+244 900 000 000',
  email: 'geral@emilycakes.example',
  instagramUsuario: 'emillycakes_ao',
  instagramExibicao: '@emillycakes_ao',
  // Dados bancários fictícios
  titular: 'Emily Cakes',
  banco: 'Banco de Demonstração',
  iban: 'AO06 0000 0000 0000 0000 0000 0',
  chaveCarrinho: 'emily-cakes-carrinho-v1',
  quantidadeMaxima: 99
};

/* ---------------------------------------------------------------------
   2. DADOS: categorias e produtos (preços fictícios em Kwanzas)
   --------------------------------------------------------------------- */
const CATEGORIAS = [
  { id: 'aniversario', nome: 'Bolos de aniversário' },
  { id: 'personalizados', nome: 'Bolos personalizados' },
  { id: 'casamento', nome: 'Bolos de casamento e noivado' },
  { id: 'pote-fatias', nome: 'Bolos de pote e fatias' },
  { id: 'sazonais', nome: 'Bolos especiais e sazonais' }
];

const PRODUTOS = [
  // --- Bolos de aniversário ---
  { id: 1, categoria: 'aniversario', nome: 'Bolo Chantilly e Morangos', preco: 28000, imagem: 'assets/imagens/bolo-01.svg',
    descricao: 'Massa de baunilha fofa, creme leve e morangos frescos, finalizado com chantilly.' },
  { id: 2, categoria: 'aniversario', nome: 'Bolo Red Velvet', preco: 32000, imagem: 'assets/imagens/bolo-02.svg',
    descricao: 'O clássico veludo vermelho com recheio de cream cheese e cobertura aveludada.' },
  { id: 3, categoria: 'aniversario', nome: 'Bolo Chocolate e Ganache', preco: 30000, imagem: 'assets/imagens/bolo-03.svg',
    descricao: 'Massa húmida de chocolate, recheio de brigadeiro gourmet e ganache com detalhes dourados.' },
  { id: 4, categoria: 'aniversario', nome: 'Naked Cake de Frutos Vermelhos', preco: 35000, imagem: 'assets/imagens/bolo-04.svg',
    descricao: 'Camadas rústicas de baunilha com creme leve e frutos vermelhos frescos.' },
  { id: 5, categoria: 'aniversario', nome: 'Bolo Confetti Celebração', preco: 26000, imagem: 'assets/imagens/bolo-05.svg',
    descricao: 'Massa de baunilha com confetis coloridos, buttercream cremoso e velas para a festa.' },

  // --- Bolos personalizados ---
  { id: 6, categoria: 'personalizados', nome: 'Bolo Infantil Temático', preco: 45000, imagem: 'assets/imagens/bolo-06.svg',
    descricao: 'Tema à escolha da criança, com cores, personagens e detalhes feitos à medida.' },
  { id: 7, categoria: 'personalizados', nome: 'Bolo Floral Pintado à Mão', preco: 55000, imagem: 'assets/imagens/bolo-07.svg',
    descricao: 'Pintura delicada e flores comestíveis, desenhado de acordo com a sua paleta de cores.' },
  { id: 8, categoria: 'personalizados', nome: 'Bolo Mensagem Dourada', preco: 38000, imagem: 'assets/imagens/bolo-08.svg',
    descricao: 'Acabamento champagne com o nome ou a frase que escolher, escrita em dourado.' },
  { id: 9, categoria: 'personalizados', nome: 'Bolo Corporativo com Logótipo', preco: 60000, imagem: 'assets/imagens/bolo-09.svg',
    descricao: 'Ideal para lançamentos e eventos: as cores e o logótipo da sua empresa em açúcar.' },
  { id: 10, categoria: 'personalizados', nome: 'Bolo Chá de Bebé', preco: 48000, imagem: 'assets/imagens/bolo-10.svg',
    descricao: 'Tons suaves, macarons e topper personalizado para receber o bebé com doçura.' },

  // --- Bolos de casamento e noivado ---
  { id: 11, categoria: 'casamento', nome: 'Bolo de Casamento Três Andares', preco: 320000, imagem: 'assets/imagens/bolo-11.svg',
    descricao: 'Três andares com pérolas comestíveis e flores de açúcar, para celebrações de grande dimensão.' },
  { id: 12, categoria: 'casamento', nome: 'Bolo de Casamento Rosa Blush', preco: 210000, imagem: 'assets/imagens/bolo-12.svg',
    descricao: 'Dois andares em rosa blush com pérolas, folha de ouro e topper em coração.' },
  { id: 13, categoria: 'casamento', nome: 'Bolo de Noivado Flores de Açúcar', preco: 140000, imagem: 'assets/imagens/bolo-13.svg',
    descricao: 'Elegante e romântico, decorado com flores de açúcar feitas uma a uma.' },
  { id: 14, categoria: 'casamento', nome: 'Semi-Naked de Casamento', preco: 260000, imagem: 'assets/imagens/bolo-14.svg',
    descricao: 'Três andares com acabamento rústico e sofisticado, frutos frescos e flores.' },
  { id: 15, categoria: 'casamento', nome: 'Bolo de Noivado Coração Dourado', preco: 150000, imagem: 'assets/imagens/bolo-15.svg',
    descricao: 'Dois andares com coração dourado no topo, rosas vermelhas e detalhes em pérola.' },

  // --- Bolos de pote e fatias ---
  { id: 16, categoria: 'pote-fatias', nome: 'Bolo de Pote Morango', preco: 3500, unidade: 'unidade', imagem: 'assets/imagens/bolo-16.svg',
    descricao: 'Camadas de baunilha, creme e morangos num pote individual, pronto a saborear.' },
  { id: 17, categoria: 'pote-fatias', nome: 'Bolo de Pote Chocolate', preco: 3500, unidade: 'unidade', imagem: 'assets/imagens/bolo-17.svg',
    descricao: 'Massa de chocolate, creme suave e raspas de chocolate em camadas generosas.' },
  { id: 18, categoria: 'pote-fatias', nome: 'Bolo de Pote Red Velvet', preco: 3800, unidade: 'unidade', imagem: 'assets/imagens/bolo-18.svg',
    descricao: 'Red velvet com creme de queijo e frutos vermelhos, num pote para levar.' },
  { id: 19, categoria: 'pote-fatias', nome: 'Fatia de Bolo de Cenoura', preco: 3000, unidade: 'fatia', imagem: 'assets/imagens/bolo-19.svg',
    descricao: 'Fatia generosa de bolo de cenoura fofinho com cobertura de chocolate.' },
  { id: 20, categoria: 'pote-fatias', nome: 'Fatia de Frutos Vermelhos', preco: 3500, unidade: 'fatia', imagem: 'assets/imagens/bolo-20.svg',
    descricao: 'Fatia de bolo de baunilha com creme e frutos vermelhos frescos.' },

  // --- Bolos especiais e sazonais ---
  { id: 21, categoria: 'sazonais', nome: 'Bolo de Natal', preco: 38000, imagem: 'assets/imagens/bolo-21.svg',
    descricao: 'Sabores festivos, cobertura de baunilha e pinheiro decorativo com detalhes dourados.' },
  { id: 22, categoria: 'sazonais', nome: 'Bolo de Fim de Ano Dourado', preco: 42000, imagem: 'assets/imagens/bolo-22.svg',
    descricao: 'Chocolate e champagne com estrelas douradas para receber o ano novo em grande.' },
  { id: 23, categoria: 'sazonais', nome: 'Bolo São Valentim', preco: 36000, imagem: 'assets/imagens/bolo-23.svg',
    descricao: 'Rosas vermelhas e coração dourado para celebrar o amor com muito carinho.' },
  { id: 24, categoria: 'sazonais', nome: 'Bolo de Páscoa', preco: 30000, imagem: 'assets/imagens/bolo-24.svg',
    descricao: 'Tons pastel, ovinhos coloridos e massa de baunilha com toque de limão.' }
];

/* ---------------------------------------------------------------------
   3. ESTADO
   --------------------------------------------------------------------- */
let carrinho = []; // [{ id, quantidade }]
let categoriaAtiva = 'todos';
const pilhaCamadas = []; // camadas abertas (carrinho, finalização, confirmação)
let temporizadorAviso = null;
let temporizadorBotaoCopiar = null;

/* ---------------------------------------------------------------------
   4. UTILITÁRIOS
   --------------------------------------------------------------------- */
function obterElemento(id) {
  return document.getElementById(id);
}

function formatarKwanzas(valor) {
  const inteiro = Math.round(Number(valor) || 0);
  return String(inteiro).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Kz';
}

function buscarProdutoPorId(id) {
  return PRODUTOS.find(function (produto) { return produto.id === id; }) || null;
}

function buscarCategoriaPorId(id) {
  return CATEGORIAS.find(function (categoria) { return categoria.id === id; }) || null;
}

function dataParaTextoISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return ano + '-' + mes + '-' + dia;
}

function somarDias(data, dias) {
  const nova = new Date(data.getFullYear(), data.getMonth(), data.getDate());
  nova.setDate(nova.getDate() + dias);
  return nova;
}

function dataISOParaTextoPT(textoISO) {
  const partes = textoISO.split('-');
  return partes[2] + '/' + partes[1] + '/' + partes[0];
}

/* ---------------------------------------------------------------------
   5. CONFIGURAÇÃO NO HTML (contactos e dados bancários)
   --------------------------------------------------------------------- */
function aplicarConfiguracao() {
  document.querySelectorAll('[data-config]').forEach(function (elemento) {
    const chave = elemento.getAttribute('data-config');
    if (Object.prototype.hasOwnProperty.call(CONFIGURACAO, chave)) {
      elemento.textContent = CONFIGURACAO[chave];
    }
  });

  document.querySelectorAll('[data-config-link]').forEach(function (elemento) {
    const tipo = elemento.getAttribute('data-config-link');
    if (tipo === 'whatsapp') {
      elemento.href = 'https://wa.me/' + CONFIGURACAO.whatsappNumero;
    } else if (tipo === 'email') {
      elemento.href = 'mailto:' + CONFIGURACAO.email;
    } else if (tipo === 'instagram') {
      elemento.href = 'https://www.instagram.com/' + CONFIGURACAO.instagramUsuario + '/';
    }
  });

  const ano = obterElemento('ano-atual');
  if (ano) ano.textContent = String(new Date().getFullYear());
}

/* ---------------------------------------------------------------------
   6. CATÁLOGO
   --------------------------------------------------------------------- */
function criarCartaoProduto(produto) {
  const sufixo = produto.unidade ? '<span class="cartao-produto-unidade"> / ' + produto.unidade + '</span>' : '';
  const categoria = buscarCategoriaPorId(produto.categoria);
  return (
    '<article class="cartao-produto revelar" data-id-produto="' + produto.id + '">' +
      '<div class="cartao-produto-imagem">' +
        '<img src="' + produto.imagem + '" alt="' + produto.nome + '" width="320" height="320" loading="lazy">' +
        '<span class="cartao-produto-etiqueta">' + (categoria ? categoria.nome : '') + '</span>' +
      '</div>' +
      '<div class="cartao-produto-corpo">' +
        '<h4 class="cartao-produto-nome">' + produto.nome + '</h4>' +
        '<p class="cartao-produto-descricao">' + produto.descricao + '</p>' +
        '<div class="cartao-produto-rodape">' +
          '<p class="cartao-produto-preco">' + formatarKwanzas(produto.preco) + sufixo + '</p>' +
          '<button type="button" class="botao botao-primario botao-pequeno botao-adicionar" data-acao="adicionar" data-id-produto="' + produto.id + '">Adicionar ao carrinho</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

function renderizarFiltros() {
  const contentor = obterElemento('filtros-catalogo');
  const opcoes = [{ id: 'todos', nome: 'Todos' }].concat(CATEGORIAS);
  contentor.innerHTML = opcoes.map(function (opcao) {
    const ativo = opcao.id === categoriaAtiva;
    return '<button type="button" class="filtro-categoria' + (ativo ? ' ativo' : '') + '" data-categoria="' + opcao.id + '" aria-pressed="' + ativo + '">' + opcao.nome + '</button>';
  }).join('');
}

function renderizarCatalogo() {
  const contentor = obterElemento('catalogo-produtos');
  const categoriasVisiveis = CATEGORIAS.filter(function (categoria) {
    return categoriaAtiva === 'todos' || categoria.id === categoriaAtiva;
  });

  contentor.innerHTML = categoriasVisiveis.map(function (categoria) {
    const itens = PRODUTOS.filter(function (produto) { return produto.categoria === categoria.id; });
    return (
      '<section class="categoria-bloco" id="categoria-' + categoria.id + '" aria-labelledby="titulo-categoria-' + categoria.id + '">' +
        '<h3 class="categoria-titulo" id="titulo-categoria-' + categoria.id + '">' + categoria.nome + '</h3>' +
        '<div class="categoria-grelha">' + itens.map(criarCartaoProduto).join('') + '</div>' +
      '</section>'
    );
  }).join('');

  observarElementosRevelar();
}

function definirCategoriaAtiva(idCategoria) {
  categoriaAtiva = idCategoria;
  renderizarFiltros();
  renderizarCatalogo();
}

/* ---------------------------------------------------------------------
   7. CARRINHO: dados e localStorage
   --------------------------------------------------------------------- */
function carregarCarrinho() {
  try {
    const guardado = window.localStorage.getItem(CONFIGURACAO.chaveCarrinho);
    if (!guardado) return [];
    const lista = JSON.parse(guardado);
    if (!Array.isArray(lista)) return [];
    const vistos = {};
    return lista.filter(function (item) {
      const valido = item && Number.isInteger(item.id) && buscarProdutoPorId(item.id) &&
        Number.isInteger(item.quantidade) && item.quantidade > 0 && !vistos[item.id];
      if (valido) vistos[item.id] = true;
      return valido;
    }).map(function (item) {
      return { id: item.id, quantidade: Math.min(item.quantidade, CONFIGURACAO.quantidadeMaxima) };
    });
  } catch (erro) {
    return [];
  }
}

function guardarCarrinho() {
  try {
    window.localStorage.setItem(CONFIGURACAO.chaveCarrinho, JSON.stringify(carrinho));
  } catch (erro) {
    /* armazenamento indisponível: o carrinho continua a funcionar nesta sessão */
  }
}

function buscarItemNoCarrinho(id) {
  return carrinho.find(function (item) { return item.id === id; }) || null;
}

function adicionarAoCarrinho(id) {
  const produto = buscarProdutoPorId(id);
  if (!produto) return;
  const existente = buscarItemNoCarrinho(id);
  if (existente) {
    if (existente.quantidade >= CONFIGURACAO.quantidadeMaxima) {
      mostrarAviso('Quantidade máxima atingida para este produto.');
      return;
    }
    existente.quantidade += 1;
  } else {
    carrinho.push({ id: id, quantidade: 1 });
  }
  atualizarCarrinho();
  mostrarAviso(produto.nome + ' adicionado ao carrinho.', true);
}

function alterarQuantidade(id, variacao) {
  const item = buscarItemNoCarrinho(id);
  if (!item) return;
  const novaQuantidade = item.quantidade + variacao;
  if (novaQuantidade < 1) {
    removerDoCarrinho(id);
    return;
  }
  if (novaQuantidade > CONFIGURACAO.quantidadeMaxima) {
    mostrarAviso('Quantidade máxima atingida para este produto.');
    return;
  }
  item.quantidade = novaQuantidade;
  atualizarCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter(function (item) { return item.id !== id; });
  atualizarCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  atualizarCarrinho();
}

function contarItensCarrinho() {
  return carrinho.reduce(function (soma, item) { return soma + item.quantidade; }, 0);
}

function calcularSubtotal() {
  return carrinho.reduce(function (soma, item) {
    const produto = buscarProdutoPorId(item.id);
    return soma + (produto ? produto.preco * item.quantidade : 0);
  }, 0);
}

function calcularTotal() {
  // Sem taxas adicionais: o total corresponde ao subtotal.
  return calcularSubtotal();
}

/* ---------------------------------------------------------------------
   8. CARRINHO: interface
   --------------------------------------------------------------------- */
function criarLinhaCarrinho(item) {
  const produto = buscarProdutoPorId(item.id);
  if (!produto) return '';
  return (
    '<li class="carrinho-item" data-id-produto="' + produto.id + '">' +
      '<img class="carrinho-item-imagem" src="' + produto.imagem + '" alt="" width="72" height="72">' +
      '<div class="carrinho-item-info">' +
        '<p class="carrinho-item-nome">' + produto.nome + '</p>' +
        '<p class="carrinho-item-preco">' + formatarKwanzas(produto.preco) + '</p>' +
        '<div class="controlo-quantidade" role="group" aria-label="Quantidade de ' + produto.nome + '">' +
          '<button type="button" class="botao-quantidade" data-acao="diminuir" data-id-produto="' + produto.id + '" aria-label="Diminuir quantidade">&minus;</button>' +
          '<span class="quantidade-valor" aria-live="polite">' + item.quantidade + '</span>' +
          '<button type="button" class="botao-quantidade" data-acao="aumentar" data-id-produto="' + produto.id + '" aria-label="Aumentar quantidade">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="carrinho-item-lado">' +
        '<p class="carrinho-item-subtotal">' + formatarKwanzas(produto.preco * item.quantidade) + '</p>' +
        '<button type="button" class="botao-remover" data-acao="remover" data-id-produto="' + produto.id + '" aria-label="Remover ' + produto.nome + ' do carrinho">Remover</button>' +
      '</div>' +
    '</li>'
  );
}

function renderizarCarrinho() {
  const lista = obterElemento('carrinho-itens');
  const vazio = obterElemento('carrinho-vazio');
  const rodape = obterElemento('carrinho-rodape');
  const temItens = carrinho.length > 0;

  lista.innerHTML = carrinho.map(criarLinhaCarrinho).join('');
  vazio.hidden = temItens;
  lista.hidden = !temItens;
  rodape.hidden = !temItens;

  obterElemento('carrinho-subtotal').textContent = formatarKwanzas(calcularSubtotal());
  obterElemento('carrinho-total').textContent = formatarKwanzas(calcularTotal());
}

function renderizarContador() {
  const contador = obterElemento('contador-carrinho');
  const quantidade = contarItensCarrinho();
  contador.textContent = String(quantidade);
  contador.classList.toggle('contador-visivel', quantidade > 0);
  obterElemento('botao-abrir-carrinho').setAttribute('aria-label',
    'Abrir carrinho de compras, ' + quantidade + (quantidade === 1 ? ' item' : ' itens'));
  contador.classList.remove('contador-salto');
  void contador.offsetWidth; // reinicia a animação
  if (quantidade > 0) contador.classList.add('contador-salto');
}

function renderizarResumoEncomenda() {
  const lista = obterElemento('resumo-itens');
  lista.innerHTML = carrinho.map(function (item) {
    const produto = buscarProdutoPorId(item.id);
    if (!produto) return '';
    return (
      '<li class="resumo-item">' +
        '<span class="resumo-item-nome"><strong>' + item.quantidade + '&times;</strong> ' + produto.nome + '</span>' +
        '<span class="resumo-item-valor">' + formatarKwanzas(produto.preco * item.quantidade) + '</span>' +
      '</li>'
    );
  }).join('');
  obterElemento('resumo-subtotal').textContent = formatarKwanzas(calcularSubtotal());
  obterElemento('resumo-total').textContent = formatarKwanzas(calcularTotal());
}

function atualizarCarrinho() {
  guardarCarrinho();
  renderizarCarrinho();
  renderizarContador();
  renderizarResumoEncomenda();
  // Se o carrinho ficar vazio com a finalização aberta, regressa ao carrinho.
  if (carrinho.length === 0 && camadaEstaAberta('painel-finalizacao') && !camadaEstaAberta('modal-confirmacao')) {
    fecharCamada('painel-finalizacao', false);
    abrirCamada('carrinho-compras');
  }
}

/* ---------------------------------------------------------------------
   9. CAMADAS (carrinho, finalização, confirmação): abrir, fechar, foco
   --------------------------------------------------------------------- */
const SELETOR_FOCAVEL = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function camadaEstaAberta(id) {
  return pilhaCamadas.some(function (camada) { return camada.id === id; });
}

function atualizarBloqueioScroll() {
  document.body.classList.toggle('scroll-bloqueado', pilhaCamadas.length > 0);
}

function abrirCamada(id) {
  if (camadaEstaAberta(id)) return;
  const elemento = obterElemento(id);
  const gatilho = document.activeElement;
  pilhaCamadas.push({ id: id, gatilho: gatilho });

  if (id === 'carrinho-compras') {
    const fundo = obterElemento('fundo-escurecido');
    fundo.hidden = false;
    elemento.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () {
      fundo.classList.add('visivel');
      elemento.classList.add('aberto');
    });
  } else {
    elemento.hidden = false;
    elemento.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(function () { elemento.classList.add('aberto'); });
  }

  atualizarBloqueioScroll();
  setTimeout(function () {
    const alvo = id === 'carrinho-compras' ? elemento : elemento.querySelector('[tabindex="-1"]') || elemento;
    const primeiro = elemento.querySelector(SELETOR_FOCAVEL);
    (primeiro || alvo).focus({ preventScroll: true });
  }, 60);
}

function fecharCamada(id, devolverFoco) {
  const indice = pilhaCamadas.findIndex(function (camada) { return camada.id === id; });
  if (indice === -1) return;
  const camada = pilhaCamadas.splice(indice, 1)[0];
  const elemento = obterElemento(id);

  if (id === 'carrinho-compras') {
    const fundo = obterElemento('fundo-escurecido');
    fundo.classList.remove('visivel');
    elemento.classList.remove('aberto');
    elemento.setAttribute('aria-hidden', 'true');
    setTimeout(function () { if (!camadaEstaAberta('carrinho-compras')) fundo.hidden = true; }, 320);
  } else {
    elemento.classList.remove('aberto');
    elemento.setAttribute('aria-hidden', 'true');
    setTimeout(function () { if (!camadaEstaAberta(id)) elemento.hidden = true; }, 280);
  }

  atualizarBloqueioScroll();
  if (devolverFoco !== false && camada.gatilho && typeof camada.gatilho.focus === 'function' && document.contains(camada.gatilho)) {
    camada.gatilho.focus({ preventScroll: true });
  }
}

function fecharCamadaDoTopo() {
  if (pilhaCamadas.length === 0) return;
  fecharCamada(pilhaCamadas[pilhaCamadas.length - 1].id, true);
}

function fecharTodasAsCamadas() {
  while (pilhaCamadas.length) {
    fecharCamada(pilhaCamadas[pilhaCamadas.length - 1].id, false);
  }
}

function prenderFoco(evento) {
  if (evento.key !== 'Tab' || pilhaCamadas.length === 0) return;
  const topo = obterElemento(pilhaCamadas[pilhaCamadas.length - 1].id);
  const focaveis = Array.prototype.filter.call(topo.querySelectorAll(SELETOR_FOCAVEL), function (el) {
    return el.offsetParent !== null || el === document.activeElement;
  });
  if (focaveis.length === 0) {
    evento.preventDefault();
    return;
  }
  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (evento.shiftKey && (document.activeElement === primeiro || !topo.contains(document.activeElement))) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && (document.activeElement === ultimo || !topo.contains(document.activeElement))) {
    evento.preventDefault();
    primeiro.focus();
  }
}

function abrirCarrinho() {
  abrirCamada('carrinho-compras');
}

function irParaFinalizacao() {
  if (carrinho.length === 0) {
    fecharCamada('carrinho-compras', false);
    mostrarAviso('Adicione pelo menos um bolo ao carrinho para encomendar.');
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  fecharCamada('carrinho-compras', false);
  renderizarResumoEncomenda();
  abrirCamada('painel-finalizacao');
}

/* ---------------------------------------------------------------------
   10. AVISOS (toast)
   --------------------------------------------------------------------- */
function mostrarAviso(texto, comAcaoCarrinho) {
  const aviso = obterElemento('aviso-toast');
  const acao = obterElemento('aviso-acao');
  obterElemento('aviso-texto').textContent = texto;
  acao.hidden = !comAcaoCarrinho;
  aviso.hidden = false;
  requestAnimationFrame(function () { aviso.classList.add('visivel'); });
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(esconderAviso, comAcaoCarrinho ? 3800 : 4500);
}

function esconderAviso() {
  const aviso = obterElemento('aviso-toast');
  aviso.classList.remove('visivel');
  setTimeout(function () { if (!aviso.classList.contains('visivel')) aviso.hidden = true; }, 300);
}

/* ---------------------------------------------------------------------
   11. FORMULÁRIO: validação
   --------------------------------------------------------------------- */
function definirErroCampo(idCampo, idErro, mensagem) {
  const campo = obterElemento(idCampo);
  const erro = obterElemento(idErro);
  erro.textContent = mensagem;
  campo.classList.toggle('campo-invalido', Boolean(mensagem));
  if (mensagem) {
    campo.setAttribute('aria-invalid', 'true');
  } else {
    campo.removeAttribute('aria-invalid');
  }
}

function validarNome() {
  const valor = obterElemento('campo-nome').value.trim();
  let mensagem = '';
  if (!valor) {
    mensagem = 'Indique o seu nome.';
  } else if (valor.length < 3 || !/\p{L}{2,}/u.test(valor)) {
    mensagem = 'Escreva o seu nome completo (mínimo 3 caracteres).';
  }
  definirErroCampo('campo-nome', 'erro-nome', mensagem);
  return !mensagem;
}

function normalizarTelefone(texto) {
  return texto.replace(/[\s().-]/g, '');
}

function validarTelefone() {
  const valor = normalizarTelefone(obterElemento('campo-telefone').value);
  let mensagem = '';
  if (!valor) {
    mensagem = 'Indique o seu número de telefone.';
  } else if (!/^(?:\+?244|00244)?9\d{8}$/.test(valor)) {
    mensagem = 'Número inválido. Use 9 dígitos, por exemplo 923 456 789.';
  }
  definirErroCampo('campo-telefone', 'erro-telefone', mensagem);
  return !mensagem;
}

function limitesDaData() {
  const hoje = new Date();
  return {
    minimo: dataParaTextoISO(somarDias(hoje, 1)),
    maximo: dataParaTextoISO(somarDias(hoje, 365))
  };
}

function validarData() {
  const valor = obterElemento('campo-data').value;
  const limites = limitesDaData();
  let mensagem = '';
  if (!valor) {
    mensagem = 'Escolha a data pretendida.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    mensagem = 'Data inválida.';
  } else if (valor < limites.minimo) {
    mensagem = 'Escolha uma data a partir de amanhã (' + dataISOParaTextoPT(limites.minimo) + ').';
  } else if (valor > limites.maximo) {
    mensagem = 'Escolha uma data dentro do próximo ano.';
  }
  definirErroCampo('campo-data', 'erro-data', mensagem);
  return !mensagem;
}

function validarFormulario() {
  const nomeValido = validarNome();
  const telefoneValido = validarTelefone();
  const dataValida = validarData();
  if (!nomeValido) { obterElemento('campo-nome').focus(); return false; }
  if (!telefoneValido) { obterElemento('campo-telefone').focus(); return false; }
  if (!dataValida) { obterElemento('campo-data').focus(); return false; }
  return true;
}

function configurarCampoData() {
  const limites = limitesDaData();
  const campo = obterElemento('campo-data');
  campo.min = limites.minimo;
  campo.max = limites.maximo;
}

function reiniciarFormulario() {
  obterElemento('formulario-encomenda').reset();
  ['nome', 'telefone', 'data'].forEach(function (nome) {
    definirErroCampo('campo-' + nome, 'erro-' + nome, '');
  });
}

/* ---------------------------------------------------------------------
   12. MENSAGEM DE WHATSAPP
   --------------------------------------------------------------------- */
function obterDadosFormulario() {
  return {
    nome: obterElemento('campo-nome').value.trim(),
    telefone: obterElemento('campo-telefone').value.trim(),
    data: obterElemento('campo-data').value,
    observacoes: obterElemento('campo-observacoes').value.trim()
  };
}

function montarMensagemWhatsApp(dados) {
  const linhas = [];
  linhas.push('Olá, ' + CONFIGURACAO.nomeLoja + '! Gostaria de fazer uma encomenda.');
  linhas.push('');
  linhas.push('*Cliente:* ' + dados.nome);
  linhas.push('*Telefone:* ' + dados.telefone);
  linhas.push('*Data pretendida:* ' + dataISOParaTextoPT(dados.data));
  linhas.push('');
  linhas.push('*Produtos:*');
  carrinho.forEach(function (item) {
    const produto = buscarProdutoPorId(item.id);
    if (!produto) return;
    linhas.push('• ' + item.quantidade + '× ' + produto.nome + ' (' + formatarKwanzas(produto.preco) + ' cada) = ' + formatarKwanzas(produto.preco * item.quantidade));
  });
  linhas.push('');
  linhas.push('*Total:* ' + formatarKwanzas(calcularTotal()));
  if (dados.observacoes) {
    linhas.push('');
    linhas.push('*Observações:* ' + dados.observacoes);
  }
  linhas.push('');
  linhas.push('Vou enviar o comprovativo de pagamento a seguir. Aguardo a confirmação da encomenda.');
  return linhas.join('\n').replace(/ /g, ' ');
}

function montarLinkWhatsApp(dados) {
  return 'https://wa.me/' + CONFIGURACAO.whatsappNumero + '?text=' + encodeURIComponent(montarMensagemWhatsApp(dados));
}

/* ---------------------------------------------------------------------
   13. ENVIO DA ENCOMENDA, CONFIRMAÇÃO E COPIAR IBAN
   --------------------------------------------------------------------- */
function aoEnviarEncomenda(evento) {
  evento.preventDefault();
  if (carrinho.length === 0) {
    mostrarAviso('O carrinho está vazio. Adicione produtos antes de enviar.');
    return;
  }
  if (!validarFormulario()) return;

  const dados = obterDadosFormulario();
  obterElemento('botao-enviar-whatsapp').href = montarLinkWhatsApp(dados);
  abrirCamada('modal-confirmacao');
}

function aoClicarEnviarWhatsApp() {
  // O link abre o WhatsApp com a mensagem pronta. A encomenda só é
  // confirmada pela Emily Cakes depois de validar o comprovativo.
  setTimeout(function () {
    fecharTodasAsCamadas();
    limparCarrinho();
    reiniciarFormulario();
    mostrarAviso('Mensagem preparada no WhatsApp. A encomenda só fica confirmada após a validação do pagamento.');
  }, 400);
}

function copiarTextoParaAreaDeTransferencia(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texto);
  }
  return new Promise(function (resolver, rejeitar) {
    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, texto.length);
    let copiou = false;
    try { copiou = document.execCommand('copy'); } catch (erro) { copiou = false; }
    document.body.removeChild(area);
    if (copiou) resolver(); else rejeitar(new Error('Cópia não suportada'));
  });
}

function copiarIban() {
  const botao = obterElemento('botao-copiar-iban');
  copiarTextoParaAreaDeTransferencia(CONFIGURACAO.iban).then(function () {
    botao.textContent = 'IBAN copiado ✓';
    botao.classList.add('copiado');
    mostrarAviso('IBAN copiado para a área de transferência.');
  }).catch(function () {
    mostrarAviso('Não foi possível copiar automaticamente. Selecione o IBAN e copie manualmente.');
  }).then(function () {
    clearTimeout(temporizadorBotaoCopiar);
    temporizadorBotaoCopiar = setTimeout(function () {
      botao.textContent = 'Copiar IBAN';
      botao.classList.remove('copiado');
    }, 2200);
  });
}

/* ---------------------------------------------------------------------
   14. CABEÇALHO, MENU MÓVEL E ANIMAÇÕES
   --------------------------------------------------------------------- */
function alternarMenuMovel(forcarFecho) {
  const botao = obterElemento('botao-menu');
  const navegacao = obterElemento('navegacao-principal');
  const abrir = forcarFecho === true ? false : !navegacao.classList.contains('aberta');
  navegacao.classList.toggle('aberta', abrir);
  botao.classList.toggle('ativo', abrir);
  botao.setAttribute('aria-expanded', String(abrir));
  botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}

function atualizarCabecalhoAoRolar() {
  obterElemento('cabecalho').classList.toggle('cabecalho-rolado', window.scrollY > 12);

  const ligacoes = document.querySelectorAll('.navegacao-link');
  let atual = 'inicio';
  ['inicio', 'catalogo', 'contactos'].forEach(function (idSecao) {
    const secao = obterElemento(idSecao);
    if (secao && secao.getBoundingClientRect().top <= 140) atual = idSecao;
  });
  // No fim da página, a secção de contactos fica sempre como ativa.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) atual = 'contactos';
  ligacoes.forEach(function (ligacao) {
    const ativa = ligacao.getAttribute('href') === '#' + atual;
    ligacao.classList.toggle('ativo', ativa);
    if (ativa) ligacao.setAttribute('aria-current', 'true'); else ligacao.removeAttribute('aria-current');
  });
}

let observadorRevelar = null;
function observarElementosRevelar() {
  const elementos = document.querySelectorAll('.revelar:not(.visivel)');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }
  if (!observadorRevelar) {
    observadorRevelar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observadorRevelar.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  }
  elementos.forEach(function (el) { observadorRevelar.observe(el); });
}

/* ---------------------------------------------------------------------
   15. EVENTOS
   --------------------------------------------------------------------- */
function configurarEventos() {
  // Catálogo: filtros e botões "Adicionar ao carrinho" (delegação de eventos)
  obterElemento('filtros-catalogo').addEventListener('click', function (evento) {
    const botao = evento.target.closest('[data-categoria]');
    if (botao) definirCategoriaAtiva(botao.getAttribute('data-categoria'));
  });

  obterElemento('catalogo-produtos').addEventListener('click', function (evento) {
    const botao = evento.target.closest('[data-acao="adicionar"]');
    if (!botao) return;
    adicionarAoCarrinho(Number(botao.getAttribute('data-id-produto')));
    botao.classList.add('adicionado');
    botao.textContent = 'Adicionado ✓';
    setTimeout(function () {
      botao.classList.remove('adicionado');
      botao.textContent = 'Adicionar ao carrinho';
    }, 1300);
  });

  // Carrinho: aumentar, diminuir, remover (delegação de eventos)
  obterElemento('carrinho-itens').addEventListener('click', function (evento) {
    const botao = evento.target.closest('[data-acao]');
    if (!botao) return;
    const id = Number(botao.getAttribute('data-id-produto'));
    const acao = botao.getAttribute('data-acao');
    if (acao === 'aumentar') alterarQuantidade(id, 1);
    if (acao === 'diminuir') alterarQuantidade(id, -1);
    if (acao === 'remover') removerDoCarrinho(id);
  });

  obterElemento('botao-abrir-carrinho').addEventListener('click', abrirCarrinho);
  obterElemento('botao-fechar-carrinho').addEventListener('click', function () { fecharCamada('carrinho-compras', true); });
  obterElemento('fundo-escurecido').addEventListener('click', function () { fecharCamada('carrinho-compras', true); });
  obterElemento('botao-ver-catalogo').addEventListener('click', function () {
    fecharCamada('carrinho-compras', false);
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });
  obterElemento('botao-limpar-carrinho').addEventListener('click', function () {
    limparCarrinho();
    mostrarAviso('Carrinho esvaziado.');
  });
  obterElemento('botao-finalizar').addEventListener('click', irParaFinalizacao);
  obterElemento('botao-encomendar').addEventListener('click', function () {
    alternarMenuMovel(true);
    irParaFinalizacao();
  });
  obterElemento('aviso-acao').addEventListener('click', function () {
    esconderAviso();
    abrirCarrinho();
  });

  // Finalização
  obterElemento('botao-fechar-finalizacao').addEventListener('click', function () { fecharCamada('painel-finalizacao', true); });
  obterElemento('botao-voltar-carrinho').addEventListener('click', function () {
    fecharCamada('painel-finalizacao', false);
    abrirCarrinho();
  });
  obterElemento('painel-finalizacao').addEventListener('click', function (evento) {
    if (evento.target === obterElemento('painel-finalizacao') && !camadaEstaAberta('modal-confirmacao')) {
      fecharCamada('painel-finalizacao', true);
    }
  });
  obterElemento('formulario-encomenda').addEventListener('submit', aoEnviarEncomenda);
  obterElemento('botao-copiar-iban').addEventListener('click', copiarIban);

  // Validação ao sair de cada campo e ao corrigir
  obterElemento('campo-nome').addEventListener('blur', validarNome);
  obterElemento('campo-telefone').addEventListener('blur', validarTelefone);
  obterElemento('campo-data').addEventListener('change', validarData);
  obterElemento('campo-nome').addEventListener('input', function () { if (obterElemento('erro-nome').textContent) validarNome(); });
  obterElemento('campo-telefone').addEventListener('input', function () { if (obterElemento('erro-telefone').textContent) validarTelefone(); });

  // Confirmação
  obterElemento('botao-voltar-modal').addEventListener('click', function () { fecharCamada('modal-confirmacao', true); });
  obterElemento('botao-enviar-whatsapp').addEventListener('click', aoClicarEnviarWhatsApp);
  obterElemento('modal-confirmacao').addEventListener('click', function (evento) {
    if (evento.target === obterElemento('modal-confirmacao')) fecharCamada('modal-confirmacao', true);
  });

  // Teclado global
  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      if (pilhaCamadas.length) {
        fecharCamadaDoTopo();
      } else {
        alternarMenuMovel(true);
      }
    }
    prenderFoco(evento);
  });

  // Menu móvel e rolagem
  obterElemento('botao-menu').addEventListener('click', function () { alternarMenuMovel(); });
  obterElemento('navegacao-principal').addEventListener('click', function (evento) {
    if (evento.target.closest('a')) alternarMenuMovel(true);
  });
  window.addEventListener('scroll', atualizarCabecalhoAoRolar, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth > 860) alternarMenuMovel(true); });

  // Sincroniza o carrinho entre separadores
  window.addEventListener('storage', function (evento) {
    if (evento.key === CONFIGURACAO.chaveCarrinho) {
      carrinho = carregarCarrinho();
      renderizarCarrinho();
      renderizarContador();
      renderizarResumoEncomenda();
    }
  });
}

/* ---------------------------------------------------------------------
   16. INICIALIZAÇÃO
   --------------------------------------------------------------------- */
function iniciar() {
  document.documentElement.classList.add('js-ativo');
  aplicarConfiguracao();
  carrinho = carregarCarrinho();
  renderizarFiltros();
  renderizarCatalogo();
  renderizarCarrinho();
  renderizarContador();
  renderizarResumoEncomenda();
  configurarCampoData();
  configurarEventos();
  atualizarCabecalhoAoRolar();
  observarElementosRevelar();
}

iniciar();
