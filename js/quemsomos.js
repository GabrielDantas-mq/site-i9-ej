// Quem somos: os cards da diretoria entram suavemente conforme a pessoa rola a página.
(function () {
  const cards = document.querySelectorAll('.dir-card');
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!cards.length || reduzir || !('IntersectionObserver' in window)) return; // sem animação: tudo fica visível

  document.documentElement.classList.add('anima-diretoria');

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('dir-card--visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach((card) => observador.observe(card));
})();
