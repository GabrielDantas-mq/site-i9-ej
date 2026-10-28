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

// ===== Fundo Animado Canvas (Padrão I9 com Chevrons) =====
(function () {
  const canvas = document.getElementById('padrao');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COR = 'rgba(126, 30, 42, 0.16)'; // Cor Vinho suave da I9

  let w = 0, h = 0, tam = 76;
  let tempo = 0, ultimo = 0, raf = 0;
  let visivel = true, mouseX = 0, alvoX = 0;

  function ajustar() {
    const dpr = window.devicePixelRatio || 1;
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    tam = w < 600 ? 52 : 76;
    desenhar();
  }

  function simbolo(x, y, invertido) {
    const topo = invertido ? y + tam : y;
    const base = invertido ? y : y + tam;
    const meio = topo + (base - topo) * 0.45;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + tam / 2, topo);
    ctx.lineTo(x + tam, base);
    ctx.moveTo(x + tam * 0.3, base);
    ctx.lineTo(x + tam / 2, meio);
    ctx.lineTo(x + tam * 0.7, base);
    ctx.stroke();
  }

  function desenhar() {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = COR;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const alturaLinha = tam * 1.35;
    const celula = tam * 1.4;
    const linhas = Math.ceil(h / alturaLinha) + 1;

    for (let r = 0; r < linhas; r++) {
      const y = r * alturaLinha;
      const sentido = r % 2 === 0 ? 1 : -1;
      const desloc = (((tempo * 0.02 + mouseX) * sentido) % celula + celula) % celula;

      ctx.lineWidth = 7;
      for (let x = -celula + desloc; x < w + celula; x += celula) {
        simbolo(x, y, r % 2 === 1);
      }

      const yLinha = y + tam + (alturaLinha - tam) / 2;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, yLinha);
      ctx.lineTo(w, yLinha);
      ctx.stroke();
    }
  }

  function quadro(agora) {
    tempo += agora - ultimo;
    ultimo = agora;
    mouseX += (alvoX - mouseX) * 0.05;
    desenhar();
    raf = requestAnimationFrame(quadro);
  }

  function iniciar() {
    if (raf || reduzirMovimento || !visivel || document.hidden) return;
    ultimo = performance.now();
    raf = requestAnimationFrame(quadro);
  }

  function parar() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  hero.addEventListener('pointermove', (e) => {
    alvoX = (e.clientX / w - 0.5) * 120;
  });

  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    visivel ? iniciar() : parar();
  }).observe(hero);

  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : iniciar()));
  window.addEventListener('resize', ajustar);

  ajustar();
  iniciar();
})();