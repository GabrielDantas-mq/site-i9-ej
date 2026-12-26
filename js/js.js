// ===== Menu Mobile e Rodapé =====
const botaoMenu = document.querySelector('.topo__botao');
const menu = document.getElementById('menu');

function fecharMenu() {
  menu.classList.remove('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener('click', () => {
    const aberto = menu.classList.toggle('menu--aberto');
    botaoMenu.setAttribute('aria-expanded', aberto);
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
}

// Atualização automática do ano no rodapé
const elementoAno = document.getElementById('ano');
if (elementoAno) {
  elementoAno.textContent = new Date().getFullYear();
}

// ===== Controle do Slider de Avaliações (Página Início) =====
const trilho = document.getElementById('trilho-avaliacoes');
const setaEsq = document.querySelector('.seta--esquerda');
const setaDir = document.querySelector('.seta--direita');

if (trilho && setaEsq && setaDir) {
  setaEsq.addEventListener('click', () => {
    trilho.scrollBy({ left: -320, behavior: 'smooth' });
  });

  setaDir.addEventListener('click', () => {
    trilho.scrollBy({ left: 320, behavior: 'smooth' });
  });
}

// ===== Filtro de Serviços (Página Serviços) =====
const botoesFiltro = document.querySelectorAll('.filtro__btn');
const cardsServico = document.querySelectorAll('.card-servico');

if (botoesFiltro.length > 0 && cardsServico.length > 0) {
  botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
      botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
      botao.classList.add('ativo');

      const categoria = botao.getAttribute('data-filtro');

      cardsServico.forEach(card => {
        const categoriaCard = card.getAttribute('data-categoria');

        if (categoria === 'todos' || categoriaCard === categoria) {
          card.classList.remove('escondido');
        } else {
          card.classList.add('escondido');
        }
      });
    });
  });
}