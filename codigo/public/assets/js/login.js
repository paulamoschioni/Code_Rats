// Autenticação (login + cadastro) com senhas protegidas por hash (PBKDF2 + salt)
// Usado nas páginas PÚBLICAS: index (cadastro) e login.

const LOGIN_URL = "/modulos/login/login.html";
const HOME_URL = "/modulos/sessoes/indexSessoes.html"; // para onde ir após o login (se não houver returnURL)
const API_URL = "/usuarios";
const SESSION_KEY = "usuarioLogado"; // mesma chave lida pelo layout.js

const PBKDF2_ITERACOES = 100000;

/* ==========================================
   HASH DE SENHA (Web Crypto API)
   Formato salvo no db.json: pbkdf2$iteracoes$salt(base64)$hash(base64)
   ========================================== */
function bytesParaBase64(bytes) {
    return btoa(String.fromCharCode(...bytes));
}

function base64ParaBytes(b64) {
    return Uint8Array.from(atob(b64), c => c.charCodeAt(0));
}

async function derivarHash(senha, salt, iteracoes) {
    if (!window.crypto || !window.crypto.subtle) {
        throw new Error("Seu navegador bloqueou a criptografia. Acesse o site por HTTPS.");
    }
    const chave = await crypto.subtle.importKey(
        "raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]
    );
    const bits = await crypto.subtle.deriveBits(
        { name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iteracoes },
        chave, 256
    );
    return new Uint8Array(bits);
}

async function gerarHashSenha(senha) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const hash = await derivarHash(senha, salt, PBKDF2_ITERACOES);
    return `pbkdf2$${PBKDF2_ITERACOES}$${bytesParaBase64(salt)}$${bytesParaBase64(hash)}`;
}

async function verificarSenha(senha, armazenado) {
    const partes = String(armazenado || "").split("$");
    if (partes.length !== 4 || partes[0] !== "pbkdf2") return false;

    const iteracoes = parseInt(partes[1], 10);
    const salt = base64ParaBytes(partes[2]);
    const esperado = partes[3];
    const calculado = bytesParaBase64(await derivarHash(senha, salt, iteracoes));

    if (calculado.length !== esperado.length) return false;
    let diff = 0;
    for (let i = 0; i < calculado.length; i++) {
        diff |= calculado.charCodeAt(i) ^ esperado.charCodeAt(i);
    }
    return diff === 0;
}

/* ==========================================
   LOGIN / SESSÃO
   ========================================== */
async function loginUser(login, senha) {
    const resp = await fetch(`${API_URL}?nome_usuario=${encodeURIComponent(login)}`);
    if (!resp.ok) throw new Error("Não foi possível consultar o servidor.");
    const lista = await resp.json();

    const usuario = lista[0];
    if (!usuario || !(await verificarSenha(senha, usuario.senha))) {
        return false;
    }

    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        id: usuario.id,
        nome_usuario: usuario.nome_usuario,
        nome_exibicao: usuario.nome_exibicao
    }));
    return true;
}

function logoutUser() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem("returnURL");
    window.location.href = LOGIN_URL;
}

/* ==========================================
   CADASTRO
   ========================================== */
async function addUser(nomeExibicao, login, senha, email = "") {
    const resp = await fetch(API_URL);
    if (!resp.ok) throw new Error("Não foi possível consultar o servidor.");
    const todos = await resp.json();

    if (todos.some(u => u.nome_usuario === login)) {
        throw new Error("Este nome de usuário já está em uso.");
    }

    const proximoId = todos.reduce((max, u) => Math.max(max, Number(u.id) || 0), 0) + 1;

    const usuario = {
        id: proximoId,
        nome_usuario: login,
        nome_exibicao: nomeExibicao,
        email: email, // opcional: vazio se a pessoa não informar
        senha: await gerarHashSenha(senha),
        foto: "/assets/images/avatars/avatar_01.png",
        streak: 0,
        streak_ativo: false,
        total_horas_programadas: 0,
        horas_temporada: 0,
        data_cadastro: new Date().toISOString().slice(0, 10),
        bio: "",
        github: "",
        localizacao: "",
        linguagens_interesse: [],
        posts_primeiro: false,
        posts_dez: false,
        posts_tres_dia: false,
        streak_sete: false,
        streak_trinta: false,
        horas_dez: false,
        horas_vintecinco: false,
        horas_cinquenta: false
    };

    const salvo = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    });
    if (!salvo.ok) throw new Error("Erro ao salvar o usuário no servidor.");
    return salvo.json();
}

/* ==========================================
   EVENTO EXCLUSIVO DA PÁGINA DE LOGIN
   ========================================== */
async function processaFormLogin(event) {
    event.preventDefault();

    const login = document.getElementById("username").value.trim().toLowerCase();
    const senha = document.getElementById("password").value;
    const botao = event.target.querySelector('button[type="submit"]');

    botao.disabled = true;
    try {
        if (await loginUser(login, senha)) {
            const destino = sessionStorage.getItem("returnURL") || HOME_URL;
            sessionStorage.removeItem("returnURL");
            window.location.href = destino;
        } else {
            alert("Usuário ou senha incorretos");
        }
    } catch (erro) {
        console.error(erro);
        alert(erro.message);
    } finally {
        botao.disabled = false;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", processaFormLogin);
    }
});
