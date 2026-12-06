//const API = 'http://localhost:3000';
const paramsPerfil = new URLSearchParams(window.location.search);
const campoUser = paramsPerfil.get("id");
const btnConfig = document.querySelector('.config');
/*const selector = document.querySelector('#user');
async function renderUsers() {
    const resposta = await fetch(`${API}/usuarios`);
    const usuarios = await resposta.json();
    usuarios.forEach((user) => {
        const op = document.createElement('option');
        op.value = user.id;
        op.textContent = user.nome_usuario;
        selector.appendChild(op);
    })
}*/
const divLeft = document.querySelector('.infos');
const conteudo = document.querySelector('main');
const intro = document.querySelector('#intro');

const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
  window.location.replace("../../index.html");
}

const userAtual = dados ? JSON.parse(dados) : null;
async function renderPerfil() {
    /*const semUsuario = campoUser.value == 'none';
    conteudo.hidden = semUsuario;
    intro.hidden = !semUsuario;*/

    divLeft.innerHTML = '';
    btn.textContent = '';
    //if (semUsuario) return;

    //const resp = await fetch(`${API}/usuarios`);
    const resp = await fetch(`/usuarios`);
    const usuarios = await resp.json();
    const atual = usuarios.find(u => u.id == campoUser);
    console.log(atual.foto);
    btnConfig.href = `../config_perfil/index.html?id=${userAtual.id}`;
    divLeft.innerHTML = ``;
    const img = document.createElement('img');
    img.src = atual.foto;
    img.alt = 'foto de perfil';
    divLeft.appendChild(img);

    const nome = document.createElement('h1');
    nome.textContent = atual.nome_exibicao;
    divLeft.appendChild(nome);

    const user = document.createElement('p');
    user.textContent = atual.nome_usuario;
    divLeft.appendChild(user);

    const bio = document.createElement('p');
bio.textContent = atual.bio;
divLeft.appendChild(bio);

    btnOption(atual.id);
}

const btn = document.querySelector('.btn');
btn.addEventListener('click', () => {
    clickBtn(btn.textContent, campoUser);
});
async function buscarPedido(idA, idB) {
    //const resp = await fetch(`${API}/pedidos_amizade`);
    const resp = await fetch(`/pedidos_amizade`);
    const pedidos = await resp.json();
    return pedidos.find(p =>
        (p.id_remetente == idA && p.id_destinatario == idB) ||
        (p.id_remetente == idB && p.id_destinatario == idA) &&
        (p.status == 'pendente' || p.status == 'aceito')
    );
}
async function btnOption(idPerfil) {
    btn.innerHTML = '';
    if (idPerfil == userAtual.id) {
        btn.textContent = 'Editar perfil';
    }
    else {
        const pedido = await buscarPedido(userAtual.id, idPerfil);
        if (!pedido) {
            btn.textContent = 'Adicionar amizade';
        }
        else if (pedido.status == 'aceito') {
            btn.textContent = 'Remover amizade';
        }
        else if (pedido.status == 'pendente') {
            if (pedido.id_remetente == userAtual.id) {
                btn.textContent = 'Cancelar pedido de amizade';   // você enviou
            } else {
                btn.textContent = 'Aceitar pedido de amizade';    // você recebeu
            }
        }
        else {
            btn.textContent = 'Adicionar amizade';
        }
    }
}
async function clickBtn(op, idPerfil) {
    if (op == 'Editar perfil') {
        window.location.href = "../../modulos/config_perfil/index.html?id=" + userAtual.id;
    }
    else if(op == 'Cancelar pedido' || op == 'Remover amizade'){
        const pedido = await buscarPedido(campoUser, userAtual.id);
        //const resp = await fetch(`${API}/pedidos_amizade/${pedido.id}`, {method: 'DELETE'});
        const resp = await fetch(`/pedidos_amizade/${pedido.id}`, {method: 'DELETE'});
        if(resp.ok) btnOption(idPerfil);
    }
    else if(op == 'Aceitar pedido'){
        const pedido = await buscarPedido(campoUser, userAtual.id);
        //const resp = await fetch(`${API}/pedidos_amizade/${pedido.id}`, {
        const resp = await fetch(`/pedidos_amizade/${pedido.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'aceito' })
        });
        if(resp.ok) btnOption(idPerfil);
    }
    else if(op == 'Adicionar amizade'){
        //const request = await fetch(`${API}/pedidos_amizade`, {
        const request = await fetch(`/pedidos_amizade`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_remetente: userAtual.id,
                id_destinatario: Number(campoUser),
                status: 'pendente'
            })
        });
        if(request.ok) btnOption(idPerfil);
    }

}
/*function msgConfig(){
   alert('Esse botão direciona o usuário às configurações de perfil');
}
renderUsers();
const campoUser = document.querySelector('#user');
campoUser.addEventListener('change', renderPerfil);*/


//btnConfig.addEventListener('click',msgConfig);
renderPerfil();

/*Usuário de exemplo, na integração do site será verificado quem é o usuario atual
const userAtual = {
    "id": 1,
    "nome_usuario": "ana_debug",
    "nome_exibicao": "Ana Clara Ribeiro",
    "senha": "$2b$10$PLACEHOLDERseedHASHnaoUsarEmProducaoXXXXXXXXXXXXXXXXXXXXX",
    "foto": "/assets/images/avatars/pfp1.png",
    "streak": 33,
    "streak_ativo": true,
    "total_horas_programadas": 94.75,
    "horas_temporada": 30.75,
    "data_cadastro": "2026-08-05",
    "bio": "Dev Android em formação. Kotlin é meu idioma favorito e debugar é meu esporte. Bora manter o streak!",
    "github": "https://github.com/ana-debug",
    "localizacao": "Belo Horizonte, MG",
    "linguagens_interesse": [
        "Outras",
        "Java"
    ],
    "posts_primeiro": true,
    "posts_dez": true,
    "posts_tres_dia": false,
    "streak_sete": true,
    "streak_trinta": true,
    "horas_dez": true,
    "horas_vintecinco": true,
    "horas_cinquenta": true
}*/