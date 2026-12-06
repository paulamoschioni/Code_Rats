// ==========================================
// SESSÃO: usuário logado (gravado pelo login.js)
// ==========================================
const LOGIN_PAGE = '/modulos/login/login.html';

function obterUsuarioLogado() {
    try {
        return JSON.parse(sessionStorage.getItem('usuarioLogado'));
    } catch (e) {
        return null;
    }
}

const usuarioLogado = obterUsuarioLogado();

// Sem login -> guarda a página atual e manda para o login
if (!usuarioLogado || !usuarioLogado.id) {
    sessionStorage.setItem('returnURL', window.location.pathname + window.location.search);
    window.location.replace(LOGIN_PAGE);
}

// Mantido com o mesmo nome para não quebrar as outras páginas que já usam
const ID_USUARIO_LOGADO = usuarioLogado ? usuarioLogado.id : null;

function logout() {
    sessionStorage.removeItem('usuarioLogado');
    sessionStorage.removeItem('returnURL');
    window.location.replace(LOGIN_PAGE);
}

/*function mostrarAvisoServidor() {
    if (document.getElementById('aviso-servidor')) return;

    const aviso = document.createElement('div');
    aviso.id = 'aviso-servidor';
    aviso.setAttribute('role', 'alert');
    aviso.style.cssText = `
        background: #FFD60A; color: #111827; text-align: center;
        padding: 12px 16px; font-weight: 600; font-size: 0.95rem;
        border-bottom: 2px solid #000;
    `;
    aviso.innerHTML = `
        ⚠️ Esta página precisa do servidor. Abra o terminal na pasta
        <b>funcionalidade-sobre-nos</b>, rode <code>npm start</code> e acesse
        <b>http://localhost:3000/sobre-nos</b>
    `;
    document.body.prepend(aviso);
}*/

function carregarComponente(url, elementId, callback = null) {
    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error(`Erro ao carregar ${url}`);
            return response.text();
        })
        .then(html => {
            const elemento = document.getElementById(elementId);
            if (elemento) {
                elemento.innerHTML = html;
                if (callback) callback();
            }
        })
        .catch(error => {
            console.error(error);
            //mostrarAvisoServidor();
        });
}

function carregarRegras() {
    return new Promise(function (resolve, reject) {
        // se a página já carregou o regras.js, não carrega de novo
        if (typeof sincronizarUsuario === 'function') {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = '/assets/js/regras.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

function atualizarStreakHeader(streak) {
    const valor = document.getElementById('header-streak');
    const fogo = document.getElementById('header-fogo');
    if (valor) valor.textContent = streak;
    const zerado = Number(streak) === 0;
    if (fogo) fogo.classList.toggle('fogo-cinza', zerado);
    if (valor) valor.classList.toggle('streak-zerado', zerado);
}

async function preencherUsuarioHeader() {
    try {
        const resposta = await fetch(`/usuarios/${ID_USUARIO_LOGADO}`);
        if (!resposta.ok) throw new Error('Usuário não encontrado');
        let usuario = await resposta.json();

        try {
            await carregarRegras();
            usuario = await sincronizarUsuario(usuario, dataHojeBrasilia());
        } catch (erro) {
            console.error('Erro ao atualizar o streak:', erro);
        }

        atualizarStreakHeader(usuario.streak);
        document.getElementById('header-nome').textContent = usuario.nome_usuario;

        const avatar = document.getElementById('header-avatar');
        avatar.alt = `Avatar de ${usuario.nome_usuario}`;
        avatar.onerror = () => {
            avatar.onerror = null;
            avatar.src = '/assets/images/avatars/pfp1.png';
        };
        avatar.src = usuario.foto;

        // Avatar vira link para o perfil do usuário logado
        const link = document.createElement('a');
        link.href = '../visualizar_perfil/visualizar_perfil.html?id=' + ID_USUARIO_LOGADO;
        avatar.replaceWith(link);
        link.appendChild(avatar);
    } catch (erro) {
        console.error('Erro ao carregar usuário do header:', erro);
        //mostrarAvisoServidor();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (!ID_USUARIO_LOGADO) return; // já está sendo redirecionado ao login

    if (window.location.protocol === 'file:') {
        //mostrarAvisoServidor();
        return;
    }

    carregarComponente('../layout/header.html', 'main-header', () => {
        const caminho = window.location.pathname;
        let idLink = 'link-inicio';

        if (caminho.includes('/ranking-global')) idLink = 'link-ranking';
        else if (caminho.includes('/social')) idLink = 'link-social';
        else if (caminho.includes('/sobre-nos')) idLink = 'link-sobre';

        const linkAtivo = document.getElementById(idLink);
        if (linkAtivo) linkAtivo.classList.add('active');

        const btnLogout = document.getElementById('btn-logout');
        if (btnLogout) btnLogout.addEventListener('click', logout);

        preencherUsuarioHeader();
    });

    carregarComponente('../layout/footer.html', 'main-footer');
});
