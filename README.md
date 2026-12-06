<p align="center">
  <img src="docs/images/banner.png" alt="CodeRats: constância nos estudos de programação" width="100%">
</p>

<p align="center">
  <a href="https://coderats-pucminas.onrender.com"><img src="https://img.shields.io/badge/▶_Acessar_o_site-00FFFF?style=for-the-badge&logoColor=111827&labelColor=111827" alt="Acessar o site"></a>
  <a href="https://youtu.be/JrrsWN8La54"><img src="https://img.shields.io/badge/Vídeo-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Vídeo"></a>
  <a href="docs/README.md"><img src="https://img.shields.io/badge/Documentação-111827?style=for-the-badge&logo=readthedocs&logoColor=00FFFF" alt="Documentação"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap">
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/JSON_Server-000000?style=flat-square&logo=json&logoColor=white" alt="JSON Server">
  <img src="https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black" alt="Render">
</p>

<p align="center">
  <b>Plataforma web gamificada que ajuda estudantes de TI a manter constância nos estudos de programação.</b><br>
  Projeto da disciplina Trabalho Interdisciplinar II · Ciência da Computação · PUC Minas · 2026/2
</p>

---

## 🐀 Sobre o projeto

Estudantes de TI e quem está começando a programar sentem falta de estímulo para estudar todos os dias. O **CodeRats** transforma essa rotina em algo visível e recompensador. Você registra suas sessões de estudo, acompanha sua evolução, desbloqueia conquistas e estuda junto com amigos e grupos, sem que a experiência vire uma competição individual agressiva.

O projeto passou pelas fases de *Discovery* e *Design* (*Design Thinking*): pesquisa de campo com entrevistas, Matriz CSD, mapa de stakeholders, personas, proposta de valor, histórias de usuário e requisitos. Depois disso, foi implementado e publicado como aplicação web.

##  Funcionalidades

| | Funcionalidade | O que faz |
|:-:|---|---|
| 🔐 | **Cadastro e login** | Criação de conta e acesso à plataforma |
| ⏱️ | **Sessões de estudo** | Registro de data, duração e projeto de cada sessão, com histórico |
| 📈 | **Progresso** | Gráficos de evolução ao longo do tempo |
| 🔥 | **Streak** | Sequência de dias consecutivos de estudo |
| 🏆 | **Conquistas** | Medalhas por horas estudadas, streaks e participação na comunidade |
| 👥 | **Amigos e grupos** | Pedidos de amizade, criação e configuração de grupos |
| 🥇 | **Rankings** | Ranking global e ranking cooperativo dentro de cada grupo |
| 💬 | **Reações** | Reações às atividades e conquistas de outros usuários |
| 👤 | **Perfil** | Edição do próprio perfil e visualização do perfil de outros usuários |

## Telas

<table>
  <tr>
    <td width="50%"><img src="docs/images/funcionalidades/sessoes.png" alt="Sessões de estudo"><p align="center"><b>Sessões de estudo</b></p></td>
    <td width="50%"><img src="docs/images/funcionalidades/perfil.png" alt="Perfil"><p align="center"><b>Perfil</b></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/funcionalidades/ranking.png" alt="Ranking"><p align="center"><b>Ranking</b></p></td>
    <td width="50%"><img src="docs/images/funcionalidades/social.png" alt="Social"><p align="center"><b>Social</b></p></td>
  </tr>
</table>

<details>
<summary><b>Ver mais telas</b></summary>
<br>

| Cadastro | Grupo | Configurações de perfil |
|:-:|:-:|:-:|
| <img src="docs/images/funcionalidades/cadastro.png" alt="Cadastro"> | <img src="docs/images/funcionalidades/grupo.png" alt="Grupo"> | <img src="docs/images/funcionalidades/configperfil.png" alt="Configurações de perfil"> |

| Pedidos de amizade | Conquistas | Reações |
|:-:|:-:|:-:|
| <img src="docs/images/funcionalidades/pedidos.png" alt="Pedidos de amizade"> | <img src="docs/images/funcionalidades/conquistas.png" alt="Conquistas" height="220"> | <img src="docs/images/funcionalidades/reacoes.png" alt="Reações" height="220"> |

</details>

##  Como executar

**Online:** acesse [coderats-pucminas.onrender.com](https://coderats-pucminas.onrender.com).

**Localmente** (é preciso ter o [Node.js](https://nodejs.org/) 18 ou superior):

```bash
git clone https://github.com/paulamoschioni/Code_Rats.git
cd Code_Rats/codigo
npm install
npm start
```

Depois, abra `http://localhost:3000` no navegador.

> Os dados do banco (`codigo/db/db.json`) são fictícios e servem apenas para demonstração.

##  Estrutura do repositório

```plaintext
Code_Rats/
├── codigo/          # aplicação (front-end + JSON Server)
│   ├── db/          # banco de dados JSON
│   └── public/      # site: páginas, estilos, scripts e imagens
└── docs/            # documentação, imagens e apresentação
```

Mais detalhes sobre o código estão em [codigo/README.md](codigo/README.md).

##  Documentação

- 📄 [Documentação completa](docs/README.md): contexto, personas, requisitos, wireframes, metodologia e estruturas de dados
- 🎬 [Vídeo de apresentação](https://youtu.be/JrrsWN8La54)
- 📑 [Slides da apresentação (PDF)](docs/files/apresentacaoCodeRats.pdf)

## 👩‍💻 Equipe

<table align="center">
  <tr>
    <td align="center"><img src="docs/images/equipe/paula.png" width="110" alt="Paula"><br><sub><b>Paula Moschioni<br>Infante Vieira</b></sub></td>
    <td align="center"><img src="docs/images/equipe/laura.png" width="110" alt="Laura"><br><sub><b>Laura Morgado<br>Ferreira</b></sub></td>
    <td align="center"><img src="docs/images/equipe/luana.png" width="110" alt="Luana"><br><sub><b>Luana Vieira<br>Sá Dantas</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/equipe/luisa.png" width="110" alt="Luisa"><br><sub><b>Luisa Antonella<br>Delfino Reis</b></sub></td>
    <td align="center"><img src="docs/images/equipe/matheus-nassif.png" width="110" alt="Matheus Nassif"><br><sub><b>Matheus Nassif<br>Salles Campolina</b></sub></td>
    <td align="center"><img src="docs/images/equipe/matheus-dornas.png" width="110" alt="Matheus Dornas"><br><sub><b>Matheus Silveira<br>Dornas Oliveira</b></sub></td>
  </tr>
</table>

**Professores:** Hayala Nepomuceno Curto · João Paulo Carneiro Aramuni · Rommel Vieira Carneiro

##  Licença

Distribuído sob a licença [Creative Commons Attribution 4.0](LICENSE).

<p align="center">
  <sub>Feito com 🧀 e muito café pela equipe CodeRats · PUC Minas · 2026</sub>
</p>
