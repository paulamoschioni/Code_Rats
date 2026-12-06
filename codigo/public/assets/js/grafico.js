//objetivo: ter a lista de sessoes de estudos do usuario
//const idPadrao = 5;

//CORES FIXAS POR LINGUAGEM
const CORES = {
    Kotlin: '#7F52FF',
    PHP: '#2cb6cf',
    JavaScript: '#F7DF1E',
    Python: '#3776AB',
    Java: '#E76F00',
    C: '#cb26da',
    'C++': '#00599C',
    'C#': '#239120',
    'HTML/CSS': '#E34F26',
    TypeScript: '#3178C6',
    SQL: '#336791',
    Rust: '#B7410E',
    Swift: '#F05138',
    Go: '#00ADD8',
    Ruby: '#CC342D',
};
const COR_OUTRAS = '#9E9E9E';  // cinza, sempre
const COR_PADRAO = '#59e55b';  // linguagem que não está na lista

//FONTE DO GRÁFICO (nomes, eixo e tooltip) proporcional ao tamanho do gráfico
Chart.defaults.font.family = 'Arial, Helvetica, sans-serif';
Chart.defaults.font.size = 16;

//COR DE CADA LINGUAGEM
function obterCor(linguagem){
    if(linguagem === 'Outras'){
        return COR_OUTRAS;
    }
    return CORES[linguagem] || COR_PADRAO;
}

/*function obterIdUsuario(){
    const usuarioJSON = sessionStorage.getItem('usuarioCorrente');
    if(usuarioJSON){
        return JSON.parse(usuarioJSON).id;
    }
    return idPadrao;
}*/

//SOMAR MINUTOS
function somarMinutosPorLinguagem(sessoes){
    const totalMinutos = {};
    sessoes.forEach(sessao => {
        const linguagem = sessao.linguagem;
        if(!totalMinutos[linguagem]){
            totalMinutos[linguagem] = 0;
        }
        totalMinutos[linguagem] += sessao.duracao_minutos;
    });    
    return totalMinutos;
}

//ORDENAR DA MAIOR PARA A MENOR
function ordenarLinguagem(totalMinutos){
    return Object.entries(totalMinutos).sort((a, b) => b[1] - a[1]);
}


// LIMITAR A 5 LINGUAGENS
function limitarLinguagens(linguagensOrdenadas, limite){
    const principais = linguagensOrdenadas.slice(0,limite);
    const resto = linguagensOrdenadas.slice(limite);
    let minutosOutras = 0;
    resto.forEach(item => {
        minutosOutras += item[1];
    });
    if(minutosOutras > 0){
        principais.push(['Outras', minutosOutras]);
    }

    return principais;
}

//SOMAR TOTAL GERAL     
function somarTotalGeral(sessoes){
    let total = 0;
    sessoes.forEach(sessao => {
        total += Number(sessao.duracao_minutos);
    });
    return total;
}

//MOSTRAR MENSAGEM VAZIA
function mostrarMensagemVazia(){
    apagarGrafico();
    document.getElementById('totalHoras').textContent = '';
    const container = document.getElementById('graficoLinguagens');
    container.innerHTML = '<p>Nenhuma sessão registrada ainda </p>';
}

/*CARREGAR USUARIOS NO SELETOR - VERSÃO ANTIGA 
function carregarUsuarios(){
    const seletor = document.getElementById('seletorUsuario');
    fetch('http://localhost:3000/usuarios')
        .then(response => {
            if(!response.ok){
                throw new Error('Nao foi possivel carregar os usuários.');
            }
            return response.json();
        })
        .then(usuarios => {
            usuarios.forEach(usuario => {
                const opcao = document.createElement('option');
                opcao.value = usuario.id;
                opcao.textContent = usuario.nome_exibicao;
                seletor.appendChild(opcao);
            });
            //começa mostrando o usuário logado (ou o padrão)
            seletor.value = obterIdUsuario();
            carregarSessoes(seletor.value);
        })
        .catch(error => {
            console.error('Erro ao carregar usuários:', error);
        });

    seletor.addEventListener('change', () => {
        carregarSessoes(seletor.value);
    });
}*/
/*const seletor = document.getElementById('user');
seletor.addEventListener('change', () => {
        carregarSessoes(seletor.value);
    });*/
    const paramsGrafico = new URLSearchParams(window.location.search);
const idGrafico = paramsGrafico.get("id");
carregarSessoes(idGrafico);
//CARREGAR SESSOES ("todos" = sessões de todos os usuários)
function carregarSessoes(idUsuario){
    let url = '/sessoes_estudo';
    url += '?id_usuario=' + idUsuario;
        fetch(url)
        .then(response => {
            if(!response.ok){
                throw new Error('Nao foi possivel carregar as sessões.');
            }
            return response.json();
        })
        .then(sessoes =>{
            if(sessoes.length === 0){
                mostrarMensagemVazia();
                return;
            }

            const totalGeral = somarTotalGeral(sessoes);
            mostrarTotal(totalGeral);
            
            const totalMinutos = somarMinutosPorLinguagem(sessoes);
            const linguagensOrdenadas = ordenarLinguagem(totalMinutos);
                        const linguagensGrafico = limitarLinguagens(linguagensOrdenadas, 5);
            desenharGrafico(linguagensGrafico); 
        })
        .catch(error => {
            console.error('Erro ao carregar sessões:',error);
        });
}

/*document.addEventListener("DOMContentLoaded", () => {
    carregarUsuarios();
});*/

//MOSTRAR TOTAL
function mostrarTotal(minutos){
    const elemento = document.getElementById('totalHoras');
    elemento.textContent = 'Total estudado: ' + formatarTempo(minutos);
}

//MINUTOS → "3h05"
function formatarTempo(minutos){
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return horas + 'h' + String(resto).padStart(2, '0');
}

//GRÁFICO ATUAL (precisa ser destruído antes de desenhar outro)
let graficoAtual = null;

function apagarGrafico(){
    if(graficoAtual){
        graficoAtual.destroy();
        graficoAtual = null;
    }
}

//DESENHAR GRÁFICO
function desenharGrafico(linguagensGrafico){
    apagarGrafico();
    const container = document.getElementById('graficoLinguagens');
    container.innerHTML = '<canvas id="canvasLinguagens"></canvas>';
    const canvas = document.getElementById('canvasLinguagens');

    const nomes = linguagensGrafico.map(item => item[0]);
    const minutos = linguagensGrafico.map(item => item[1]);
    const horas = minutos.map(m => m/60);
    const cores = nomes.map(nome => obterCor(nome));

    graficoAtual = new Chart(canvas, {
        type: 'bar',
        data:{
            labels : nomes,
            datasets : [{
                data: horas,
                backgroundColor: cores,
                //barras mais grossas e com pontas arredondadas
                barPercentage: 0.95,
                categoryPercentage: 0.9,
                borderRadius: 12,
                borderSkipped: false
            }]
        },
        options: {
            indexAxis: 'y',
            //ocupa o tamanho do .container-grafico definido no css
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: contexto => formatarTempo(minutos[contexto.dataIndex])
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: { display: true, text: 'Horas'}
                }
            }
        }
    });
}