// Menu do celular (abre e fecha)
const botaoMenu = document.querySelector('.topo__botao');
const menu = document.getElementById('menu');

function fecharMenu() {
  menu.classList.remove('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  botaoMenu.setAttribute('aria-label', 'Abrir menu');
}

botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('menu--aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});

menu.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Futuro: inicialização do BxSlider e animações entram aqui