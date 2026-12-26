// Portfólio: apresentação em slides na vertical.
// - anima o conteúdo de cada slide quando ele chega ao centro da tela
// - atualiza a barra de progresso, o contador e a navegação por capítulos
// - permite navegar pelo teclado (setas, Page Up/Down, Espaço, Home e End)
(function () {
  const slides = Array.from(document.querySelectorAll('.pf-slide'));
  if (!slides.length) return;

  const raiz = document.documentElement;
  const deck = document.querySelector('.pf-deck');
  const barra = document.querySelector('.pf-progresso span');
  const rotuloAtual = document.getElementById('pf-atual');
  const pontos = Array.from(document.querySelectorAll('.pf-capitulos a'));
  const inicioCapitulos = pontos.map((a) => Number(a.dataset.slide) - 1);
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ultimo = slides.length - 1;
  let indice = 0;

  // Sem JS (ou com "reduzir movimento") tudo aparece normalmente, sem animação
  if (!reduzir && 'IntersectionObserver' in window) raiz.classList.add('pf-anima');

  function atualizarIndicadores() {
    if (rotuloAtual) rotuloAtual.textContent = String(indice + 1).padStart(2, '0');
    let capitulo = 0;
    inicioCapitulos.forEach((inicio, i) => { if (inicio <= indice) capitulo = i; });
    pontos.forEach((a, i) => (i === capitulo ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }

  // O slide "ativo" é o que cruza uma faixa fina no meio da tela (funciona mesmo com slides mais altos que a tela)
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        entrada.target.classList.toggle('pf-slide--ativo', entrada.isIntersecting);
        if (entrada.isIntersecting) {
          indice = slides.indexOf(entrada.target);
          atualizarIndicadores();
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    slides.forEach((s) => observador.observe(s));

    // Esconde contador e capítulos quando a pessoa chega ao rodapé
    new IntersectionObserver(([e]) => document.body.classList.toggle('pf-fora', !e.isIntersecting))
      .observe(deck);
  } else {
    slides.forEach((s) => s.classList.add('pf-slide--ativo'));
  }

  // Barra de progresso: quanto da apresentação já foi percorrido
  let aguardando = false;
  function atualizarBarra() {
    aguardando = false;
    const topo = deck.getBoundingClientRect().top + window.scrollY;
    const total = deck.offsetHeight - window.innerHeight;
    const progresso = total > 0 ? (window.scrollY - topo + window.innerHeight) / total : 0;
    if (barra) barra.style.transform = 'scaleX(' + Math.min(1, Math.max(0, progresso)) + ')';
  }
  window.addEventListener('scroll', () => {
    if (!aguardando) { aguardando = true; requestAnimationFrame(atualizarBarra); }
  }, { passive: true });
  window.addEventListener('resize', atualizarBarra);

  // Teclado: um slide por vez (nos slides mais altos que a tela, a rolagem normal continua)
  function irPara(i) {
    slides[Math.min(ultimo, Math.max(0, i))].scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target !== document.body && e.target.closest('a, button, input, select, textarea, summary, [contenteditable]')) return;
    if (document.body.classList.contains('pf-fora')) return;
    if (slides[indice].offsetHeight > window.innerHeight * 1.05) return;

    let destino = null;
    if (['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey)) destino = indice + 1;
    else if (['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey)) destino = indice - 1;
    else if (e.key === 'Home') destino = 0;
    else if (e.key === 'End') destino = ultimo;
    if (destino === null) return;
    if (destino > ultimo || destino < 0) return; // no último slide, a rolagem segue para o rodapé

    e.preventDefault();
    irPara(destino);
  });

  atualizarIndicadores();
  atualizarBarra();
})();