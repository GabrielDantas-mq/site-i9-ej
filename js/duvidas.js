// Fundo animado da página "Dúvidas":
// fileiras de símbolos (inspirados na marca da I9) deslizando em direções opostas.
(function () {
  const canvas = document.getElementById('padrao');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COR = 'rgba(126, 30, 42, 0.16)'; // vinho da I9, bem suave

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

  // Dois "chevrons" (um dentro do outro). Nas fileiras ímpares o símbolo fica invertido.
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

      // linha horizontal separando as fileiras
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
    mouseX += (alvoX - mouseX) * 0.05; // suaviza o efeito do mouse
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

  // Mexer o mouse sobre o título desloca levemente as fileiras
  hero.addEventListener('pointermove', (e) => {
    alvoX = (e.clientX / w - 0.5) * 120;
  });

  // Economiza bateria: só anima quando a área está visível
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    visivel ? iniciar() : parar();
  }).observe(hero);

  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : iniciar()));
  window.addEventListener('resize', ajustar);

  ajustar();
  iniciar();
})();