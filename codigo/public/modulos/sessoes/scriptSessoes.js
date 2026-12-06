// banco de dados
const URL_API = "/sessoes_estudo";

const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
  window.location.replace("../../index.html");
}

const usuario = dados ? JSON.parse(dados) : null;
let ID_USUARIO = usuario ? usuario.id : null;
console.log(ID_USUARIO);

// começa no usuário logado (definido em layout.js)
//let ID_USUARIO = ID_USUARIO_LOGADO;

// elementos html
//const selecionarUser = document.querySelector("#selecionar-user");

const spanHoras = document.querySelector(".horas");
const spanMinutos = document.querySelector(".minutos");
const spanSegundos = document.querySelector(".segundos");

const botaoIniciar = document.querySelector(".botao-iniciar");
const botaoParar = document.querySelector(".botao-parar");

const formulario = document.querySelector(".formulario-sessao");
const campoDuracao = document.querySelector(".campo-duracao-oculto");
const campoLinguagem = document.querySelector("#linguagem");
const campoDescricao = document.querySelector("#descricao");
const campoCodigo = document.querySelector("#trecho_codigo");

const corpoTabela = document.querySelector(".corpo-tabela-historico");
const mensagemVazia = document.querySelector(".mensagem-historico-vazio");

// variáveis cronômetro
let segundos = 0;
let intervalo = null;

function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function mostrarTempo() {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;

  spanHoras.textContent = doisDigitos(horas);
  spanMinutos.textContent = doisDigitos(minutos);
  spanSegundos.textContent = doisDigitos(seg);
}

botaoIniciar.addEventListener("click", function () {
  if (intervalo !== null) {
    return;
  }

  intervalo = setInterval(function () {
    segundos = segundos + 1;
    mostrarTempo();
  }, 1000);
});

botaoParar.addEventListener("click", function () {
  clearInterval(intervalo);
  intervalo = null;

  campoDuracao.value = Math.ceil(segundos / 60);
});

function dataDeHoje() {
  return dataHojeBrasilia();
}

function formatarData(data) {
  const partes = data.split("-");
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function criarCelula(texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  return td;
}

// histórico
function mostrarHistorico(sessoes) {
  corpoTabela.innerHTML = "";

  if (sessoes.length === 0) {
    mensagemVazia.textContent = "Nenhuma sessão registrada ainda.";
    mensagemVazia.hidden = false;
    return;
  }

  mensagemVazia.hidden = true;

  for (let i = 0; i < sessoes.length; i++) {
    const sessao = sessoes[i];
    const linha = document.createElement("tr");

    const descricao = sessao.descricao || "-";

    linha.appendChild(criarCelula(formatarData(sessao.data)));
    linha.appendChild(criarCelula(sessao.duracao_minutos + "min"));
    linha.appendChild(criarCelula(sessao.linguagem));
    linha.appendChild(criarCelula(descricao));

    const celulaCodigo = document.createElement("td");
    if (sessao.trecho_codigo) {
      const code = document.createElement("code");
      code.textContent = sessao.trecho_codigo;
      celulaCodigo.appendChild(code);
    } else {
      celulaCodigo.textContent = "-";
    }
    linha.appendChild(celulaCodigo);

    // excluir sessão
    const celulaAcoes = document.createElement("td");
    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "btn btn-outline-dark btn-sm botao-excluir";
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", function () {
      excluirSessao(sessao.id);
    });

    celulaAcoes.appendChild(botaoExcluir);
    linha.appendChild(celulaAcoes);

    corpoTabela.appendChild(linha);
  }
}

async function carregarHistorico() {
  try {
    const url = URL_API + "?id_usuario=" + ID_USUARIO + "&_sort=id&_order=desc&_limit=20";

    const resposta = await fetch(url);
    const sessoes = await resposta.json();

    mostrarHistorico(sessoes);
  } catch (erro) {
    console.log(erro);
    corpoTabela.innerHTML = "";
    mensagemVazia.textContent = "Não foi possível carregar o histórico. O json-server está rodando?";
    mensagemVazia.hidden = false;
  }
}

// excluir sessão
async function excluirSessao(id) {
  const confirmou = confirm("Tem certeza que deseja excluir esta sessão?");
  if (!confirmou) {
    return;
  }

  try {
    const resposta = await fetch(URL_API + "/" + id, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      throw new Error("Erro ao excluir");
    }

    carregarHistorico();
  } catch (erro) {
    console.log(erro);
    alert("Não foi possível excluir a sessão. O json-server está rodando?");
  }
}

// formulário
formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  if (intervalo !== null) {
    alert("Pare o tempo antes de enviar a sessão!");
    return;
  }

  if (Number(campoDuracao.value) < 1) {
    alert("Use o cronômetro (Iniciar e Parar) antes de enviar a sessão!");
    return;
  }

  const opcaoEscolhida = campoLinguagem.options[campoLinguagem.selectedIndex];

  const novaSessao = {
    id_usuario: ID_USUARIO,
    data: dataDeHoje(),
    duracao_minutos: Number(campoDuracao.value),
    linguagem: opcaoEscolhida.text,
    descricao: campoDescricao.value.trim() || null,
    trecho_codigo: campoCodigo.value.trim() || null
  };

  try {
    const resposta = await fetch(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaSessao)
    });

    if (!resposta.ok) {
      throw new Error("Erro ao salvar");
    }

    formulario.reset();
    campoDuracao.value = "";
    segundos = 0;
    mostrarTempo();

    await atualizarProgresso(novaSessao.data);

    carregarHistorico();
  } catch (erro) {
    console.log(erro);
    alert("Não foi possível salvar a sessão. O json-server está rodando?");
  }
});

async function atualizarProgresso(dataDoPost) {
  try {
    const resultado = await registrarPost(ID_USUARIO, dataDoPost);

    if (ID_USUARIO === ID_USUARIO_LOGADO) {
      atualizarStreakHeader(resultado.usuario.streak);
    }

    const aviso = mensagemConquistas(resultado.novasConquistas);
    if (aviso !== "") {
      alert(aviso);
    }
  } catch (erro) {
    console.log(erro);
    alert("Sessão salva, mas não foi possível atualizar o streak e as conquistas.");
  }
}

/* VERSÃO ANTIGA 
async function carregarUsuarios(){
  try {
    const resposta = await fetch("http://localhost:3000/usuarios");
    const usuarios = await resposta.json();

    for(let i = 0; i < usuarios.length; i++){
      const opcao = document.createElement("option");
      opcao.value = usuarios[i].id;
      opcao.textContent = usuarios[i].nome_usuario;
      selecionarUser.appendChild(opcao);
    }

    selecionarUser.value = ID_USUARIO;
  } catch (erro) {
    console.log(erro);
  }
}

selecionarUser.addEventListener("change", function () {
  ID_USUARIO = Number(selecionarUser.value);
  carregarHistorico();
});

carregarHistorico();
carregarUsuarios();*/
if (usuario) {
  carregarHistorico();
}