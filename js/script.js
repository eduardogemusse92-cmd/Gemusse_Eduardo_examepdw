// Dados de exemplo (array de objectos): vagas de demonstração
const vagas = [
  { vaga: "Estagiário de Redes e Telecomunicações", empresa: "Moz Network Solutions", area: "Informática", provincia: "Maputo", duracao: "6 meses" },
  { vaga: "Estagiário de Suporte Técnico", empresa: "Moz Network Solutions", area: "Informática", provincia: "Sofala", duracao: "3 meses" },
  { vaga: "Estagiário de Logística Ferroviária", empresa: "CFM", area: "Transportes e Logística", provincia: "Sofala", duracao: "6 meses" },
  { vaga: "Estagiário de Operações Portuárias", empresa: "CFM", area: "Transportes e Logística", provincia: "Maputo", duracao: "6 meses" },
  { vaga: "Estagiário de Engenharia Civil", empresa: "Conelder", area: "Engenharia", provincia: "Maputo", duracao: "6 meses" },
  { vaga: "Estagiário de Topografia", empresa: "Conelder", area: "Engenharia", provincia: "Sofala", duracao: "4 meses" },
  { vaga: "Estagiário de Informática", empresa: "Beira Tech Solutions", area: "Informática", provincia: "Sofala", duracao: "3 meses" },
  { vaga: "Estagiário de Informática", empresa: "Maputo Digital, Lda", area: "Informática", provincia: "Maputo", duracao: "6 meses" },
  { vaga: "Estagiário de Informática", empresa: "Nampula Net Serviços", area: "Informática", provincia: "Nampula", duracao: "4 meses" },
  { vaga: "Estagiário de Programação", empresa: "Zambézia Digital Hub", area: "Informática", provincia: "Zambézia", duracao: "4 meses" },
  { vaga: "Estagiário de Contabilidade", empresa: "Sofala Auditoria e Contas", area: "Contabilidade", provincia: "Sofala", duracao: "3 meses" },
  { vaga: "Estagiário de Contabilidade", empresa: "Capital Finanças MZ", area: "Contabilidade", provincia: "Maputo", duracao: "6 meses" },
  { vaga: "Estagiário de Gestão", empresa: "Gaza Contas e Gestão", area: "Contabilidade", provincia: "Gaza", duracao: "3 meses" },
  { vaga: "Estagiário de Finanças", empresa: "Rovuma Gestão Empresarial", area: "Contabilidade", provincia: "Nampula", duracao: "4 meses" },
  { vaga: "Estagiário de Engenharia", empresa: "Manica Construções", area: "Engenharia", provincia: "Manica", duracao: "6 meses" },
  { vaga: "Estagiário de Engenharia", empresa: "Índico Engenharia", area: "Engenharia", provincia: "Sofala", duracao: "4 meses" },
  { vaga: "Estagiário de Engenharia de Minas", empresa: "Tete Mineração e Serviços", area: "Engenharia", provincia: "Tete", duracao: "6 meses" },
  { vaga: "Estagiário de Saúde", empresa: "Clínica Vida Nova", area: "Saúde", provincia: "Zambézia", duracao: "4 meses" },
  { vaga: "Estagiário de Enfermagem", empresa: "Centro de Saúde Esperança", area: "Saúde", provincia: "Sofala", duracao: "4 meses" },
  { vaga: "Estagiário de Farmácia", empresa: "Farmácia Saúde Plus", area: "Saúde", provincia: "Maputo", duracao: "4 meses" },
  { vaga: "Estagiário de Educação", empresa: "Escola Futuro Brilhante", area: "Educação", provincia: "Nampula", duracao: "3 meses" },
  { vaga: "Estagiário de Ensino Técnico", empresa: "Escola Técnica do Búzi", area: "Educação", provincia: "Sofala", duracao: "3 meses" },
  { vaga: "Estagiário de Formação", empresa: "Instituto de Formação de Manica", area: "Educação", provincia: "Manica", duracao: "3 meses" }
];

// 1) Saudação com a hora (index.html)
const saudacao = document.getElementById("saudacao");
if (saudacao) {
  const hora = new Date().getHours();
  let cumprimento = "Boa noite";
  if (hora < 12) {
    cumprimento = "Bom dia";
  } else if (hora < 18) {
    cumprimento = "Boa tarde";
  }
  saudacao.textContent = cumprimento + "! Seja bem-vindo à plataforma de estágio SIGEP-MZ. Já temos " + vagas.length + " vagas disponíveis.";
}

// 2) Tabela de vagas com pesquisa e filtros (servicos.html)
const corpoVagas = document.getElementById("corpoVagas");
const contadorVagas = document.getElementById("contadorVagas");

function adicionarLinha(v, indice) {
  const linha = document.createElement("tr");
  [v.vaga, v.empresa, v.area, v.provincia, v.duracao].forEach(function (valor) {
    const celula = document.createElement("td");
    celula.textContent = valor;
    linha.appendChild(celula);
  });
  // botão que leva ao formulário com a vaga já escolhida
  const celulaLink = document.createElement("td");
  const link = document.createElement("a");
  link.textContent = "Candidatar-me";
  link.href = "contacto.html?escolha=" + indice;
  link.className = "botao";
  celulaLink.appendChild(link);
  linha.appendChild(celulaLink);
  corpoVagas.appendChild(linha);
}

function mostrarVagas() {
  const texto = document.getElementById("pesquisa").value.toLowerCase().trim();
  const area = document.getElementById("filtroArea").value;
  const provincia = document.getElementById("filtroProv").value;
  let total = 0;
  corpoVagas.textContent = "";

  vagas.forEach(function (v, indice) {
    const procura = (v.vaga + " " + v.empresa).toLowerCase();
    if (procura.includes(texto) && (area === "" || v.area === area) && (provincia === "" || v.provincia === provincia)) {
      adicionarLinha(v, indice);
      total++;
    }
  });

  if (total === 0) {
    contadorVagas.textContent = "Nenhuma vaga encontrada.";
    contadorVagas.style.color = "red";
  } else {
    contadorVagas.textContent = total + " vaga(s) encontrada(s).";
    contadorVagas.style.color = "green";
  }
}

if (corpoVagas) {
  mostrarVagas();
  document.getElementById("btnFiltrar").addEventListener("click", mostrarVagas);
  document.getElementById("pesquisa").addEventListener("keyup", mostrarVagas); // pesquisa enquanto escreves
  document.getElementById("btnLimparFiltro").addEventListener("click", function () {
    document.getElementById("pesquisa").value = "";
    document.getElementById("filtroArea").value = "";
    document.getElementById("filtroProv").value = "";
    mostrarVagas();
  });
}

// 3) Efeito do rato nas imagens - eventos mouseover e mouseout
const imagens = document.querySelectorAll("img");
imagens.forEach(function (img) {
  img.addEventListener("mouseover", function () { img.style.opacity = "0.7"; });
  img.addEventListener("mouseout", function () { img.style.opacity = "1"; });
});

// 4) Lista de vagas no formulário e vaga escolhida no botão "Candidatar-me"
const params = new URLSearchParams(window.location.search);
const selectVaga = document.getElementById("vaga");

if (selectVaga) {
  vagas.forEach(function (v) {
    const opcao = document.createElement("option");
    opcao.textContent = v.vaga + " - " + v.empresa;
    selectVaga.appendChild(opcao);
  });
  const escolha = params.get("escolha");
  if (escolha !== null && vagas[escolha]) {
    selectVaga.value = vagas[escolha].vaga + " - " + vagas[escolha].empresa;
  }
}

// 5) Contador de caracteres da carta - evento input
const campoCarta = document.getElementById("carta");
const contaCarta = document.getElementById("contaCarta");
if (campoCarta) {
  contaCarta.textContent = "0 / 300 caracteres";
  campoCarta.addEventListener("input", function () {
    const n = campoCarta.value.length;
    contaCarta.textContent = n + " / 300 caracteres";
    if (n > 300) {
      contaCarta.style.color = "red";
    } else {
      contaCarta.style.color = "black";
    }
  });
}

// 6) Validação do formulário (contacto.html) - evento submit
const form = document.getElementById("formCandidatura");

if (form) {
  form.addEventListener("submit", function (evento) {
    const nome = document.getElementById("nome").value.trim();
    const nascimento = document.getElementById("nascimento").value;
    const generoEscolhido = document.querySelector('input[name="genero"]:checked');
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.replace(/\s/g, ""); // aceita espaços, ex.: 84 123 4567
    const provincia = document.getElementById("provincia").value;
    const instituicao = document.getElementById("instituicao").value.trim();
    const curso = document.getElementById("curso").value.trim();
    const ano = Number(document.getElementById("ano").value);
    const vaga = document.getElementById("vaga").value;
    const data = document.getElementById("data").value;
    const carta = document.getElementById("carta").value.trim();
    const declaracao = document.getElementById("declaracao").checked;
    const mensagem = document.getElementById("mensagem");
    const erros = [];

    if (nome === "") erros.push("Escreve o teu nome completo.");
    if (nascimento === "") erros.push("Escolhe a data de nascimento.");
    if (!generoEscolhido) erros.push("Escolhe o género.");
    if (!email.includes("@") || !email.includes(".")) erros.push("Email inválido.");
    if (!/^[0-9]{9}$/.test(telefone)) erros.push("O telefone deve ter 9 dígitos.");
    if (provincia === "") erros.push("Escolhe a província.");
    if (instituicao === "") erros.push("Escreve a instituição de ensino.");
    if (curso === "") erros.push("Escreve o curso.");
    if (ano < 1 || ano > 5) erros.push("O ano de frequência deve ser de 1 a 5.");
    if (vaga === "") erros.push("Escolhe a vaga.");
    if (data === "") erros.push("Escolhe a data de início.");
    if (carta === "") erros.push("Escreve a carta de motivação.");
    if (carta.length > 300) erros.push("A carta não pode ter mais de 300 caracteres.");
    if (!declaracao) erros.push("Confirma a declaração.");

    if (erros.length > 0) {
      evento.preventDefault(); // só quando há erros
      mensagem.textContent = erros.join(" ");
      mensagem.style.color = "red";
      mensagem.scrollIntoView(); // mostra o erro, mesmo no telemóvel
    } else {
      const lista = JSON.parse(localStorage.getItem("candidaturas")) || [];
      lista.push({
        nome: nome, nascimento: nascimento, genero: generoEscolhido.value,
        email: email, telefone: telefone, provincia: provincia,
        instituicao: instituicao, curso: curso, ano: ano,
        vaga: vaga, data: data, carta: carta
      });
      localStorage.setItem("candidaturas", JSON.stringify(lista));
    }
  });
}

// 7) Confirmação depois de enviar (lê os dados do endereço)
const nomeEnviado = params.get("nome");
const msgFinal = document.getElementById("mensagem");

if (nomeEnviado && msgFinal) {
  msgFinal.textContent = "Obrigado, " + nomeEnviado + "! A tua candidatura foi recebida.";
  msgFinal.style.color = "green";
}

// 8) Lista de candidaturas guardadas e contador
const corpoCand = document.getElementById("corpoCand");
const contador = document.getElementById("contador");

function actualizarContador() {
  const total = (JSON.parse(localStorage.getItem("candidaturas")) || []).length;
  contador.textContent = "Já foram registadas " + total + " candidaturas.";
}

if (corpoCand) {
  const guardadas = JSON.parse(localStorage.getItem("candidaturas")) || [];
  guardadas.forEach(function (c) {
    const linha = document.createElement("tr");
    [c.nome, c.curso, c.vaga, c.data].forEach(function (valor) {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.appendChild(celula);
    });
    corpoCand.appendChild(linha);
  });
  actualizarContador();
}

// 9) Apagar a lista - evento click
const btnApagar = document.getElementById("btnApagar");
if (btnApagar) {
  btnApagar.addEventListener("click", function () {
    localStorage.removeItem("candidaturas");
    corpoCand.textContent = "";
    actualizarContador();
  });
}
