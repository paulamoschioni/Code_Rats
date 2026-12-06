/*
Primeiramente, digite npx json-server db/db.json
Para acessar a página index.html, acesse no navegador http://localhost:3000/modulos/ranking-global/index.html
*/

let dataEncerramentoTemporada = null; 
let intervaloCronometro = null; 
let usuariosGlobais = [];

// Função que converte horas decimais para o formato HH:MM:SS
function formatarHorasDecimaisParaHora(horasDecimais) {
    const totalMinutos = Math.round(horasDecimais * 60);
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    const segundos = 0;

    const pad = (num) => String(num).padStart(2, '0');
    return `${pad(horas)}:${pad(minutos)}:${pad(segundos)}`;
}

// Função que busca os dados do JSON Server
function carregarDadosRanking() {
    Promise.all([
        fetch('/temporadas'),
        fetch('/usuarios')
    ])
    .then(responses => {
        if (!responses[0].ok || !responses[1].ok) {
            throw new Error('Não foi possível carregar os dados do JSON Server.');
        }
        return Promise.all(responses.map(res => res.json()));
    })
    .then(([temporadas, usuarios]) => {
        // --- PARTE 1: GERENCIAMENTO DA TEMPORADA ---
        const agora = new Date();
        
        const temporadaAtiva = temporadas.find(temp => {
            const inicio = new Date(temp.data_inicio + "T00:00:00");
            const fim = new Date(temp.data_encerramento + "T23:59:59");
            return agora >= inicio && agora <= fim;
        });

        if (temporadaAtiva) {
            dataEncerramentoTemporada = new Date(temporadaAtiva.data_encerramento + "T23:59:59");
            
            const tituloPagina = document.querySelector("h1");
            if (tituloPagina) {
                tituloPagina.textContent = `Ranking Global - Temporada ${temporadaAtiva.id}`;
            }

            clearInterval(intervaloCronometro);
            atualizarCronometro();
            intervaloCronometro = setInterval(atualizarCronometro, 1000);
        } else {
            const timerElement = document.getElementById("countdown-timer");
            if (timerElement) timerElement.textContent = "NENHUMA TEMPORADA ATIVA";
        }

        // --- PARTE 2: SALVAR OS USUÁRIOS E INICIALIZAR A TELA ---
        usuariosGlobais = usuarios.map(usuario => {
            const streakAtual = normalizarStreak(usuario, dataHojeBrasilia());

            return {
                nome: usuario.nome_usuario,
                streak: streakAtual.streak,
                streakAtivo: streakAtual.streak_ativo, 
                foto: usuario.foto, 
                horasTemporada: usuario.horas_temporada || 0.0
            };
        });

        const sortRanking = document.getElementById("sort-ranking");
        if (sortRanking) {
            sortRanking.removeEventListener("change", executarOrdenacao);
            sortRanking.addEventListener("change", executarOrdenacao);
        }

        executarOrdenacao();
        inicializarEventosVisuais(); 
    })
    .catch(error => {
        console.error('Erro ao processar dados do JSON:', error);
    });
}

// ==========================================
// EVENTO 1: Ordenação Global
// ==========================================
function executarOrdenacao() {
    const sortRanking = document.getElementById("sort-ranking");
    const tableBody = document.querySelector("#ranking-table tbody");
    
    if (!sortRanking || !tableBody || usuariosGlobais.length === 0) return;

    const opcaoSelecionada = sortRanking.value;

    const listaParaOrdenar = [...usuariosGlobais];

    listaParaOrdenar.sort((a, b) => {
        if (opcaoSelecionada === "horas") {
            return b.horasTemporada - a.horasTemporada;
        } else if (opcaoSelecionada === "streak") {
            return b.streak - a.streak;
        }
        return 0;
    });

    const top10Ranking = listaParaOrdenar.slice(0, 10);

    tableBody.innerHTML = "";

    top10Ranking.forEach((item, index) => {
        const tr = document.createElement("tr");
        
        let classeStreak = "table-streak";
        if (item.streakAtivo === false || item.streakAtivo === "false" || Number(item.streak) === 0) {
            classeStreak = "table-streak streak-inativo";
        }

        tr.innerHTML = `
            <td>#${index + 1}</td>
            <td>
                <div class="box-usuario">
                    <img src="${item.foto}" alt="Avatar de ${item.nome}" class="avatar-ranking">
                    <span>${item.nome}</span>
                </div>
            </td>
            <td>${formatarHorasDecimaisParaHora(item.horasTemporada)}</td>
            <td><span class="${classeStreak}"><img src="/assets/images/icones/fogo.png" alt="Streak" class="icone-fogo"> ${item.streak}</span></td>
        `;
        tableBody.appendChild(tr);
    });
}

// ==========================================
// EVENTO 2: Cronômetro Regressivo
// ==========================================
const timerElement = document.getElementById("countdown-timer");

function atualizarCronometro() {
    if (!timerElement || !dataEncerramentoTemporada) return;
    
    const agora = new Date();
    const diferencaMilissegundos = dataEncerramentoTemporada - agora;

    if (diferencaMilissegundos <= 0) {
        timerElement.textContent = "TEMPO ESGOTADO!";
        clearInterval(intervaloCronometro);
        return;
    }

    const totalSegundos = Math.floor(diferencaMilissegundos / 1000);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    const formatar = (num) => String(num).padStart(2, '0');
    timerElement.textContent = `TEMPO RESTANTE: ${horas}:${formatar(minutos)}:${formatar(segundos)}`;
}

// ==========================================
// EVENTO 3: Destaque Visual Interativo (Hovers)
// ==========================================
function inicializarEventosVisuais() {
    const tabelaRanking = document.getElementById("ranking-table");
    if (!tabelaRanking) return;

    // --- 1. CABEÇALHO ---
    const linhaCabecalho = tabelaRanking.querySelector("thead tr");
    if (linhaCabecalho) {
        linhaCabecalho.addEventListener("mouseover", () => { linhaCabecalho.classList.add("cabecalho-hover"); });
        linhaCabecalho.addEventListener("mouseout", () => { linhaCabecalho.classList.remove("cabecalho-hover"); });
        linhaCabecalho.addEventListener("touchstart", () => { linhaCabecalho.classList.add("cabecalho-hover"); }, {passive: true});
        linhaCabecalho.addEventListener("touchend", () => { linhaCabecalho.classList.remove("cabecalho-hover"); }, {passive: true});
    }

    // --- 2. DESKTOP: Efeito temporário ao passar o mouse ---
    tabelaRanking.addEventListener("mouseover", (evento) => {
        const linha = evento.target.closest("tbody tr");
        if (linha) linha.classList.add("linha-visual-hover");
    });
    
    tabelaRanking.addEventListener("mouseout", (evento) => {
        const linha = evento.target.closest("tbody tr");
        if (linha) linha.classList.remove("linha-visual-hover");
    });

    // --- 3. DESKTOP/MOBILE: Fixar e travar a linha ao clicar ---
    tabelaRanking.addEventListener("click", (evento) => {
        const linhaClicada = evento.target.closest("tbody tr");
        
        if (linhaClicada) {
            tabelaRanking.querySelectorAll("tbody tr").forEach(tr => {
                if (tr !== linhaClicada) tr.classList.remove("linha-hover");
            });

            linhaClicada.classList.toggle("linha-hover");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    carregarDadosRanking();
});
