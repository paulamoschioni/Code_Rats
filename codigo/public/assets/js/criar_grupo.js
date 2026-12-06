//const API = 'http://localhost:3000';
const PAGINA_GRUPO = '../ranking_grupo/rankingG.html';   // página do grupo (recebe ?id=)
const PAGINA_GRUPOS = '../social/index.html';            // para onde "Cancelar" e "Voltar" levam; ajuste se for outra
const DURACAO_PADRAO = 30;
const DURACAO_MAXIMA = 365;

const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
    window.location.replace("../../index.html");
}

const userAtual = dados ? JSON.parse(dados) : null;

const form = document.querySelector('#formGrupo');
const inputNome = document.querySelector('#nomeGrupo');
const inputDuracao = document.querySelector('#duracao');
const mensagem = document.querySelector('#mensagem');
const linkVoltar = document.querySelector('#linkVoltar');

const nomeLateral = document.querySelector('#nomeLateral');
const liderLateral = document.querySelector('#liderLateral');
const resCriacao = document.querySelector('#resCriacao');
const resFim = document.querySelector('#resFim');
const resDuracao = document.querySelector('#resDuracao');

const btnCriar = document.querySelector('#btnCriar');
const btnLimpar = document.querySelector('#btnLimpar');
const btnCancelar = document.querySelector('#btnCancelar');

function formatarData(data) {
    return data.toLocaleDateString('pt-BR');
}

// "AAAA-MM-DD" no fuso local (toISOString usaria UTC e poderia errar o dia)
function dataParaJson(data) {
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${data.getFullYear()}-${mes}-${dia}`;
}

/* ---------- pré-visualização ---------- */
function atualizarPreview() {
    const hoje = new Date();
    const duracao = parseInt(inputDuracao.value, 10);
    const duracaoValida = Number.isInteger(duracao) && duracao > 0;

    nomeLateral.textContent = inputNome.value.trim() || 'Nome do grupo';
    liderLateral.textContent = 'Líder: ' + (userAtual.nome_exibicao || userAtual.nome_usuario);
    resCriacao.textContent = formatarData(hoje);

    if (duracaoValida) {
        const fim = new Date(hoje);
        fim.setDate(fim.getDate() + duracao);
        resFim.textContent = formatarData(fim);
        resDuracao.textContent = `${duracao} dias`;
    } else {
        resFim.textContent = '—';
        resDuracao.textContent = '—';
    }
}

/* ---------- validação ---------- */
function setErro(campo, idErro, texto) {
    document.querySelector(idErro).textContent = texto;
    campo.closest('.campo').classList.toggle('invalido', texto !== '');
}

async function nomeGrupoEmUso(nome) {
    //const resp = await fetch(`${API}/grupos`);
    const resp = await fetch(`/grupos`);
    const grupos = await resp.json();
    return grupos.some(g => g.nome.toLowerCase() === nome.toLowerCase());
}

async function validar() {
    let ok = true;
    const nome = inputNome.value.trim();
    const duracao = Number(inputDuracao.value);

    setErro(inputNome, '#erroNome', '');
    setErro(inputDuracao, '#erroDuracao', '');

    if (nome.length < 3) {
        setErro(inputNome, '#erroNome', 'O nome precisa ter pelo menos 3 caracteres.');
        ok = false;
    }
    else if (await nomeGrupoEmUso(nome)) {
        setErro(inputNome, '#erroNome', 'Já existe um grupo com esse nome.');
        ok = false;
    }

    if (inputDuracao.value === '' || !Number.isInteger(duracao) || duracao < 1) {
        setErro(inputDuracao, '#erroDuracao', 'Informe um número inteiro de dias (mínimo 1).');
        ok = false;
    }
    else if (duracao > DURACAO_MAXIMA) {
        setErro(inputDuracao, '#erroDuracao', `A duração máxima é de ${DURACAO_MAXIMA} dias.`);
        ok = false;
    }
    return ok;
}

function mostrarMensagem(texto, sucesso) {
    mensagem.hidden = false;
    mensagem.textContent = texto;
    mensagem.className = 'mensagem ' + (sucesso ? 'ok' : 'falha');
}

/* ---------- criação ---------- */
async function criar(evento) {
    evento.preventDefault();
    mensagem.hidden = true;

    btnCriar.disabled = true;
    try {
        if (!(await validar())) return;

        const novoGrupo = {
            nome: inputNome.value.trim(),
            id_lider: userAtual.id,
            data_criacao: dataParaJson(new Date()),
            duracao_dias: Number(inputDuracao.value)
        };

        //const resp = await fetch(`${API}/grupos`, {
        const resp = await fetch(`/grupos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoGrupo)
        });

        if (!resp.ok) {
            mostrarMensagem('Não foi possível criar o grupo. Tente novamente.', false);
            return;
        }

        const criado = await resp.json();
        //await fetch(`${API}/membros_grupo`, {
        await fetch(`/membros_grupo`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_grupo: criado.id,
                id_usuario: userAtual.id,
                data_entrada: novoGrupo.data_criacao,
                horas_programadas: 0
            })
        });
        mostrarMensagem('Grupo criado! Redirecionando...', true);
        setTimeout(() => { window.location.href = `${PAGINA_GRUPO}?id=${criado.id}`; }, 900);
    } catch (e) {
        mostrarMensagem('Não foi possível criar o grupo. O json-server está rodando?', false);
    } finally {
        btnCriar.disabled = false;
    }
}

function limparCampos() {
    inputNome.value = '';
    inputDuracao.value = DURACAO_PADRAO;

    setErro(inputNome, '#erroNome', '');
    setErro(inputDuracao, '#erroDuracao', '');
    mensagem.hidden = true;

    atualizarPreview();
}

function cancelar() {
    window.location.href = PAGINA_GRUPOS;
}

/* ---------- eventos ---------- */
[inputNome, inputDuracao].forEach(campo => {
    campo.addEventListener('input', atualizarPreview);
});
form.addEventListener('submit', criar);
btnLimpar.addEventListener('click', limparCampos);
btnCancelar.addEventListener('click', cancelar);

if (userAtual) {
    linkVoltar.href = PAGINA_GRUPOS;
    atualizarPreview();
}
