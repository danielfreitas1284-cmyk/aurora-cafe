// 1. Menu mobile
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => menu.classList.toggle("aberto"));
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => menu.classList.remove("aberto"))
);

// 2. FAQ em sanfona
document.querySelectorAll(".faq-item").forEach(item => {
  item.querySelector(".faq-q").addEventListener("click", () => {
    const aberto = item.classList.toggle("open");
    item.querySelector("span").textContent = aberto ? "−" : "+";
  });
});

// 3. Validação do formulário (sem enviar para lugar nenhum)
const form = document.getElementById("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  let valido = true;

  const erro = (id, texto) => { document.getElementById(id).textContent = texto; if (texto) valido = false; };
  erro("erro-nome", nome.length < 2 ? "Digite seu nome." : "");
  erro("erro-email", /^\S+@\S+\.\S+$/.test(email) ? "" : "Digite um e-mail válido.");
  erro("erro-mensagem", mensagem.length < 5 ? "Escreva uma mensagem um pouco maior." : "");

  if (valido) {
    document.getElementById("msg-sucesso").textContent = "Obrigado, " + nome + "! Retornaremos em breve.";
    form.reset();
  } else {
    document.getElementById("msg-sucesso").textContent = "";
  }
});

// 4. Ano automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
