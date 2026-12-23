// Dados das trilhas de estudo gratuitas
const trilhas = [
  {
    titulo: "Lógica de Programação do Zero",
    categoria: "logica",
    descricao: "Aprenda variáveis, condicionais, laços de repetição e pensamento computacional de forma prática.",
    link: "https://www.cursoemvideo.com/curso/curso-de-algoritmo/"
  },
  {
    titulo: "HTML5 e CSS3 Essencial",
    categoria: "frontend",
    descricao: "Construa páginas web responsivas, semânticas e acessíveis seguindo boas práticas da W3C.",
    link: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development"
  },
  {
    titulo: "JavaScript para Iniciantes",
    categoria: "frontend",
    descricao: "Dê vida às suas interfaces com manipulação do DOM, eventos, APIs e validações de formulário.",
    link: "https://javascript.info/"
  },
  {
    titulo: "Fundamentos de Back-end e APIs",
    categoria: "backend",
    descricao: "Entenda como servidores, bancos de dados e requisições HTTP funcionam por trás dos panos.",
    link: "https://roadmap.sh/backend"
  },
  {
    titulo: "Git e GitHub na Prática",
    categoria: "backend",
    descricao: "Aprenda a versionar seus códigos, trabalhar em equipe e montar um portfólio profissional.",
    link: "https://docs.github.com/pt/get-started"
  },
  {
    titulo: "Primeira Vaga e Currículo em TI",
    categoria: "carreira",
    descricao: "Dicas práticas para destacar projetos acadêmicos, LinkedIn e se preparar para entrevistas.",
    link: "https://www.linkedin.com/learning/"
  }
];

const listaTrilhas = document.getElementById("lista-trilhas");
const botoesFiltro = document.querySelectorAll(".filter-btn");

function renderizarTrilhas(filtro = "todos") {
  listaTrilhas.innerHTML = "";

  const filtradas = filtro === "todos"
    ? trilhas
    : trilhas.filter((item) => item.categoria === filtro);

  filtradas.forEach((trilha) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="card-tag">${trilha.categoria}</span>
      <h3>${trilha.titulo}</h3>
      <p>${trilha.descricao}</p>
      <a href="${trilha.link}" target="_blank" rel="noopener noreferrer" class="card-link">
        Acessar material gratuito &rarr;
      </a>
    `;
    listaTrilhas.appendChild(card);
  });
}

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarTrilhas(btn.dataset.filter);
  });
});

// Formulário de Feedback com validação e registro em localStorage
const form = document.getElementById("form-feedback");
const inputNome = document.getElementById("nome");
const inputPerfil = document.getElementById("perfil");
const inputMensagem = document.getElementById("mensagem");
const statusMsg = document.getElementById("status-msg");
const listaRegistros = document.getElementById("lista-registros");

const CHAVE_STORAGE = "equidadetech_feedbacks";

function carregarRegistros() {
  const salvos = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
  listaRegistros.innerHTML = "";

  if (salvos.length === 0) {
    listaRegistros.innerHTML = `<li class="empty-msg">Nenhum feedback registrado ainda nesta sessão.</li>`;
    return;
  }

  salvos.slice().reverse().forEach((reg) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${reg.nome}</strong> (${reg.perfil}) — <em>${reg.dataHora}</em><br>${reg.mensagem}`;
    listaRegistros.appendChild(li);
  });
}

function limparErros() {
  document.getElementById("erro-nome").textContent = "";
  document.getElementById("erro-perfil").textContent = "";
  document.getElementById("erro-mensagem").textContent = "";
  statusMsg.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErros();

  const nome = inputNome.value.trim();
  const perfil = inputPerfil.value;
  const mensagem = inputMensagem.value.trim();
  let valido = true;

  if (nome.length < 2) {
    document.getElementById("erro-nome").textContent = "Por favor, informe seu nome.";
    valido = false;
  }

  if (!perfil) {
    document.getElementById("erro-perfil").textContent = "Selecione uma opção de perfil.";
    valido = false;
  }

  if (mensagem.length < 5) {
    document.getElementById("erro-mensagem").textContent = "Escreva um breve comentário (mínimo 5 caracteres).";
    valido = false;
  }

  if (!valido) return;

  const agora = new Date();
  const dataHora = agora.toLocaleString("pt-BR");

  const registros = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
  registros.push({ nome, perfil, mensagem, dataHora });
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(registros));

  form.reset();
  statusMsg.textContent = "Feedback enviado com sucesso! Obrigado por contribuir.";
  carregarRegistros();
});

// Inicialização
renderizarTrilhas();
carregarRegistros();

function iniciarAnimacoesScroll() {
  const elementosAnimaveis = document.querySelectorAll(
    ".section-title, .section-subtitle, .card, .feedback-form, .registro-box"
  );

  // Adiciona a classe inicial escondida
  elementosAnimaveis.forEach((el) => el.classList.add("reveal"));

  const observador = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target); // Anima apenas uma vez
        }
      });
    },
    {
      threshold: 0.15 // Dispara quando 15% do elemento aparece na tela
    }
  );

  elementosAnimaveis.forEach((el) => observador.observe(el));
}

// Chama a função quando o site carregar
iniciarAnimacoesScroll();