//const API = 'http://localhost:3000';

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
const dados = sessionStorage.getItem("usuarioLogado");

if (dados === null) {
  window.location.replace("../../index.html");
}

const usuario = dados ? JSON.parse(dados) : null;
let CAMPO_USUARIO = usuario ? usuario.id : null;
async function filterUser() {
    //const respMembros = await fetch(`${API}/membros_grupo`);
    const respMembros = await fetch(`/membros_grupo`);
    const membros_grupos = await respMembros.json();
    const filtroGrupos = membros_grupos.filter((membros) => { return membros.id_usuario == CAMPO_USUARIO; });
    if (filtroGrupos.length == 0) {
        group.innerHTML = '<p>Você ainda não participa de nenhum grupo.</p>';
        group.style.borderBottom = 'solid black 2px';
    } else {
        group.style.borderBottom = '0';
        renderGroupsbyUser(filtroGrupos);
    }

    //const respPedidos = await fetch(`${API}/pedidos_amizade`)
    const respPedidos = await fetch(`/pedidos_amizade`);
    const pedidos = await respPedidos.json();
    const filtroAmigos = pedidos.filter(a => { return (a.id_destinatario == CAMPO_USUARIO || a.id_remetente == CAMPO_USUARIO) && a.status == 'aceito'; });
    if (filtroAmigos.length == 0) friends.innerHTML = `<p>Você ainda não aceitou ou não recebeu nenhum pedidos de amizade</p>`;
    else renderFriendsbyUser(filtroAmigos);

    const filtroPedidos = pedidos.filter(p => { 
        return p.status == 'pendente' && p.id_destinatario == CAMPO_USUARIO});
        if (filtroPedidos.length == 0) {
        listaPedidos.innerHTML = `<p>Nenhum pedido de amizade pendente</p>`;
        listaPedidos.style.padding = '2%';
    }
    else renderPedidosbyUser(filtroPedidos);
}

const group = document.getElementById(`grupos`);
async function renderGroupsbyUser(filtro) {
    //const respGrupos = await fetch(`${API}/grupos`);
    const respGrupos = await fetch(`/grupos`);
    const dadosGrupo = await respGrupos.json();
    const render = filtro.map(m => dadosGrupo.find(g => g.id == m.id_grupo));

    //const respLider = await fetch(`${API}/usuarios`);
    const respLider = await fetch(`/usuarios`);
    const dadosLider = await respLider.json();
    group.innerHTML = '';
    render.forEach(r => {
        const findLider = dadosLider.find(u => u.id == r.id_lider);
        const grupo = document.createElement('div');
        grupo.classList.add('cada-grupo');
        const nomeGrupo = document.createElement('a');
        nomeGrupo.textContent = r.nome;
        nomeGrupo.href = `../../modulos/ranking_grupo/rankingG.html?id=${r.id}`;
        grupo.appendChild(nomeGrupo);
        const nomeLider = document.createElement('a');
        nomeLider.textContent = findLider.nome_usuario;
        nomeLider.href = '#';
        const lider = document.createElement('p');
        lider.textContent = 'Liderança: ';
        lider.appendChild(nomeLider);
        grupo.appendChild(lider);
        group.appendChild(grupo);
    })
}

const friends = document.getElementById(`amigos`);
async function renderFriendsbyUser(filtro) {
    //const respAmigos = await fetch(`${API}/usuarios`);
    const respAmigos = await fetch(`/usuarios`);
    const dadosAmigos = await respAmigos.json();
    const render = filtro.map(m => {
        const idAmigo = (m.id_remetente == CAMPO_USUARIO ? m.id_destinatario : m.id_remetente);
        return dadosAmigos.find(a => a.id == idAmigo);
    });
    friends.innerHTML = '';
    render.forEach(r => {
        const amigo = document.createElement('div');
        amigo.classList.add('cada-amigo');
        /*const foto = document.createElement('img');
        foto.src = r.foto;
        amigo.appendChild(foto);*/
        const nomeAmigo = document.createElement('a');
        nomeAmigo.textContent = r.nome_usuario;
        nomeAmigo.href = `../../modulos/visualizar_perfil/visualizar_perfil.html?id=${r.id}`;
        amigo.appendChild(nomeAmigo);
        friends.appendChild(amigo);
    })
}

async function isMember(group) {
    //const respMembros = await fetch(`${API}/membros_grupo`);
    const respMembros = await fetch(`/membros_grupo`);
    const membros_grupos = await respMembros.json();
    const busca = membros_grupos.find(g => g.id_usuario == CAMPO_USUARIO && g.id_grupo == group.id);
    return busca;
}
function dataParaJson(data) {
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${data.getFullYear()}-${mes}-${dia}`;
}
async function searchGroup(id) {
    //const respBusca = await fetch(`${API}/grupos`);
    const respBusca = await fetch(`/grupos`);
    const busca = await respBusca.json();
    const resp = busca.find(b => b.id == id);
    if (resp == undefined) {
        modalGrupo.textContent = `Grupo não existe. Tente novamente`;
        modalGrupo.style.color = 'red';
    }
    else if (await isMember(resp) != undefined) {
        modalGrupo.textContent = 'Você já é membro desse grupo';
        modalGrupo.style.color = 'green';
    }
    else {
        modalGrupo.textContent = `Você será redirecionado para o grupo`;
        modalGrupo.style.color = 'green';
        //await fetch(`${API}/membros_grupo`, {
        await fetch(`/membros_grupo`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_grupo: id,
                id_usuario: CAMPO_USUARIO,
                data_entrada: dataParaJson(new Date()),
                horas_programadas: 0
            })
        });
        window.location.href = '../ranking_grupo/rankingG.html?id=' + id;
    }
}

async function isFriend(user) {
    //const respPedidos = await fetch(`${API}/pedidos_amizade`)
    const respPedidos = await fetch(`/pedidos_amizade`)
    const pedidos = await respPedidos.json();
    const busca = pedidos.find(a => { return ((a.id_destinatario == CAMPO_USUARIO && a.id_remetente == user.id)||(a.id_remetente == CAMPO_USUARIO && a.id_destinatario == user.id)) && a.status == 'aceito'; });
    return busca;
}
async function isPendente(user){
    //const respPedidos = await fetch(`${API}/pedidos_amizade`)
    const respPedidos = await fetch(`/pedidos_amizade`)
    const pedidos = await respPedidos.json();
    const busca = pedidos.find(a => { return ((a.id_destinatario == CAMPO_USUARIO && a.id_remetente == user.id)||(a.id_remetente == CAMPO_USUARIO && a.id_destinatario == user.id)) && a.status == 'pendente'; });
    console.log(busca);
    return busca;
}
async function searchFriend(user) {
    //const respBusca = await fetch(`${API}/usuarios`);
    const respBusca = await fetch(`/usuarios`);
    const busca = await respBusca.json();
    const resp = busca.find(b => b.nome_usuario == user);
    if (resp == undefined) {
        modalAmigo.textContent = `Usuário não existe. Tente novamente`;
        modalAmigo.style.color = 'red';
    }
    else if (await isFriend(resp) == undefined && await isPendente(resp) == undefined) {
        //const request = await fetch(`${API}/pedidos_amizade`, {
        const request = await fetch(`/pedidos_amizade`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id_remetente: Number(CAMPO_USUARIO),
                id_destinatario: resp.id,
                status: 'pendente'
            })
        });
        if(request.ok) filterUser();

        modalAmigo.textContent = `Pedido de amizade enviado`;
        modalAmigo.style.color = 'green';
    }
    else if (await isPendente(resp) != undefined){
        modalAmigo.textContent = 'Já existe um pedido para essa amizade';
        modalAmigo.style.color = 'green';
    }
    else{
        modalAmigo.textContent = `Esse usuário já pertence à sua lista de amigos`;
        modalAmigo.style.color = 'green';
    }
}

async function renderPedidosbyUser(pedidos) {
    //const respRemetente = await fetch(`${API}/usuarios`);
    const respRemetente = await fetch(`/usuarios`);
    const dadosRemetente = await respRemetente.json();
    const render = pedidos.map(m => dadosRemetente.find(a => a.id == m.id_remetente));
    console.log(pedidos);
    console.log(render);
    listaPedidos.innerHTML = '';
    listaPedidos.style.padding = '0';
    render.forEach(r => {
        const pedido = document.createElement('div');
        pedido.classList.add('cada-pedido');
        /*const foto = document.createElement('img');
        foto.src = r.foto;
        pedido.appendChild(foto);*/
        const nomeRemetente = document.createElement('a');
        nomeRemetente.textContent = r.nome_usuario;
        nomeRemetente.href = `../../modulos/visualizar_perfil/visualizar_perfil.html?id=${r.id}`;
        pedido.appendChild(nomeRemetente);
        const btnAccept = document.createElement('button');
        btnAccept.textContent = 'Aceitar';
        btnAccept.addEventListener('click', () => { addFriend(r, pedidos); });
        pedido.appendChild(btnAccept);
        const btnRecusar = document.createElement('button');
        btnRecusar.textContent = 'Recusar';
        btnRecusar.addEventListener('click', () => { recusarAmigo(r, pedidos); });
        pedido.appendChild(btnRecusar);
        listaPedidos.appendChild(pedido);
    });
}

async function addFriend(remetente, pedidos) {
    const pedido = pedidos.find(p =>
        p.id_remetente == remetente.id &&
        p.id_destinatario == CAMPO_USUARIO &&
        p.status == 'pendente'
    );
    //const respAdiciona = await fetch(`${API}/pedidos_amizade/${pedido.id}`, {
    const respAdiciona = await fetch(`/pedidos_amizade/${pedido.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'aceito' })
    });
    if (respAdiciona.ok) filterUser();
}

async function recusarAmigo(remetente, pedidos) {
    const pedido = pedidos.find(p =>
        p.id_remetente == remetente.id &&
        p.id_destinatario == CAMPO_USUARIO &&
        p.status == 'pendente'
    );
    //const respRecusa = await fetch(`${API}/pedidos_amizade/${pedido.id}`, { method: 'DELETE' });
    const respRecusa = await fetch(`/pedidos_amizade/${pedido.id}`, { method: 'DELETE' });
    if (respRecusa.ok) filterUser();
}

/*renderUsers();
const campoUser = document.querySelector('#user');
campoUser.addEventListener('change', filterUser);*/

const modalGrupo = document.getElementById('modal-text');
const campoIdGrupo = document.querySelector('#inputGrupo');
const btnExternoGrupo = document.querySelector('#btnExternoGrupo');
btnExternoGrupo.addEventListener('click', () => {
    modalGrupo.innerHTML = '';
    campoIdGrupo.value = '';
})
const btnEntrar = document.querySelector('#btnEntrar');
btnEntrar.addEventListener('click', () => {
    if (campoIdGrupo.value == '') {
        modalGrupo.textContent = 'Digite um ID de grupo válido';
        modalGrupo.style.color = 'red';
    }
    /*else if (campoUser.value == 'none') {
        modalGrupo.textContent = 'Selecione um usuário primeiro';
        modalGrupo.style.color = 'red';
    }*/
    else searchGroup(campoIdGrupo.value);
});

const modalAmigo = document.getElementById('amigoText');
const campoNomeAmigo = document.querySelector('#inputAmigo');
const btnExternoAmigo = document.querySelector('#btnExternoAmigo');
btnExternoAmigo.addEventListener('click', () => {
    modalAmigo.innerHTML = '';
    campoNomeAmigo.value = '';
})
const btnProcurar = document.querySelector('#btnProcurar');
btnProcurar.addEventListener('click', () => {
    if (!CAMPO_USUARIO) {
        modalAmigo.textContent = 'Faça login primeiro';
        modalAmigo.style.color = 'red';
        return;
    }
    else if (campoNomeAmigo.value == '') {
        modalAmigo.textContent = 'Digite um nome de usuário válido';
        modalAmigo.style.color = 'red';
    }
    else searchFriend(campoNomeAmigo.value);
});

const listaPedidos = document.getElementById('pedidos');
filterUser();
