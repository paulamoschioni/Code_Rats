//const API_URL = "http://localhost:3000"

const selecionarUsuario = document.getElementById("usuario")
const fogo = document.getElementById("fogo")
const dias = document.getElementById("dias")
const botaoPost = document.getElementById("post")
const botaoDia = document.getElementById("prox")
const botaoHoje = document.getElementById("hoje")
const textoData = document.getElementById("data-simulada")

// a data de "hoje" desta página é simulada: o botão "Passar dia" soma 1 dia nela
let dataSimulada = dataHojeBrasilia()

function mostrarData(){
    const partes = dataSimulada.split("-")
    textoData.textContent = "Hoje (simulado): " + partes[2] + "/" + partes[1] + "/" + partes[0]
}

async function carregarUsuarios(){
    //const resp = await fetch(`${API_URL}/usuarios`)
    const resp = await fetch(`/usuarios`);
    const usuarios = await resp.json()
    usuarios.forEach(u => {
        const opcao = document.createElement("option")
        opcao.value = u.id
        opcao.textContent = u.nome_usuario
        selecionarUsuario.appendChild(opcao)
    })
}

async function carregarStreak(id){
    if(id != -1){
        //const resp = await fetch(`${API_URL}/usuarios/${id}`)
        const resp = await fetch(`/usuarios/${id}`);
        let usuarioSelecionado = await resp.json()
        usuarioSelecionado = await sincronizarUsuario(usuarioSelecionado, dataSimulada)

        dias.textContent = usuarioSelecionado.streak
        if(usuarioSelecionado.streak_ativo) fogo.classList.add("aceso")
        else fogo.classList.remove("aceso")
    }
    else{
        dias.textContent = 0
        fogo.classList.remove("aceso")
    }
}

carregarUsuarios()
mostrarData()
selecionarUsuario.addEventListener("change", () => {carregarStreak(selecionarUsuario.value)})

botaoPost.addEventListener("click", async () => {
    const id = selecionarUsuario.value
    if (id == -1) return

    const resultado = await registrarPost(id, dataSimulada)
    await carregarStreak(id)

    const aviso = mensagemConquistas(resultado.novasConquistas)
    if(aviso != "") alert(aviso)
})

botaoDia.addEventListener("click", async () => {
    dataSimulada = somarDias(dataSimulada, 1)
    mostrarData()

    await sincronizarTodos(dataSimulada)
    await carregarStreak(selecionarUsuario.value)
})

botaoHoje.addEventListener("click", async () => {
    dataSimulada = dataHojeBrasilia()
    mostrarData()
    await carregarStreak(selecionarUsuario.value)
})
