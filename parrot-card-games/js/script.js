const tabuleiro = document.getElementById('tabuleiro-jogo');
const imagensCartas = [
  'bobrossparrot.gif',
  'explodyparrot.gif',
  'fiestaparrot.gif',
  'metalparrot.gif',
  'revertitparrot.gif',
  'tripletsparrot.gif',
  'unicornparrot.gif'
];
const imagemVerso = 'back.png';

let primeiraCarta = null;
let segundaCarta = null;
let travarTabuleiro = false;
let jogadas = 0;
let paresEncontrados = 0;
let totalCartas = 0;

iniciarJogo();

function iniciarJogo() {
  totalCartas = perguntarQtdCartas();
  const baralho = criarBaralho(totalCartas);
  renderizarTabuleiro(baralho);
}

function perguntarQtdCartas() {
  while (true) {
    let numero = prompt('Com quantas cartas deseja jogar? (par de 4 a 14)');
    numero = Number(numero);
    if (numero >= 4 && numero <= 14 && numero % 2 === 0) {
      return numero;
    }
    alert('Número inválido. Digite um par entre 4 e 14.');
  }
}

function criarBaralho(total) {
  const pares = total / 2;
  const selecionadas = imagensCartas.slice(0, pares);
  const baralho = [...selecionadas, ...selecionadas];
  return baralho.sort(() => Math.random() - 0.5);
}

function renderizarTabuleiro(baralho) {
  tabuleiro.innerHTML = '';
  baralho.forEach(imagem => {
    const carta = document.createElement('div');
    carta.classList.add('carta');

    const cartaInterna = document.createElement('div');
    cartaInterna.classList.add('carta-interna');

    const frente = document.createElement('div');
    frente.classList.add('frente-carta', 'face');
    frente.innerHTML = `<img class="img" src="./assets/${imagem}" alt="papagaio">`;

    const verso = document.createElement('div');
    verso.classList.add('verso-carta', 'face');
    verso.innerHTML = `<img class="img" src="./assets/${imagemVerso}" alt="verso">`;

    cartaInterna.appendChild(verso);
    cartaInterna.appendChild(frente);
    carta.appendChild(cartaInterna);

    carta.addEventListener('click', () => virarCarta(carta, imagem));
    tabuleiro.appendChild(carta);
  });
}

function virarCarta(carta, imagem) {
  if (travarTabuleiro || carta.classList.contains('virada')) return;

  carta.classList.add('virada');
  jogadas++;

  if (!primeiraCarta) {
    primeiraCarta = { carta, imagem };
    return;
  }

  segundaCarta = { carta, imagem };
  verificarPar();
}

function verificarPar() {
  if (primeiraCarta.imagem === segundaCarta.imagem) {
    paresEncontrados++;
    limparJogada();
    if (paresEncontrados === totalCartas / 2) {
      setTimeout(() => {
        alert(`Você ganhou em ${jogadas} jogadas!`);
        finalizarJogo();
      }, 300);
    }
  } else {
    travarTabuleiro = true;
    setTimeout(() => {
      primeiraCarta.carta.classList.remove('virada');
      segundaCarta.carta.classList.remove('virada');
      limparJogada();
    }, 1000);
  }
}

function limparJogada() {
  [primeiraCarta, segundaCarta] = [null, null];
  travarTabuleiro = false;
}

//Função para reiniciar o jogo
function finalizarJogo() {
  let resposta = prompt("Você quer reiniciar o jogo? Digite 'sim' para reiniciar.");

  while (resposta !== 'sim') {
    resposta = prompt("Para reiniciar o jogo, digite a palavra 'sim'.");
  }

  reiniciarJogo();
}

function reiniciarJogo() {
  reiniciarVariaveis();
  iniciarJogo();
}


//Reinicia variávies para recomeçar o jogo
function reiniciarVariaveis() {
  primeiraCarta = null;
  segundaCarta = null;
  travarTabuleiro = false;
  jogadas = 0;
  paresEncontrados = 0;
  tabuleiro.innerHTML = '';
}
