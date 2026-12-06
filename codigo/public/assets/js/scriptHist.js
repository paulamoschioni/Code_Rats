const URL_API = "/sessoes_estudo";
const URL_USUARIOS = "/usuarios";

//let ID_USUARIO = 1;
const paramsHist = new URLSearchParams(window.location.search);
let ID_USUARIO = paramsHist.get("id");
const NOMES_MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

// elementos html
//const selecionarUser = document.querySelector("#user");
const tituloMes = document.querySelector(".titulo-mes");
const botaoAnterior = document.querySelector(".botao-mes-anterior");
const botaoProximo = document.querySelector(".botao-mes-proximo");
const corpoCalendario = document.querySelector(".corpo-calendario");
const mensagemErro = document.querySelector(".mensagem-calendario-erro");

// calendario
const hoje = new Date();
let mesAtual = hoje.getMonth();
let anoAtual = hoje.getFullYear();
let diasComSessao = {};

function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function montarChave(ano, mes, dia) {
  return ano + "-" + doisDigitos(mes + 1) + "-" + doisDigitos(dia);
}

const chaveHoje = montarChave(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());

function criarCelulaDia(numero, doMesAtual, chave) {
  const celula = document.createElement("td");
  const dia = document.createElement("div");
  dia.className = "dia";
  dia.textContent = numero;

  if (!doMesAtual) {
    dia.classList.add("text-body-tertiary");
  } else {
    // círculo no dia de hoje
    if (chave === chaveHoje) {
      dia.classList.add("dia-hoje");
    }

    if (diasComSessao[chave]) {
      const ponto = document.createElement("span");
      ponto.className = "ponto-sessao";
      ponto.title = "Sessão de estudo registrada";
      dia.appendChild(ponto);
    }
  }

  celula.appendChild(dia);
  return celula;
}

function mostrarCalendario() {
  tituloMes.textContent = NOMES_MESES[mesAtual] + " " + anoAtual;
  corpoCalendario.innerHTML = "";

  const diaSemanaPrimeiro = new Date(anoAtual, mesAtual, 1).getDay();

  const diasNoMes = new Date(anoAtual, mesAtual + 1, 0).getDate();
  const diasMesAnterior = new Date(anoAtual, mesAtual, 0).getDate();

  let linha = document.createElement("tr");
  let celulasNaLinha = 0;

  for (let i = diaSemanaPrimeiro - 1; i >= 0; i--) {
    linha.appendChild(criarCelulaDia(diasMesAnterior - i, false, ""));
    celulasNaLinha++;
  }

  for (let dia = 1; dia <= diasNoMes; dia++) {
    const chave = montarChave(anoAtual, mesAtual, dia);
    linha.appendChild(criarCelulaDia(dia, true, chave));
    celulasNaLinha++;

    if (celulasNaLinha === 7) {
      corpoCalendario.appendChild(linha);
      linha = document.createElement("tr");
      celulasNaLinha = 0;
    }
  }

  if (celulasNaLinha > 0) {
    let proximoDia = 1;
    while (celulasNaLinha < 7) {
      linha.appendChild(criarCelulaDia(proximoDia, false, ""));
      proximoDia++;
      celulasNaLinha++;
    }
    corpoCalendario.appendChild(linha);
  }
}

async function carregarHistSessoes() {
  try {
    const resposta = await fetch(URL_API + "?id_usuario=" + ID_USUARIO);

    if (!resposta.ok) {
      throw new Error("Erro ao buscar sessões");
    }

    const sessoes = await resposta.json();

    // Guarda só as datas em que houve sessão
    diasComSessao = {};
    for (let i = 0; i < sessoes.length; i++) {
      diasComSessao[sessoes[i].data] = true;
    }

    mensagemErro.hidden = true;
  } catch (erro) {
    console.log(erro);
    diasComSessao = {};
    mensagemErro.hidden = false;
  }
  mostrarCalendario();
}
/*VERSÃO ANTIGA 
async function carregarUsuarios() {
  try {
    const resposta = await fetch(URL_USUARIOS);
    const usuarios = await resposta.json();

    for (let i = 0; i < usuarios.length; i++) {
      const opcao = document.createElement("option");
      opcao.value = usuarios[i].id;
      opcao.textContent = usuarios[i].nome_usuario;
      selecionarUser.appendChild(opcao);
    }

    selecionarUser.value = ID_USUARIO;
  } catch (erro) {
    console.log(erro);
  }
}*/
// eventos

botaoAnterior.addEventListener("click", function () {
  mesAtual = mesAtual - 1;

  if (mesAtual < 0) {
    mesAtual = 11;
    anoAtual = anoAtual - 1;
  }

  mostrarCalendario();
});

botaoProximo.addEventListener("click", function () {
  mesAtual = mesAtual + 1;

  if (mesAtual > 11) {
    mesAtual = 0;
    anoAtual = anoAtual + 1;
  }

  mostrarCalendario();
});

/*selecionarUser.addEventListener("change", function () {
  if (selecionarUser.value === "none") {
    return;
  }
  ID_USUARIO = Number(selecionarUser.value);
  carregarHistSessoes();
});*/
/*document.addEventListener("DOMContentLoaded", function () {
  //carregarUsuarios();
  carregarSessoes();
});*/
carregarHistSessoes();