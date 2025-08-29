// Acessibilidade
document.addEventListener('DOMContentLoaded', () => {
  const botao = document.getElementById('botao-acessibilidade');
  const opcoes = document.getElementById('opcoes-acessibilidade');
  const aumentar = document.getElementById('aumentar-fonte');
  const diminuir = document.getElementById('diminuir-fonte');
  const contraste = document.getElementById('alterna-contraste');

  botao.addEventListener('click', () => {
    botao.classList.toggle('rotacao-botao');
    opcoes.classList.toggle('apresenta-lista');
    botao.setAttribute('aria-expanded', botao.classList.contains('rotacao-botao'));
  });

  let t = 1;
  aumentar.addEventListener('click', () => { t = Math.min(1.6, t + 0.1); document.body.style.fontSize = `${t}rem`; });
  diminuir.addEventListener('click', () => { t = Math.max(0.8, t - 0.1); document.body.style.fontSize = `${t}rem`; });
  contraste.addEventListener('click', () => document.body.classList.toggle('alto-contraste'));
});

// Animações
ScrollReveal().reveal('#inicio', { delay: 250, distance: '50px', origin: 'bottom' });
ScrollReveal().reveal('#celeste', { delay: 300, distance: '50px', origin: 'left' });
ScrollReveal().reveal('#galeria', { delay: 300, distance: '50px', origin: 'bottom' });
ScrollReveal().reveal('#contato', { delay: 300, distance: '50px', origin: 'bottom' });
