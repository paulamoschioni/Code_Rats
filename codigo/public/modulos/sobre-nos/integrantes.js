const integrantes = [
    {
        nome: "Laura Morgado Ferreira",
        avatar: "/assets/images/integrantes/laura.jpeg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/laura-morgado-/",
        github: "https://github.com/laura-morgado"
    },
    {
        nome: "Luana Vieira Sá Dantas",
        avatar: "/assets/images/integrantes/luana.jpeg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/luanavdantas/",
        github: "https://github.com/luanavdantas"
    },
    {
        nome: "Luisa Antonella Delfino Reis",
        avatar: "/assets/images/integrantes/luisa.jpeg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/luisa-reis-373270316/",
        github: "https://github.com/LuisaDReis"
    },
    {
        nome: "Matheus Nassif Salles Campolina",
        avatar: "/assets/images/integrantes/matheus-nassif.jpg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/matheus-nassif-salles-campolina/",
        github: "https://github.com/nassif-matheus"
    },
    {
        nome: "Matheus Silveira Dornas Oliveira",
        avatar: "/assets/images/integrantes/matheus-dornas.jpeg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/matheus-dornas/",
        github: "https://github.com/MatheusDornas"
    },
    {
        nome: "Paula Moschioni Infante Vieira",
        avatar: "/assets/images/integrantes/paula.jpeg",
        posicaoAvatar: "",
        linkedin: "https://www.linkedin.com/in/paulamoschioni/",
        github: "https://github.com/paulamoschioni"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("carousel-container");
    if (!container) return;

    container.innerHTML = integrantes.map((integrante, index) => {
        const activeClass = index === 0 ? "active" : "";

        return `
            <div class="carousel-item ${activeClass}">
                <div class="py-4">
                    <img src="${integrante.avatar}" alt="Foto de ${integrante.nome}" class="avatar-placeholder mb-4" style="object-position: ${integrante.posicaoFoto || 'center top'};">
                    <h3 class="fw-bold mb-4">${integrante.nome}</h3>
                    <div class="d-flex justify-content-center gap-3">
                        <a href="${integrante.linkedin}" target="_blank" class="social-btn">
                            <i class="bi bi-linkedin me-2"></i>LinkedIn
                        </a>
                        <a href="${integrante.github}" target="_blank" class="social-btn">
                            <i class="bi bi-github me-2"></i>GitHub
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join("");
});
