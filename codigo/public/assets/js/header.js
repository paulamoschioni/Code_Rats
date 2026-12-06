// Carrega o header padrão (modulos/header.html) dentro de <div id="header-padrao"></div>.
// Basta incluir este script na página: <script src="/assets/js/header.js"></script>

(function () {
    // Adiciona o CSS do header automaticamente
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/assets/css/header.css';
    document.head.appendChild(css);

    function carregarHeader() {
        const container = document.getElementById('header-padrao');
        if (!container) {
            console.warn('header.js: coloque <div id="header-padrao"></div> na página.');
            return;
        }

        fetch('/modulos/header.html')
            .then(resposta => resposta.text())
            .then(html => {
                container.innerHTML = html;
                marcarLinkAtivo(container);
            })
            .catch(erro => console.error('Erro ao carregar o header:', erro));
    }

    // Destaca o link da página em que o usuário está
    function marcarLinkAtivo(container) {
        const paginaAtual = window.location.pathname;
        container.querySelectorAll('.cr-header-nav a').forEach(link => {
            const pastaDoLink = link.getAttribute('href').replace(/[^/]*$/, '');
            if (paginaAtual === link.getAttribute('href') ||
                (pastaDoLink !== '/' && paginaAtual.startsWith(pastaDoLink))) {
                link.classList.add('ativo');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', carregarHeader);
    } else {
        carregarHeader();
    }
})();
