// LINK DE TESTE após rodar npm start:
// http://localhost:3000/modulos/ranking_grupo/rankingG.html?grupos=1&criterio=streaks



//endereço do banco (json-server lendo o db.json)
//const API = "http://localhost:3000";

//pega id do grupo para acessar o ranking do grupo (ex: rankingG.html?grupos=1&criterio=horas)
const params = new URLSearchParams(window.location.search);
//se a página for aberta sem parâmetros, usa o grupo 1 e o critério horas
const idGrupo = params.get("id");
const criterio = params.get("criterio") || "horas";
const filtro = document.querySelector('#sort-ranking');
let postsHoje = [];
let indiceAtual = 0;
let usuarioPorId = {};
let horasPorUsuario = {};
let membrosGrupo = [];
const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
  window.location.replace("../../index.html");
}

const usuario = dados ? JSON.parse(dados) : null;
let idUsuarioLogado = usuario ? usuario.id : null;

//formatar em HH:MM:SS
function formatarHoras(horasDecimais) {
    const totalSegundos = Math.round(horasDecimais * 3600);

    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`;
}

//transforma a contagem em texto, mostrando só os tipos que foram usados
function textoReacoes(contagem) {
    if (!contagem) return "—";

    const emojis = { curtir: "❤️", aplauso: "👏", fogo: "🔥", foguete: "🚀" };
    let texto = "";

    for (const tipo in emojis) {
        if (contagem[tipo]) {
            texto = texto + `${emojis[tipo]} ${contagem[tipo]} `;
        }
    }
    return texto;
}

//formatar data ANO-MES-DIA (mesmo formato do banco)
function dataDeHoje() {
    // ===== INÍCIO DO TRECHO TEMPORÁRIO (MODO DEMONSTRAÇÃO) =====
    // Usado só na apresentação para simular outro dia sem alterar o db.json.
    const dataSimulada = params.get("data");
    if (dataSimulada) {
        return dataSimulada;
    }
    // ===== FIM DO TRECHO TEMPORÁRIO =====

    return dataHojeBrasilia();
}

//busca o grupo e coloca o nome na tela
async function carregarGrupo(){
    
    //const resposta = await fetch(`${API}/grupos/${idGrupo}`); 
    const resposta = await fetch(`/grupos/${idGrupo}`); 
    const grupo = await resposta.json();
    document.getElementById("nome-grupo").textContent = grupo.nome;
    if(idUsuarioLogado == grupo.id_lider){
        const config = document.getElementById("btn-config");
        config.hidden = false;
        config.href = `../configgrupo/config_grupo.html?id=${idGrupo}`; 
    }

    //busca o usuario lider
    const respostaLider = await fetch(`/usuarios/${grupo.id_lider}`);
    //const respostaLider = await fetch(`${API}/usuarios/${grupo.id_lider}`);
    const lider = await respostaLider.json();
    document.getElementById("lider-grupo").textContent = lider.nome_usuario;

    //busca membros do grupo
    //const respostaMembros = await fetch(`${API}/membros_grupo?id_grupo=${idGrupo}`);
    const respostaMembros = await fetch(`/membros_grupo?id_grupo=${idGrupo}`);
    const qMembros = await respostaMembros.json();
    membrosGrupo = qMembros;
    document.getElementById("qtd-membros").textContent = qMembros.length;

    //tempo total: so aparece se o criterio foi horas
    if(criterio === "horas"){
        let totalHoras = 0;

        for(const membro of qMembros){  //soma a cada membro
            totalHoras = totalHoras + membro.horas_programadas;
        }
        document.getElementById("tempo-total").textContent = formatarHoras(totalHoras);
    } else {
        document.getElementById("bloco-tempo").style.display = "none";
    }

    //posts de hoje dos membros
    //const respostaSessoes = await fetch(`${API}/sessoes_estudo?data=${dataDeHoje()}`);
    const respostaSessoes = await fetch(`/sessoes_estudo?data=${dataDeHoje()}`);
    const sessoesHoje = await respostaSessoes.json(); 

    const idsMembros = qMembros.map(membro => membro.id_usuario); 
    postsHoje = sessoesHoje.filter(sessao => idsMembros.includes(sessao.id_usuario));

    //buscar os usuarios
    //const respostaUsuarios = await fetch(`${API}/usuarios`);
    const respostaUsuarios = await fetch(`/usuarios`);
    const usuarios = await respostaUsuarios.json();

    for(const usuario of usuarios){
        const streakAtual = normalizarStreak(usuario, dataHojeBrasilia());
        usuario.streak = streakAtual.streak;
        usuario.streak_ativo = streakAtual.streak_ativo;
        usuarioPorId[usuario.id] = usuario;
    }
    for(const membro of qMembros){
        horasPorUsuario[membro.id_usuario] = membro.horas_programadas;
    }

    if (postsHoje.length === 0) {  //se nao tem posts, esconde card
        document.getElementById("card-post").style.display = "none";
        document.querySelector(".setas").style.display = "none";
    } else {   //se tem, esconde mensagem de feed vazio
        document.getElementById("feed-vazio").style.display = "none";
        mostrarPost(0);
    }

    montarRanking(qMembros); 
}

// ===== INÍCIO DO TRECHO TEMPORÁRIO (MODO DEMONSTRAÇÃO) =====
//preenche o select com todas as datas que existem no banco (tabela sessoes_estudo)
async function carregarDatasDisponiveis() {
    //const resposta = await fetch(`${API}/sessoes_estudo`);
    const resposta = await fetch(`/sessoes_estudo`);
    const sessoes = await resposta.json();

    const datas = [];
    for (const sessao of sessoes) {
        if (!datas.includes(sessao.data)) {
            datas.push(sessao.data);
        }
    }
    datas.sort();

    const select = document.getElementById("select-data");
    for (const data of datas) {
        const opcao = document.createElement("option");
        opcao.value = data;
        opcao.textContent = data;
        select.appendChild(opcao);
    }
    select.value = params.get("data") || "";
}

//ao escolher uma data, recarrega a página com ?data=... (mantendo grupo e critério)
document.getElementById("select-data").addEventListener("change", (evento) => {
    if (!evento.target.value) return;
    params.set("data", evento.target.value);
    window.location.search = params.toString();
});

carregarDatasDisponiveis().catch(erro => console.error("Erro ao carregar as datas:", erro));
// ===== FIM DO TRECHO TEMPORÁRIO =====

function mostrarPost(indice) {
    const post = postsHoje[indice];
    const usuario = usuarioPorId[post.id_usuario];

    const foto = document.getElementById("post-foto");
    foto.onerror = () => { foto.onerror = null; foto.src = "/assets/images/avatars/pfp1.png"; };  //se o arquivo da foto nao existir
    foto.src = usuario.foto || "/assets/images/avatars/pfp1.png";   //imagem padrao caso a pessoa nao coloque foto
    document.getElementById("post-nome").textContent = usuario.nome_usuario;

    if (criterio === "horas") {
        document.getElementById("post-criterio").textContent = formatarHoras(horasPorUsuario[post.id_usuario]);
    } else {
        document.getElementById("post-criterio").textContent = `${usuario.streak} streaks`;
    }

    document.getElementById("post-descricao").textContent = `Problema: ${post.descricao || "sem descrição"}`;
   document.getElementById("post-codigo").textContent = post.trecho_codigo || "// sem código";

    mostrarReacoes(post.id);
    atualizarSetas();
}

//deixa a seta cinza e desativada quando nao da pra passar mais
function atualizarSetas() {
    const setaEsq = document.getElementById("seta-esq");
    const setaDir = document.getElementById("seta-dir");

    setaEsq.disabled = indiceAtual === 0;                       //comeco do feed
    setaDir.disabled = indiceAtual === postsHoje.length - 1;    //final do feed

    for (const seta of [setaEsq, setaDir]) {
        seta.style.backgroundColor = seta.disabled ? "#ccc" : "";
        seta.style.color = seta.disabled ? "#888" : "";
        seta.style.cursor = seta.disabled ? "not-allowed" : "pointer";
    }
}

//setas
document.getElementById("seta-esq").addEventListener("click", () => {
    if (indiceAtual > 0) {
        indiceAtual = indiceAtual - 1;
        mostrarPost(indiceAtual);
    }
});

document.getElementById("seta-dir").addEventListener("click", () => {
    if (indiceAtual < postsHoje.length - 1) {
        indiceAtual = indiceAtual + 1;
        mostrarPost(indiceAtual);
    }
});

//mostrar a contagem
async function mostrarReacoes(idSessao) {
    //const resposta = await fetch(`${API}/reacoes?id_sessao=${idSessao}`);
    const resposta = await fetch(`/reacoes?id_sessao=${idSessao}`);
    const reacoes = await resposta.json();

    const tipos = ["curtir", "aplauso", "fogo", "foguete"];
    for (const tipo of tipos) {
        const quantidade = reacoes.filter(reacao => reacao.tipo === tipo).length;
        document.getElementById(`qtd-${tipo}`).textContent = quantidade;
    }

    //destaca a reação que o usuário logado escolheu
    const minha = reacoes.find(reacao => reacao.id_usuario == idUsuarioLogado);
    document.querySelectorAll("#post-reacoes button").forEach(botao => {
        botao.classList.toggle("selecionada", minha !== undefined && botao.dataset.tipo === minha.tipo);
    });
}

//reagir ao clicar
async function reagir(tipo) {
    const post = postsHoje[indiceAtual];
    const cabecalho = { "Content-Type": "application/json" };

    //essa pessoa já reagiu a esse post?
    //const resposta = await fetch(`${API}/reacoes?id_sessao=${post.id}&id_usuario=${idUsuarioLogado}`);
    const resposta = await fetch(`/reacoes?id_sessao=${post.id}&id_usuario=${idUsuarioLogado}`);
    const jaReagiu = await resposta.json();

    if (jaReagiu.length > 0) {
        //já reagiu: só troca o tipo
        //await fetch(`${API}/reacoes/${jaReagiu[0].id}`, {
        await fetch(`/reacoes/${jaReagiu[0].id}`, {
            method: "PATCH",
            headers: cabecalho,
            body: JSON.stringify({ tipo: tipo, data_reacao: dataDeHoje() })
        });
    } else {
        //primeira vez: cria uma reação nova
        //await fetch(`${API}/reacoes`, {
        await fetch(`/reacoes`, {
            method: "POST",
            headers: cabecalho,
            body: JSON.stringify({
                id_usuario: idUsuarioLogado,
                id_sessao: post.id,
                tipo: tipo,
                data_reacao: dataDeHoje()
            })
        });
    }

    //atualiza a contagem do card e as reações da tabela
    mostrarReacoes(post.id);
    montarRanking(membrosGrupo);
}

document.querySelectorAll("#post-reacoes button").forEach(botao => {
    botao.addEventListener("click", () => reagir(botao.dataset.tipo));
});

//Montando o ranking
async function montarRanking(qMembros) { 
    //titulo
    document.getElementById("titulo-criterio").textContent = criterio === "horas" ? "Horas" : "Streaks"; 

    //uma linha para cada membro
    const linhas = [];
    for(const membro of qMembros){ //
        const usuario = usuarioPorId[membro.id_usuario];

        const valor = criterio === "horas" ? Number(horasPorUsuario[membro.id_usuario]) || 0 : Number(usuario.streak) || 0;

        linhas.push({  //"especie de rascunho" para poder ordenar
            id: usuario.id,
            nome: usuario.nome_usuario, 
            valor: valor
        });
    }

    //ordenar
    linhas.sort((a, b) => b.valor - a.valor);

    //descobre o dono de cada post de HOJE
    const donoDaSessao = {};
    for (const post of postsHoje) {
        donoDaSessao[post.id] = post.id_usuario;
    }

    //busca todas as reações
    //const respostaReacoes = await fetch(`${API}/reacoes`);
    const respostaReacoes = await fetch(`/reacoes`);
    const todasReacoes = await respostaReacoes.json();

    //conta as reações que cada pessoa recebeu nos posts de hoje, por tipo
    const reacoesPorUsuario = {};
    for (const reacao of todasReacoes) {
        const dono = donoDaSessao[reacao.id_sessao];
        if (!dono) continue;   //reação de post que não é de hoje: pula

        if (!reacoesPorUsuario[dono]) {
            reacoesPorUsuario[dono] = {};
        }
        reacoesPorUsuario[dono][reacao.tipo] = (reacoesPorUsuario[dono][reacao.tipo] || 0) + 1;
        
    }

    //criar linhas na tela
    const tbody = document.getElementById("ranking-linhas");
    tbody.innerHTML = "";   //limpa antes

    linhas.forEach((linha, i) => {
        let textoValor;
        if (criterio === "horas") {
            textoValor = formatarHoras(linha.valor);
        } else {
            const zerado = Number(linha.valor) === 0;
textoValor = `<span class="${zerado ? "streak-zerado" : ""}" style="display:inline-flex;align-items:center;gap:5px;">${linha.valor} <img src="/assets/images/icones/fogo.png" alt="Streak" class="icone-fogo ${zerado ? "fogo-cinza" : ""}"></span>`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td class="posicao-${i + 1}">#${i + 1}</td>
            <td><a href="../visualizar_perfil/visualizar_perfil.html?id=${linha.id}">${linha.nome}</a></td>
            <td>${textoValor}</td>
            <td><span class="caixa-reacoes">${textoReacoes(reacoesPorUsuario[linha.id])}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

carregarGrupo().catch(erro => {
    //geralmente acontece quando o json-server não está rodando (npm start)
    console.error(erro);
    document.getElementById("ranking-linhas").innerHTML =
        `<tr><td colspan="4">Não foi possível carregar o ranking. O json-server está rodando?</td></tr>`;
});
filtro.addEventListener('change', () => {
    window.location.href = `rankingG.html?id=${idGrupo}&criterio=${filtro.value}`;
});
