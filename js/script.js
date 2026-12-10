// 1. Menu mobile: abre/fecha ao tocar no botão e fecha ao clicar em um link
const menuBtn = document.getElementById("menuBtn");
const menuNav = document.getElementById("menuNav");

if (menuBtn && menuNav) {
  menuBtn.addEventListener("click", () => {
    const estaAberto = menuNav.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", String(estaAberto));
  });

  menuNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuNav.classList.remove("aberto");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Filtro de cards por categoria
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cards = document.querySelectorAll("#listaCards .card");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const categoriaSelecionada = botao.dataset.filtro;

    botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
    botao.classList.add("ativo");

    cards.forEach((card) => {
      const categoriaCard = card.dataset.categoria;
      const deveMostrar =
        categoriaSelecionada === "todos" || categoriaCard === categoriaSelecionada;
      card.classList.toggle("oculto", !deveMostrar);
    });
  });
});

// 3. Feedback imediato no envio do formulário
const formContato = document.getElementById("formContato");
const feedbackMsg = document.getElementById("feedbackMsg");

if (formContato && feedbackMsg) {
  formContato.addEventListener("submit", (event) => {
    event.preventDefault();
    const nomeInput = document.getElementById("nome");
    const nome = nomeInput ? nomeInput.value.trim() : "";

    feedbackMsg.textContent = `Obrigado, ${nome || "visitante"}! Sua mensagem foi registrada na demonstração.`;
    formContato.reset();
  });
}
