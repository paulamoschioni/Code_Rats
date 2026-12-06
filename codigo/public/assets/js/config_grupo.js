//const API = 'http://localhost:3000';
const PAGINA_GRUPOS = '../../modulos/social/index.html';            // para onde ir depois de apagar o grupo
const FOTO_PADRAO = '../../assets/images/avatars/pfp1.png';


const paramsGrupo = new URLSearchParams(window.location.search);
const campoGrupo = paramsGrupo.get('id');
const PAGINA_GRUPO = '../../modulos/ranking_grupo/rankingG.html';

const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
    window.location.replace("../../index.html");
}

const userAtual = dados ? JSON.parse(dados) : null;

const form = document.querySelector('#formGrupo');
const inputNome = document.querySelector('#nomeGrupo');
const inputDuracao = document.querySelector('#duracao');
const dicaDuracao = document.querySelector('#dicaDuracao');
const mensagem = document.querySelector('#mensagem');
const linkVoltar = document.querySelector('#linkVoltar');

const nomeLateral = document.querySelector('#nomeLateral');
const liderLateral = document.querySelector('#liderLateral');
const resCriacao = document.querySelector('#resCriacao');
const resFim = document.querySelector('#resFim');
const resDuracao = document.querySelector('#resDuracao');
const resMembros = document.querySelector('#resMembros');
const resRanking = document.querySelector('#resRanking');
const resId = document.querySelector('#resId');

const listaParticipantes = document.querySelector('#listaParticipantes');
const semParticipantes = document.querySelector('#semParticipantes');

const btnSalvar = document.querySelector('#btnSalvar');
const btnCancelar = document.querySelector('#btnCancelar');
const btnApagar = document.querySelector('#btnApagar');

const dialog = document.querySelector('#dialogConfirma');
const confirmaTitulo = document.querySelector('#confirmaTitulo');
const confirmaTexto = document.querySelector('#confirmaTexto');
const confirmaCampo = document.querySelector('#confirmaCampo');
const confirmaRotulo = document.querySelector('#confirmaRotulo');
const confirmaInput = document.querySelector('#confirmaInput');
const confirmaOk = document.querySelector('#confirmaOk');
const confirmaCancela = document.querySelector('#confirmaCancela');

let grupo = null;
let usuarios = [];
let participantes = [];   // vínculos de membros_grupo (sem o líder)

function urlGrupo() {
    return `${PAGINA_GRUPO}?id=${campoGrupo}`;
}

function formatarData(data) {
    return data.toLocaleDateString('pt-BR');
}

function dataCriacao() {
    const [a, m, d] = grupo.data_criacao.split('-').map(Number);
    return new Date(a, m - 1, d);
}

async function carregarGrupo() {
    try {
        //const respGrupo = await fetch(`${API}/grupos/${campoGrupo}`);
        const respGrupo = await fetch(`/grupos/${campoGrupo}`);
        if (!respGrupo.ok) {
            mostrarMensagem('Grupo não encontrado.', false);
            form.querySelectorAll('input, select, button').forEach(el => el.disabled = true);
            btnApagar.disabled = true;
            return;
        }
        grupo = await respGrupo.json();

        // só o líder acessa as configurações
        if (grupo.id_lider != userAtual.id) {
            window.location.href = urlGrupo();
            return;
        }

        //const respUsuarios = await fetch(`${API}/usuarios`);
        const respUsuarios = await fetch(`/usuarios`);
        usuarios = await respUsuarios.json();
        await carregarParticipantes();

        preencherFormulario();
        renderResumo();
        renderParticipantes();
    } catch (e) {
        mostrarMensagem('Não foi possível carregar o grupo. O json-server está rodando?', false);
    }
}

async function carregarParticipantes() {
    //const resp = await fetch(`${API}/membros_grupo?id_grupo=${grupo.id}`);
    const resp = await fetch(`/membros_grupo?id_grupo=${grupo.id}`);
    const vinculos = await resp.json();
    participantes = vinculos.filter(v => v.id_usuario != grupo.id_lider);
}

function preencherFormulario() {
    inputNome.value = grupo.nome || '';
    inputDuracao.value = grupo.duracao_dias;
    inputDuracao.min = grupo.duracao_dias;
    dicaDuracao.textContent = `A duração só pode ser aumentada (atual: ${grupo.duracao_dias} dias).`;
}

function renderResumo() {
    const lider = usuarios.find(u => u.id == grupo.id_lider);
    const inicio = dataCriacao();
    const fim = new Date(inicio);
    fim.setDate(fim.getDate() + Number(grupo.duracao_dias));

    nomeLateral.textContent = grupo.nome;
    liderLateral.textContent = 'Líder: ' + (lider ? lider.nome_exibicao : '—');
    resId.textContent = '#' + grupo.id;
    resCriacao.textContent = formatarData(inicio);
    resFim.textContent = formatarData(fim);
    resDuracao.textContent = `${grupo.duracao_dias} dias`;
    resMembros.textContent = participantes.length + 1;   // + líder
    linkVoltar.href = urlGrupo();
}

/* ---------- participantes ---------- */
function criarItemParticipante(usuario, vinculo) {
    const li = document.createElement('li');
    li.className = 'participante';

    const img = document.createElement('img');
    img.src = usuario.foto || FOTO_PADRAO;
    img.alt = '';
    li.appendChild(img);

    const info = document.createElement('div');
    info.className = 'info';
    const nome = document.createElement('strong');
    nome.textContent = usuario.nome_exibicao || usuario.nome_usuario;
    const user = document.createElement('span');
    user.textContent = '@' + usuario.nome_usuario;
    info.appendChild(nome);
    info.appendChild(user);
    li.appendChild(info);

    if (!vinculo) {
        const selo = document.createElement('span');
        selo.className = 'selo-lider';
        selo.textContent = 'Líder';
        li.appendChild(selo);
    } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-remover';
        btn.textContent = 'Remover';
        btn.setAttribute('aria-label', `Remover ${usuario.nome_usuario} do grupo`);
        btn.addEventListener('click', () => removerParticipante(vinculo, usuario));
        li.appendChild(btn);
    }
    return li;
}

function renderParticipantes() {
    listaParticipantes.innerHTML = '';

    const lider = usuarios.find(u => u.id == grupo.id_lider);
    if (lider) listaParticipantes.appendChild(criarItemParticipante(lider, null));

    participantes.forEach((vinculo) => {
        const usuario = usuarios.find(u => u.id == vinculo.id_usuario);
        if (usuario) listaParticipantes.appendChild(criarItemParticipante(usuario, vinculo));
    });

    semParticipantes.hidden = participantes.length > 0;
}

async function removerParticipante(vinculo, usuario) {
    const ok = await confirmar({
        titulo: 'Remover participante',
        texto: `${usuario.nome_exibicao || usuario.nome_usuario} (@${usuario.nome_usuario}) sairá do grupo.`,
        rotuloConfirmar: 'Remover'
    });
    if (!ok) return;

    try {
        //const resp = await fetch(`${API}/membros_grupo/${vinculo.id}`, { method: 'DELETE' });
        const resp = await fetch(`/membros_grupo/${vinculo.id}`, { method: 'DELETE' });
        if (!resp.ok) throw new Error();
        participantes = participantes.filter(p => p.id !== vinculo.id);
        renderParticipantes();
        renderResumo();
        mostrarMensagem('Participante removido.', true);
    } catch (e) {
        mostrarMensagem('Não foi possível remover o participante.', false);
    }
}

/* ---------- validação e salvamento ---------- */
function setErro(campo, idErro, texto) {
    document.querySelector(idErro).textContent = texto;
    campo.closest('.campo').classList.toggle('invalido', texto !== '');
}

async function nomeGrupoEmUso(nome) {
    //const resp = await fetch(`${API}/grupos`);
    const resp = await fetch(`/grupos`);
    const grupos = await resp.json();
    return grupos.some(g => g.id != grupo.id && g.nome.toLowerCase() === nome.toLowerCase());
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

    if (!Number.isInteger(duracao)) {
        setErro(inputDuracao, '#erroDuracao', 'Informe um número inteiro de dias.');
        ok = false;
    }
    else if (duracao < grupo.duracao_dias) {
        setErro(inputDuracao, '#erroDuracao', `A duração não pode ser menor que a atual (${grupo.duracao_dias} dias).`);
        ok = false;
    }
    return ok;
}

function mostrarMensagem(texto, sucesso) {
    alert(texto);
    mensagem.hidden = false;
    mensagem.textContent = texto;
    mensagem.className = 'mensagem ' + (sucesso ? 'ok' : 'falha');
}

async function salvar(evento) {
    evento.preventDefault();
    mensagem.hidden = true;

    btnSalvar.disabled = true;
    try {
        if (!(await validar())) return;

        const alteracoes = {
            nome: inputNome.value.trim(),
            duracao_dias: Number(inputDuracao.value),
        };

        //const resp = await fetch(`${API}/grupos/${grupo.id}`, {
        const resp = await fetch(`/grupos/${grupo.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alteracoes)
        });

        if (!resp.ok) {
            mostrarMensagem('Não foi possível salvar as alterações. Tente novamente.', false);
            return;
        }

        grupo = { ...grupo, ...alteracoes };
        preencherFormulario();
        renderResumo();
        mostrarMensagem('Alterações salvas!', true);
    } catch (e) {
        mostrarMensagem('Não foi possível salvar. O json-server está rodando?', false);
    } finally {
        btnSalvar.disabled = false;
    }
}

/* ---------- apagar grupo ---------- */
async function apagarGrupo() {
    const ok = await confirmar({
        titulo: 'Apagar grupo',
        texto: 'Todos os participantes serão removidos e o grupo será excluído. Essa ação não pode ser desfeita.',
        exigirTexto: grupo.nome,
        rotuloConfirmar: 'Apagar grupo'
    });
    if (!ok) return;

    btnApagar.disabled = true;
    try {
        // o json-server não apaga os vínculos sozinho, então removemos um a um
        //const resp = await fetch(`${API}/membros_grupo?id_grupo=${grupo.id}`);
        const resp = await fetch(`/membros_grupo?id_grupo=${grupo.id}`);
        const vinculos = await resp.json();
        await Promise.all(vinculos.map(v => fetch(`/membros_grupo/${v.id}`, { method: 'DELETE' })));
        //await Promise.all(vinculos.map(v => fetch(`${API}/membros_grupo/${v.id}`, { method: 'DELETE' })));

        //const respGrupo = await fetch(`${API}/grupos/${grupo.id}`, { method: 'DELETE' });
        const respGrupo = await fetch(`/grupos/${grupo.id}`, { method: 'DELETE' });
        if (!respGrupo.ok) throw new Error();

        window.location.href = PAGINA_GRUPOS;
    } catch (e) {
        mostrarMensagem('Não foi possível apagar o grupo. Tente novamente.', false);
        btnApagar.disabled = false;
    }
}

/* ---------- diálogo de confirmação ---------- */
// devolve true se a pessoa confirmou; se exigirTexto existir, ela precisa digitá-lo
function confirmar({ titulo, texto, exigirTexto = null, rotuloConfirmar = 'Confirmar' }) {
    return new Promise((resolve) => {
        confirmaTitulo.textContent = titulo;
        confirmaTexto.textContent = texto;
        confirmaOk.textContent = rotuloConfirmar;
        confirmaInput.value = '';
        confirmaCampo.hidden = exigirTexto === null;
        confirmaOk.disabled = exigirTexto !== null;
        if (exigirTexto !== null) {
            confirmaRotulo.textContent = `Digite "${exigirTexto}" para confirmar`;
        }

        const liberar = () => {
            confirmaOk.disabled = exigirTexto !== null && confirmaInput.value.trim() !== exigirTexto;
        };
        const aoFechar = () => {
            confirmaInput.removeEventListener('input', liberar);
            confirmaCancela.removeEventListener('click', cancelarDialog);
            dialog.removeEventListener('close', aoFechar);
            resolve(dialog.returnValue === 'ok');
        };
        const cancelarDialog = () => dialog.close('cancelar');

        confirmaInput.addEventListener('input', liberar);
        confirmaCancela.addEventListener('click', cancelarDialog);
        dialog.addEventListener('close', aoFechar);

        dialog.returnValue = '';
        dialog.showModal();
    });
}

/* ---------- eventos ---------- */
form.addEventListener('submit', salvar);
btnCancelar.addEventListener('click', () => { window.location.href = urlGrupo(); });
btnApagar.addEventListener('click', apagarGrupo);

if (userAtual) {
    carregarGrupo();
}
