//const API_URL = "http://localhost:3000"

const selecionarUsuario = document.getElementById("user")
const conquistas = document.getElementById("conquistas")
const descricao = document.getElementById("descricao")

function limparTela(){
    conquistas.innerHTML = ""
    esconderDescricao()
}
 
function esconderDescricao(){
    descricao.classList.add("d-none")
    descricao.textContent = ""
}

function mostrarDescricao(conquista, cartao){
    const jaSelecionada = cartao.classList.contains("selecionada")
    document.querySelectorAll(".conquista.selecionada").forEach(c => c.classList.remove("selecionada"))
 
    if(jaSelecionada){
        esconderDescricao()
        return
    }
 
    cartao.classList.add("selecionada")
    descricao.innerHTML =`${conquista.titulo} — ${conquista.descricao}`
    descricao.classList.remove("d-none")
}
 
function criarCartao(conquista){
    const cartao = document.createElement("div")
    cartao.className = "conquista"
 
    const img = document.createElement("img")
    img.src = conquista.icone
    img.alt = conquista.titulo
    img.className = "img-fluid"
 
    cartao.append(img)
    cartao.addEventListener("click", () => mostrarDescricao(conquista, cartao))
 
    return cartao
}
 
function exibirConquistas(usuario){
    limparTela()
 
    const obtidas = CONQUISTAS.filter(c => usuario[c.campo] === true)
 
    if (obtidas.length === 0) {
        const aviso = document.createElement("p")
        aviso.className = "fs-5 text-muted grid-aviso"
        aviso.textContent = "Este usuário ainda não desbloqueou nenhuma conquista."
        conquistas.appendChild(aviso)
        return
    }
 
    obtidas.forEach(c => conquistas.appendChild(criarCartao(c)))
}
const paramsConquista = new URLSearchParams(window.location.search);
const id = paramsConquista.get("id");
async function aoSelecionarUsuario(){
 
    if (id === "-1") {
        limparTela()
        return
    }

    //const resp = await fetch(`${API_URL}/usuarios/${id}`)
    const resp = await fetch(`/usuarios/${id}`)
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    const usuario = await resp.json()
    exibirConquistas(usuario)
}
aoSelecionarUsuario();