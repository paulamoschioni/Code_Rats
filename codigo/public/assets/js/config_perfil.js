//const API = 'http://localhost:3000';
const LINGUAGENS = ['C', 'C++', 'C#', 'Go', 'Java', 'JavaScript', 'Kotlin', 'PHP', 'Python', 'Rust', 'SQL', 'TypeScript', 'Outras'];
const PASTA_AVATARES = '../../assets/images/avatars/';
const TOTAL_AVATARES = 6;
const AVATARES = Array.from({ length: TOTAL_AVATARES }, (_, i) =>
    PASTA_AVATARES + 'pfp' + (i + 1) + '.png');
const FOTO_PADRAO = AVATARES[0];
console.log(FOTO_PADRAO);
const paramsConfig = new URLSearchParams(window.location.search);
const campoUser = paramsConfig.get('id');

const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
    window.location.replace("../../index.html");
}

const usuarioAtual = dados ? JSON.parse(dados) : null;
const PAGINA_PERFIL = '../../modulos/visualizar_perfil/visualizar_perfil.html';

// só o próprio usuário pode editar o próprio perfil
if (usuarioAtual && campoUser != usuarioAtual.id) {
    window.location.replace(`${PAGINA_PERFIL}?id=${usuarioAtual.id}`);
}

const form = document.querySelector('#formPerfil');
const inputNomeUsuario = document.querySelector('#nomeUsuario');
const inputEmail = document.querySelector('#email');
const inputNomeExibicao = document.querySelector('#nomeExibicao');
const inputBio = document.querySelector('#bio');
const inputGithub = document.querySelector('#github');
const inputLocalizacao = document.querySelector('#localizacao');
const selectLinguagem = document.querySelector('#linguagem');
const listaLinguagens = document.querySelector('#listaLinguagens');
const contadorBio = document.querySelector('#contadorBio');

const fotoPerfil = document.querySelector('#fotoPerfil');
const fotoPreview = document.querySelector('#fotoPreview');
const dialogAvatares = document.querySelector('#dialogAvatares');
const gradeAvatares = document.querySelector('#gradeAvatares');
const btnFecharAvatares = document.querySelector('#btnFecharAvatares');
const btnFoto = document.querySelector('#btnFoto');
const nomeLateral = document.querySelector('#nomeLateral');
const userLateral = document.querySelector('#userLateral');
const nomePreview = document.querySelector('#nomePreview');
const userPreview = document.querySelector('#userPreview');
const bioPreview = document.querySelector('#bioPreview');

const btnSalvar = document.querySelector('#btnSalvar');
const btnLimpar = document.querySelector('#btnLimpar');
const btnCancelar = document.querySelector('#btnCancelar');
const linkVoltar = document.querySelector('#linkVoltar');
const mensagem = document.querySelector('#mensagem');

let fotoAtual = FOTO_PADRAO;
let linguagensEscolhidas = [];

function urlPerfil() {
    return `${PAGINA_PERFIL}?id=${usuarioAtual.id}`;
}

function renderOpcoesLinguagem() {
    LINGUAGENS.forEach((lang) => {
        const op = document.createElement('option');
        op.value = lang;
        op.textContent = lang;
        selectLinguagem.appendChild(op);
    });
}

async function carregarUsuario() {
   // const resp = await fetch(`${API}/usuarios/${usuarioAtual.id}`);
    const resp = await fetch(`/usuarios/${usuarioAtual.id}`);
    if (!resp.ok) {
        mostrarMensagem('Não foi possível carregar seus dados. O json-server está rodando?', false);
        return;
    }
    const atual = await resp.json();
    preencherFormulario(atual);
}

function preencherFormulario(atual) {
    inputNomeUsuario.value = atual.nome_usuario || '';
    inputNomeExibicao.value = atual.nome_exibicao || '';
    inputEmail.value = atual.email || '';
    inputBio.value = atual.bio || '';
    inputGithub.value = atual.github || '';
    inputLocalizacao.value = atual.localizacao || '';
    fotoAtual = atual.foto || FOTO_PADRAO;
    linguagensEscolhidas = Array.isArray(atual.linguagens_interesse) ? [...atual.linguagens_interesse] : [];

    renderLinguagens();
    atualizarPreview();
}

function atualizarPreview() {
    const nome = inputNomeExibicao.value.trim() || 'Seu nome';
    const usuario = '@' + (inputNomeUsuario.value.trim() || 'usuario');
    const bio = inputBio.value.trim() || 'Sua biografia aparecerá aqui.';

    fotoPerfil.src = fotoAtual;
    fotoPreview.src = fotoAtual;
    nomeLateral.textContent = nome;
    nomePreview.textContent = nome;
    userLateral.textContent = usuario;
    userPreview.textContent = usuario;
    bioPreview.textContent = bio;
    contadorBio.textContent = `${inputBio.value.length}/300`;
}

/* ---------- linguagens de interesse ---------- */
function renderLinguagens() {
    listaLinguagens.innerHTML = '';
    linguagensEscolhidas.forEach((lang) => {
        const li = document.createElement('li');
        li.textContent = lang;

        const remover = document.createElement('button');
        remover.type = 'button';
        remover.textContent = '×';
        remover.setAttribute('aria-label', `Remover ${lang}`);
        remover.addEventListener('click', () => removerLinguagem(lang));

        li.appendChild(remover);
        listaLinguagens.appendChild(li);
    });
}

function adicionarLinguagem() {
    const lang = selectLinguagem.value;
    if (lang && !linguagensEscolhidas.includes(lang)) {
        linguagensEscolhidas.push(lang);
        renderLinguagens();
    }
    selectLinguagem.value = '';
}

function removerLinguagem(lang) {
    linguagensEscolhidas = linguagensEscolhidas.filter(l => l !== lang);
    renderLinguagens();
}

/* ---------- foto (avatares pré-definidos) ---------- */
function renderAvatares() {
    gradeAvatares.innerHTML = '';
    AVATARES.forEach((caminho, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'avatar-opcao' + (caminho === fotoAtual ? ' selecionado' : '');
        btn.setAttribute('aria-label', `Avatar ${i + 1}`);
        btn.setAttribute('aria-pressed', caminho === fotoAtual);
        btn.addEventListener('click', () => escolherAvatar(caminho));

        const img = document.createElement('img');
        img.src = caminho;
        img.alt = '';
        btn.appendChild(img);

        gradeAvatares.appendChild(btn);
    });
}

function abrirAvatares() {
    renderAvatares();
    dialogAvatares.showModal();
}

function escolherAvatar(caminho) {
    fotoAtual = caminho;
    atualizarPreview();
    dialogAvatares.close();
}

/* ---------- validação ---------- */
function setErro(campo, idErro, texto) {
    document.querySelector(idErro).textContent = texto;
    campo.closest('.campo').classList.toggle('invalido', texto !== '');
}

async function nomeUsuarioEmUso(nome) {
    //const resp = await fetch(`${API}/usuarios`);
    const resp = await fetch(`/usuarios`);
    const usuarios = await resp.json();
    return usuarios.some(u => u.id != usuarioAtual.id && u.nome_usuario.toLowerCase() === nome.toLowerCase());
}

async function validar() {
    let ok = true;
    const nome = inputNomeUsuario.value.trim();
    const github = inputGithub.value.trim();

    setErro(inputNomeUsuario, '#erroNomeUsuario', '');
    setErro(inputGithub, '#erroGithub', '');

    if (nome === '') {
        setErro(inputNomeUsuario, '#erroNomeUsuario', 'Informe um nome de usuário.');
        ok = false;
    }
    else if (!/^[A-Za-z0-9_.]{3,20}$/.test(nome)) {
        setErro(inputNomeUsuario, '#erroNomeUsuario', 'Use de 3 a 20 caracteres: letras, números, _ ou ponto.');
        ok = false;
    }
    else if (await nomeUsuarioEmUso(nome)) {
        setErro(inputNomeUsuario, '#erroNomeUsuario', 'Esse nome de usuário já está em uso.');
        ok = false;
    }

    if (github !== '' && !/^https:\/\/(www\.)?github\.com\/[A-Za-z0-9-_.]+\/?$/.test(github)) {
        setErro(inputGithub, '#erroGithub', 'Use um link como https://github.com/seu_usuario');
        ok = false;
    }
    return ok;
}

/* ---------- ações dos botões ---------- */
function mostrarMensagem(texto, sucesso) {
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

        const nomeUsuario = inputNomeUsuario.value.trim();
        const alteracoes = {
            nome_usuario: nomeUsuario,
            nome_exibicao: inputNomeExibicao.value.trim() || nomeUsuario,
            bio: inputBio.value.trim(),
            github: inputGithub.value.trim(),
            localizacao: inputLocalizacao.value.trim(),
            linguagens_interesse: linguagensEscolhidas,
            foto: fotoAtual
        };
        //const resp = await fetch(`${API}/usuarios/${usuarioAtual.id}`, {
        const resp = await fetch(`/usuarios/${usuarioAtual.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alteracoes)
        });

        if (!resp.ok) {
            mostrarMensagem('Não foi possível salvar as alterações. Tente novamente.', false);
            return;
        }

        // mantém o usuário logado (sessionStorage) em dia com o que foi salvo
        sessionStorage.setItem('usuarioLogado', JSON.stringify({ ...usuarioAtual, ...alteracoes }));
        mostrarMensagem('Alterações salvas! Redirecionando para o seu perfil...', true);
        setTimeout(() => { window.location.href = urlPerfil(); }, 900);
    } catch (e) {
        mostrarMensagem('Não foi possível salvar. O json-server está rodando?', false);
    } finally {
        btnSalvar.disabled = false;
    }
}

function limparCampos() {
    inputNomeUsuario.value = '';
    inputNomeExibicao.value = '';
    inputBio.value = '';
    inputGithub.value = '';
    inputLocalizacao.value = '';
    linguagensEscolhidas = [];

    setErro(inputNomeUsuario, '#erroNomeUsuario', '');
    setErro(inputGithub, '#erroGithub', '');
    mensagem.hidden = true;

    renderLinguagens();
    atualizarPreview();
}

function cancelar() {
    window.location.href = urlPerfil();
}

/* ---------- eventos ---------- */
[inputNomeUsuario, inputNomeExibicao, inputBio].forEach(campo => {
    campo.addEventListener('input', atualizarPreview);
});
selectLinguagem.addEventListener('change', adicionarLinguagem);
btnFoto.addEventListener('click', abrirAvatares);
btnFecharAvatares.addEventListener('click', () => dialogAvatares.close());
// clicar fora da caixa (no fundo escuro) também fecha
dialogAvatares.addEventListener('click', (e) => {
    if (e.target === dialogAvatares) dialogAvatares.close();
});
form.addEventListener('submit', salvar);
btnLimpar.addEventListener('click', limparCampos);
btnCancelar.addEventListener('click', cancelar);

if (usuarioAtual && campoUser == usuarioAtual.id) {
    linkVoltar.href = urlPerfil();
    renderOpcoesLinguagem();
    carregarUsuario();
}
