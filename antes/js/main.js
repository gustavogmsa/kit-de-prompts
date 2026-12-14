/* ===========================================
   Studio Exemplo - JavaScript puro (sem bibliotecas)
   =========================================== */

// Número do WhatsApp (código do país + DDD + número, só dígitos)
const WHATSAPP_NUMERO = "5561999999999";

/* ---------- 1. Menu hambúrguer ---------- */
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function alternarMenu(abrir) {
  menu.classList.toggle("is-open", abrir);
  botaoMenu.setAttribute("aria-expanded", String(abrir));
  botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

botaoMenu.addEventListener("click", () => {
  alternarMenu(!menu.classList.contains("is-open"));
});

// Fecha o menu ao clicar em um link (celular)
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => alternarMenu(false));
});

// Fecha o menu com a tecla Esc
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") alternarMenu(false);
});

/* ---------- 2. Animação ao rolar ---------- */
const elementosAnimados = document.querySelectorAll(".reveal");

// Se o navegador não suporta IntersectionObserver, mostra tudo de uma vez
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          obs.unobserve(entrada.target); // anima só uma vez
        }
      });
    },
    { threshold: 0.15 }
  );
  elementosAnimados.forEach((el) => observador.observe(el));
} else {
  elementosAnimados.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- 3. Formulário -> WhatsApp ---------- */
const formulario = document.getElementById("contact-form");
const mensagemErro = formulario.querySelector(".form-error");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede o envio tradicional

  const nome = formulario.nome.value.trim();
  const telefone = formulario.telefone.value.trim();
  const servico = formulario.servico.value;
  const mensagem = formulario.mensagem.value.trim();

  // Validação simples
  if (!nome || !telefone) {
    mensagemErro.textContent = "Preencha nome e telefone para continuar.";
    mensagemErro.hidden = false;
    (nome ? formulario.telefone : formulario.nome).focus();
    return;
  }
  mensagemErro.hidden = true;

  // Monta o texto que vai para o WhatsApp
  let texto = `Olá! Meu nome é ${nome}.`;
  if (servico) texto += ` Tenho interesse em: ${servico}.`;
  if (mensagem) texto += ` ${mensagem}`;
  texto += ` Meu contato: ${telefone}.`;

  // Abre o WhatsApp com a mensagem pronta
  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener");
});

/* ---------- 4. Ano atual no rodapé ---------- */
document.getElementById("ano").textContent = new Date().getFullYear();
