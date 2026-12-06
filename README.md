# CodeRats - Plataforma de apoio e motivação ao estudo de programação

## Informações gerais

* **Disciplina:** TI II
* **Ano/Semestre:** 2026/2

## Alunos integrantes da equipe

* Paula Moschioni Infante Vieira
* Laura Morgado Ferreira
* Luana Vieira Sá Dantas
* Luisa Antonella Delfino Reis
* Matheus Nassif Salles Campolina
* Matheus Silveira Dornas Oliveira


## Resumo

O projeto CodeRats nasceu a partir da constatação, feita pela equipe, de que estudantes de cursos de TI enfrentam falta de interesse e estímulo para estudar e programar em sua rotina diária. A proposta é uma plataforma web que ajuda esses estudantes a manter constância nos estudos, permitindo registrar sessões de estudo e conquistas, visualizar o próprio progresso de forma clara e se conectar com uma comunidade de colegas, sem transformar a experiência em uma competição individual agressiva.

O projeto passou pelas fases de *Discovery* e *Design* (*Design Thinking*), com pesquisas de campo, Matriz CSD, mapa de stakeholders, personas, proposta de valor, histórias de usuário e requisitos de software, e foi implementado como uma aplicação web funcional.

## Problema

Falta de interesse/estímulo para estudar e programar vista na rotina de graduandos da área de TI e de aspirantes à programação, uma vez que estão desmotivados e desconcentrados.

## Solução proposta

O projeto é uma **aplicação web (plataforma)** de acompanhamento de estudos, com componentes de gamificação. Com base nos requisitos funcionais levantados, a solução deve permitir, entre outros pontos:

* Cadastro/login de usuário
* Registro de sessões diárias de estudo/programação (data, duração, projeto associado)
* Tela de progresso com gráficos/indicadores de evolução ao longo do tempo
* Registro de conquistas pontuais (bug corrigido, compilação sem erro, funcionalidade concluída)
* Feed com atividades e conquistas de outros usuários da comunidade com reações públicas
* Cadastro e organização de múltiplos projetos pessoais
* Acompanhamento de sequência de dias consecutivos de estudo (streak)
* Ranking cooperativo entre usuários/grupos, sem expor desempenho individual de forma agressiva
* Busca e visualização do perfil de outros usuários da plataforma

## Arquitetura da solução

O processo de desenvolvimento utilizará HTML, CSS e JavaScript, além de componentes Bootstrap. O projeto final será publicado em um ambiente acessível publicamente na internet (provavelmente GitHub Pages), sendo responsivo para uso em celular. 

## Tecnologias utilizadas

* **Linguagens:** HTML, CSS, JavaScript
* **Frameworks/Bibliotecas:** Bootstrap
* **Armazenamento de Dados/API:** JSON Server
* **Ferramentas de Desenvolvimento e Design:** Git, GitHub Pages, VS Code, Miro, Figma

## Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
cd codigo
npm install
npm start
```

Depois, acesse `http://localhost:3000` no navegador.

## Documentação

* [Documentação completa do projeto](docs/README.md)
* [Vídeo de apresentação](https://youtu.be/JrrsWN8La54)
* [Apresentação em PDF](docs/files/apresentacaoCodeRats.pdf)
