// Indica ao CSS que o JS está ativo (ativa a animação de entrada)
document.documentElement.classList.add('js');

// ===== Menu hambúrguer =====
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// Fecha o menu ao clicar num link ou apertar Esc
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setMenu(false); toggle.focus(); }
});

// ===== Animação ao rolar =====
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // anima só uma vez
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((el) => observer.observe(el));
} else {
  // Navegadores antigos: mostra tudo direto
  revealItems.forEach((el) => el.classList.add('is-visible'));
}

// ===== Formulário → WhatsApp =====
const WHATSAPP_NUMBER = '5561999999999'; // Troque pelo número real (DDI + DDD + número)
const form = document.getElementById('contact-form');

// Regras simples de validação
const regras = {
  nome: (v) => v.trim().length >= 2 || 'Informe seu nome.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Informe um e-mail válido.',
  mensagem: (v) => v.trim().length >= 10 || 'Escreva pelo menos 10 caracteres.',
};

function validarCampo(input) {
  const erro = document.getElementById('erro-' + input.name);
  const resultado = regras[input.name](input.value);
  const valido = resultado === true;
  erro.textContent = valido ? '' : resultado;
  input.setAttribute('aria-invalid', String(!valido));
  return valido;
}

// Valida ao sair do campo, para dar feedback sem atrapalhar
form.querySelectorAll('input, textarea').forEach((input) => {
  input.addEventListener('blur', () => validarCampo(input));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const campos = [...form.querySelectorAll('input, textarea')];
  const todosValidos = campos.map(validarCampo).every(Boolean);

  if (!todosValidos) {
    // Foca no primeiro campo com erro
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  // Monta a mensagem e abre o WhatsApp
  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const mensagem = form.mensagem.value.trim();

  const texto = `Olá! Meu nome é ${nome} (${email}).\n\n${mensagem}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;

  window.open(url, '_blank', 'noopener');
  form.reset();
});

// ===== Ano automático no rodapé =====
document.getElementById('ano').textContent = new Date().getFullYear();
