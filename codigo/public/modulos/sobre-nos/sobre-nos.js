document.addEventListener('DOMContentLoaded', () => {
    const carrosselEl = document.getElementById('integrantesCarousel');
    const container = document.getElementById('carousel-container');
    const contador = document.getElementById('contador-integrantes');

    // EVENTO 1: setas do teclado trocam o slide
    document.addEventListener('keydown', (e) => {
        const carrossel = bootstrap.Carousel.getOrCreateInstance(carrosselEl);
        if (e.key === 'ArrowLeft') carrossel.prev();
        if (e.key === 'ArrowRight') carrossel.next();
    });

    // EVENTO 2: ao terminar a troca de slide, atualiza o contador
    function atualizarContador(indice) {
        const total = carrosselEl.querySelectorAll('.carousel-item').length;
        contador.textContent = `${indice + 1} / ${total}`;
    }

    carrosselEl.addEventListener('slid.bs.carousel', (e) => {
        atualizarContador(e.to);
        container.querySelectorAll('.avatar-ampliado')
            .forEach(img => img.classList.remove('avatar-ampliado'));
    });

    // EVENTO 3: clique no avatar amplia ou reduz a foto
    container.addEventListener('click', (e) => {
        const avatar = e.target.closest('.avatar-placeholder');
        if (avatar) avatar.classList.toggle('avatar-ampliado');
    });

    // EVENTO 4: ao sair da aba, o título muda; ao voltar, é restaurado
    const tituloOriginal = document.title;

    document.addEventListener('visibilitychange', () => {
        document.title = document.hidden ? '🐀 Volte pro CodeRats!' : tituloOriginal;
    });

    atualizarContador(0);
});