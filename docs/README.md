# Introdução

Informações básicas do projeto.

* **Projeto:** CodeRats - Plataforma de apoio e motivação ao estudo de programação
* **Repositório GitHub:** [plu-cc-2026-2-ti2-4354100-group-8](https://github.com/ICEI-PUC-Minas-CC-TI/plu-cc-2026-2-ti2-4354100-plu-cc-2026-2-ti2-4354100-group-8.git)
* **Membros da equipe:**

  * [Laura Morgado](https://github.com/laura-morgado) 
  * [Luana Dantas](https://github.com/luanavdantas) 
  * [Luisa Reis](https://github.com/LuisaDReis) 
  * [Matheus Nassif](https://github.com/nassif-matheus)
  * [Matheus Silveira](https://github.com/MatheusDornas)
  * [Paula Moschioni](https://github.com/paulamoschioni)

Este documento acompanha a evolução do projeto ao longo das duas fases da disciplina: primeiro a fase de **Estratégia**, guiada pelo *Design Thinking*, em que entendemos o problema e projetamos a solução; depois a fase de **Implementação**, guiada pelo Scrum, em que construímos a aplicação ao longo de três sprints.

[Template de Design Thinking (Miro)](https://miro.com/app/board/uXjVHxgPeGU=/?share_link_id=406758189851)

## Sumário

1. [Contexto](#contexto)
   * [Problema](#problema) · [Objetivos](#objetivos) · [Justificativa](#justificativa) · [Público-Alvo](#público-alvo)
2. [Product Discovery](#product-discovery)
   * [Mapa de Stakeholders](#mapa-de-stakeholders) · [Matriz CSD](#matriz-csd) · [Pesquisa de Campo](#pesquisa-de-campo) · [Personas](#personas)
3. [Product Design](#product-design)
   * [Proposta de Valor](#proposta-de-valor) · [Histórias de Usuários](#histórias-de-usuários) · [Requisitos](#requisitos) · [User Story Map e Definição do MVP](#user-story-map-e-definição-do-mvp) · [Projeto de Interface](#projeto-de-interface)
4. [Metodologia](#metodologia)
   * [Ferramentas](#ferramentas) · [Gerenciamento do Projeto](#gerenciamento-do-projeto)
5. [Solução Implementada](#solução-implementada)
   * [Vídeo do Projeto](#vídeo-do-projeto) · [Funcionalidades](#funcionalidades) · [Minimundo](#minimundo) · [Estruturas de Dados](#estruturas-de-dados) · [Módulos e APIs](#módulos-e-apis)
6. [Referências](#referências)

---

# Contexto

## Problema
Falta de interesse/estímulo para estudar e fazer códigos.
 
**Quem sofre esse problema:** estudantes de cursos de TI e programadores da área.
 
**Quando e onde esse problema acontece:** na rotina diária dessas pessoas, que sofrem pela falta de motivação e dificuldades de concentração nos conteúdos.

## Objetivos
**Objetivo geral:** desenvolver uma plataforma web que ajude estudantes e profissionais de TI a manterem constância nos estudos de programação.
 
**Objetivos específicos:**
 
1. Permitir que o usuário registre suas sessões de estudo e conquistas técnicas, tornando visível sua evolução ao longo do tempo.
2. Oferecer mecanismos de organização de projetos e metas de estudo que ajudem o usuário a priorizar o que estudar.
3. Criar um espaço de interação entre usuários da plataforma que fortaleça o senso de comunidade, sem incentivar competição individual agressiva.

## Justificativa
A pesquisa qualitativa realizada com estudantes de tecnologia indicou que a maioria enfrenta dificuldade em manter um ritmo constante de estudo e considera o ritmo da área de TI extremamente complicado de balancear com outras atividades. Plataformas com estilo competitivo e ranking (como Codeforces, LeetCode e AtCoder) e apps de acompanhamento de hábitos (como GymRats) mostraram-se referências de estímulo à constância entre os entrevistados, o que motivou a proposta de uma solução voltada especificamente à rotina de quem programa no dia a dia.
 
O projeto está alinhado a dois Objetivos de Desenvolvimento Sustentável (ODS) da ONU:
 
* ODS 4 — Educação de Qualidade
* ODS 9 — Indústria, Inovação e Infraestrutura

## Público-Alvo
Definido a partir do Mapa de Stakeholders (ver seção seguinte):
 
* **Principal:** pessoas que programam no dia a dia — universitários, profissionais e amadores da área de TI.
* **Secundário:** estudantes de instituições como PUC Minas, UFMG, CEFET-MG e Cotemig, além de alunos de cursos técnicos.

---

# Product Discovery

Nesta etapa, aprofundamos a compreensão do problema escolhido a partir da perspectiva de quem o vivencia. O grupo levanta evidências de campo — não suposições — e as converte em artefatos que sustentam as decisões de produto tomadas na etapa de *Product Design*.
Definido a partir do Mapa de Stakeholders (ver seção seguinte):
 
* **Principal:** pessoas que programam no dia a dia — universitários, profissionais e amadores da área de TI.
* **Secundário:** estudantes de instituições como PUC Minas, UFMG, CEFET-MG e Cotemig, além de alunos de cursos técnicos.

## Mapa de Stakeholders
<img width="891" height="727" alt="MapaStakeholders" src="https://github.com/user-attachments/assets/488faa9a-5dd2-49f8-936e-32682b22dbfd" />

## Matriz CSD
<img width="941" height="559" alt="MatrizCSD" src="https://github.com/user-attachments/assets/1a33ec18-6631-45ee-aa2c-1f0461804171" />

## Pesquisa de Campo
<img width="589" height="834" alt="RoteiroEntrevistas" src="https://github.com/user-attachments/assets/436d8fd1-e315-483f-8a49-3be4f07de102" />
<img width="584" height="829" alt="Entrevista1" src="https://github.com/user-attachments/assets/5d5e02d7-a19d-4cc7-a5a0-b008cc400443" />
<img width="589" height="830" alt="Entrevista2" src="https://github.com/user-attachments/assets/5764a15e-4975-4d58-b201-1be7ea51dcb7" />

## Personas
<img width="709" height="797" alt="Persona1" src="https://github.com/user-attachments/assets/0b6de2c4-a55b-4776-8fae-cadbd37285ad" />
<img width="708" height="793" alt="Persona2" src="https://github.com/user-attachments/assets/81fe41fc-0166-4639-9814-46dc05aa1b32" />
<img width="708" height="802" alt="Persona3" src="https://github.com/user-attachments/assets/db4298ca-683c-40ec-ae06-49cc52d7b841" />

---

# Product Design

Nesse momento, vamos transformar os insights e validações obtidos em soluções tangíveis e utilizáveis. Essa fase envolve a definição de uma proposta de valor, a redação das histórias de usuário, a organização de tudo em um User Story Map e a criação de wireframes, mockups e protótipos que detalham a interface e a experiência do usuário.

## Proposta de Valor

### Proposta para Persona
<img width="711" height="453" alt="PropostaValor1" src="https://github.com/user-attachments/assets/9a83cd38-b225-4bb9-bceb-5ccaea6fcca2" />
<img width="708" height="445" alt="PropostaValor2" src="https://github.com/user-attachments/assets/a5c0b605-f975-4f05-85a1-e76886513793" />
<img width="708" height="447" alt="PropostaValor3" src="https://github.com/user-attachments/assets/e8e00879-2834-4a2f-bdbd-cb0350d3fb33" />

## Histórias de Usuários

Com base na análise das personas foram identificadas as seguintes histórias de usuários:

| EU COMO...`PERSONA` | QUERO/PRECISO ...`FUNCIONALIDADE`        | PARA ...`MOTIVO/VALOR`               |
| --------------------- | ------------------------------------------ | -------------------------------------- |
| Aluno que estuda programação sozinho e se distrai com facilidade | Registrar minhas sessões diárias de estudo/código | Conseguir visualizar minha constância ao longo do tempo e vencer a distração |
| Estudante que quer ver evolução real do meu aprendizado | Uma tela de progresso com gráficos ou indicadores de evolução | Sentir que estou realmente avançando |
| Aluno que se anima ao ver seu código funcionar | Registrar pequenas conquistas (bug corrigido, código compilado sem erro, funcionalidade concluída) | Comemorar avanços e me manter motivado mesmo nos dias difíceis |
| Estudante que gosta de estudar acompanhado(a) e se sente sem uma comunidade | Ver a atividade e as conquistas de colegas dentro do app | Me sentir conectado(a) e incentivado(a) a manter minha rotina de estudos |
| Aluno que participa de vários projetos (faculdade, hardware, jogos, sistemas) | Cadastrar e organizar diferentes projetos que estou desenvolvendo | Acompanhar o progresso de cada um separadamente |
| Estudante com dificuldade de organizar prioridades | Uma lista de tarefas/metas de estudo dentro do app | Saber o que preciso cumprir e não me perder no que fazer primeiro |
| Aluno que gosta de ajudar colegas com dificuldades | Poder incentivar ou apoiar outros usuários pelas suas atividades no app | Fortalecer a comunidade e reforçar meu próprio aprendizado ao ensinar |
| Iniciante na área de tecnologia | Acompanhar sequências de dias seguidos estudando ou programando | Criar o hábito diário de praticar programação |
| Estudante que usa bastante redes sociais mas sente falta de conexão real com outros devs | Interagir nas atividades de estudo postadas por outros usuários | Ter uma rede social focada em estudos, sem depender das redes sociais comuns |
| Aluno que tenta reduzir distrações do celular para estudar melhor | Um modo de foco ou lembretes que me ajudem a manter a concentração durante as sessões | Conseguir programar sem interrupções e aproveitar melhor o tempo de estudo |


## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

| ID     | Descrição do Requisito                                   | Prioridade |
| ------ | ---------------------------------------------------------- | ---------- |
| RF-01 | O sistema deve permitir o cadastro e login de usuário, com perfil (nome, foto, hobby, projetos). | ALTA |
| RF-02 | O sistema deve permitir registrar sessões diárias de estudo/programação (data, duração e projeto associado). | ALTA |
| RF-03 | O sistema deve permitir registrar conquistas pontuais (bug corrigido, compilação sem erro, funcionalidade concluída). | ALTA |
| RF-04 | O sistema deve permitir cadastrar e organizar múltiplos projetos pessoais, acompanhando o progresso de cada um separadamente. | ALTA |
| RF-05 | O sistema deve permitir criar e gerenciar uma lista de tarefas/metas de estudo. | ALTA |
| RF-06 | O sistema deve acompanhar a sequência de dias consecutivos de estudo (streak). | MÉDIA |
| RF-07 | O sistema deve permitir reagir às atividades e conquistas de outros usuários da comunidade. | MÉDIA |
| RF-08 | O sistema deve permitir buscar e visualizar o perfil de outros usuários da plataforma. | MÉDIA |
| RF-09 | O sistema deve exibir um ranking cooperativo entre usuários/grupos, sem expor desempenho individual de forma competitiva agressiva. | BAIXA |


### Requisitos não Funcionais

| ID      | Descrição do Requisito                                                              | Prioridade |
| ------- | ------------------------------------------------------------------------------------- | ---------- |
| RNF-01 | O sistema deverá estar disponível 7/24. | MÉDIA |
| RNF-02 | O processo de desenvolvimento deve utilizar HTML e CSS. | ALTA |
| RNF-03 | O site deve ser publicado em ambiente acessível publicamente na internet (Replit, GitHub Pages ou Heroku). | ALTA |
| RNF-04 | O site deverá ser responsivo, permitindo visualização adequada em celular. | ALTA |

## User Story Map e Definição do MVP
<img width="1039" height="362" alt="PrintUserStoryMap" src="https://github.com/user-attachments/assets/c3b5bf75-0916-4c53-a29e-9cad9c9ae558" />

## Projeto de Interface

Artefatos relacionados com a interface e a interacão do usuário na proposta de solução.

### Wireframes/User Flow

Estes são os protótipos de telas do sistema.

**Tela Inicial**

Tela inicial com o logo "CodeRats" centralizado e dois botões: "Cadastrar" e "Login", que direcionam para as respectivas telas.

**Tela de Login**

Formulário simples com campos "Nome de usuário" e "Senha" e o botão "Entrar", que leva à tela do Cronômetro (Início).

**Tela de Cadastro**

Formulário com campo para foto de perfil (ícone de edição), "Nome de usuário", "Senha", "Confirmar senha" e o botão "Cadastrar", que também leva à tela do Cronômetro após o cadastro.

**Tela de Inicio**

Tela principal do app, acessada após login/cadastro. Contém:
* Um cronômetro central ("00:00:00") com botões "Iniciar Tempo" e "Parar Tempo".
* Um painel lateral para registrar a sessão: Campo "Em qual linguagem programou?" para informar em qual linguagem o usuário programou, campo opcional "Conte sobre o trabalho que fez", campo opcional "Compartilhe seu código" e botão "ENVIAR".
* Barra de navegação superior com acesso a "Social", "Início" e "Ranking", além do ícone de streak (com número de dias) e o menu de perfil.

**Menu de Perfil**

Acessado pelo ícone no canto superior direito de qualquer tela; abre um menu com as opções "Editar perfil" e "Logout". "Editar perfil" leva a uma tela que mostra o avatar, nome de usuário e senha, ambos com ícone de edição.

**Tela Social**

Dividida em duas colunas:

* **Grupos**: lista os grupos do usuário, mostrando nome do grupo, quem é o líder e um cronômetro/contador associado ao grupo; botões "Criar novo grupo" (abre popup para nomear o grupo) e "Convites de Grupo" (abre popup listando convites pendentes com opções "Recusar"/"Aceitar").

* **Amigos**: lista os amigos do usuário, cada um com botão "Convidar pra grupo" (abre popup "Selecione para qual grupo convidar", listando os grupos do usuário); botões "Adicionar amigo" (abre popup de busca de usuário com botão "Enviar pedido") e "Pedidos de amizade" (abre popup listando solicitações recebidas com "Recusar"/"Aceitar").

Clicar em um grupo específico nessa lista leva a uma aba igual à de Ranking, mas filtrada só pelos membros daquele grupo.

**Tela de Ranking**

Tabela com colunas Posição, Rats (nome de usuário), Horas programadas e Streak, exibindo os top usuários da temporada. Mostra também um contador regressivo "Tempo restante" até o fim do período de ranking.


**Sessão de reações**
Ícone de coração, dentro do ranking, ao lado de cada usuário do grupo. Ao clica no ícone, aparece quatro opções de reações para serem enviadas ao específico. 
OBS: o comentário some de acordo com o tempo de cada postagem (cada registro de código some 00:00 todo dia)

Wireframe CodeRats<img width="6388" height="6399" alt="Wireframe_UserFlow" src="https://github.com/user-attachments/assets/eeda8c48-9e37-439f-b500-f541f608873d" />

### Protótipo Interativo

✅ [Protótipo Interativo (Figma)](https://www.figma.com/design/tHPb2D1iTFucPCoHdpa9zC/User-flow?t=97T1BmFhbp1zjqdy-1)

<img width="524" height="607" alt="Iframe" src="https://github.com/user-attachments/assets/e2e43344-4d60-46c0-a01f-870d627594bd" />

---

# Metodologia

Detalhes sobre a organização do grupo e o ferramental empregado.

## Ferramentas

Relação de ferramentas empregadas pelo grupo durante o projeto.

| Ambiente                    | Plataforma | Link de acesso                                     |
| --------------------------- | ---------- | -------------------------------------------------- |
| Processo de Design Thinking | Miro       | https://miro.com/app/board/uXjVHxgPeGU=/?share_link_id=92345050997      |
| Repositório de código     | GitHub     | https://github.com/ICEI-PUC-Minas-CC-TI/plu-cc-2026-2-ti2-4354100-plu-cc-2026-2-ti2-4354100-group-8/tree/master/codigo      |
| Hospedagem do site          | Render     | https://coderats-pucminas.onrender.com |
| Protótipo Interativo       | Figma  | https://www.figma.com/design/tHPb2D1iTFucPCoHdpa9zC/User-flow?t=97T1BmFhbp1zjqdy-1   |

## Gerenciamento do Projeto

Divisão de papéis no grupo e apresentação da estrutura da ferramenta de controle de tarefas (Kanban), utilizada para acompanhar o backlog do produto e o andamento das três sprints.
**Processo:** Design Thinking (Imersão, Ideação, Prototipação) nas fases iniciais — entendimento do problema, pesquisa qualitativa, personas, proposta de valor e requisitos, seguindo abordagem não-linear e iterativa. Na fase de desenvolvimento, o grupo segue Scrum, com sprints de 1–2 semanas e alinhamento diário e/ou semanal nos canais de comunicação do time.
 
**Divisão de papéis:**
 
* **Product Owner (Matheus S.)** — prioriza requisitos e alinhamento com a pesquisa
* **Scrum Master (Luana)** — organiza sprints e remove bloqueios
* **UX/UI Design (Paula)** — wireframes, protótipo e identidade visual
* **Desenvolvedores Front-end (Matheus N.)** — implementação em HTML/CSS
* **Pesquisa/Documentação (Luísa)** — entrevistas, personas e documentação
* **QA/Testes (Laura)** — validação e testes em diferentes dispositivos

<img width="1563" height="477" alt="Kanban" src="https://github.com/user-attachments/assets/138bf9f8-7014-4a5d-9cce-01767c8929b8" />

---

# Solução Implementada

Esta seção apresenta todos os detalhes da solução criada no projeto.

## Vídeo do Projeto

O vídeo a seguir traz uma apresentação do problema que o nosso site se propõe a solucionar.

▶️ [Assista ao vídeo no YouTube](https://youtu.be/JrrsWN8La54)


## Funcionalidades

Esta seção apresenta as funcionalidades da solução.

### Funcionalidade 1 - Cadastro e Login

Permite que o usuário crie uma conta com nome de usuário, senha e foto de perfil, e acesse a plataforma.

* **Estrutura de dados:** Usuários
* **Instruções de acesso:**
  * Na tela inicial, clique em "Cadastrar" (novo usuário) ou "Login" (usuário existente)
  * Preencha os campos e confirme; você será levado à tela de Início
* **Tela da funcionalidade:**

  ![cadastroelogin](images/funcionalidades/cadastro.png)

### Funcionalidade 2 - Registro de Sessões de Estudo

Permite cronometrar o tempo de programação e registrar a sessão com a linguagem utilizada, uma descrição do trabalho feito e um trecho de código, ambos opcionais.

* **Estrutura de dados:** Sessões
* **Instruções de acesso:**
  * Faça login e acesse a tela de Início
  * Clique em "Iniciar Tempo" e, ao terminar, em "Parar Tempo"
  * Informe a linguagem, preencha os campos opcionais e clique em "ENVIAR"
* **Tela da funcionalidade:**

  ![sessoes](images/funcionalidades/sessoes.png)

### Funcionalidade 3 - Perfil e Edição de Perfil

Exibe os dados do usuário (bio, GitHub, localização, linguagens de interesse, horas e gráfico de linguagens) e permite editar nome de usuário, senha e foto. Também é possível visualizar o perfil de outros usuários.

* **Estrutura de dados:** Usuários, Sessões
* **Instruções de acesso:**
  * Clique no ícone de perfil no canto superior direito
  * Escolha "Editar perfil" para alterar seus dados ou "Logout" para sair
* **Tela da funcionalidade:**
  
  ![perfil](images/funcionalidades/perfil.png)
  
  ![configperfil](images/funcionalidades/configperfil.png)

  
### Funcionalidade 4 - Streak e Conquistas

Acompanha a sequência de dias consecutivos de estudo (streak), exibida na barra de navegação, e libera conquistas por marcos, como primeira sessão, 7 e 30 dias seguidos e 10, 25 e 50 horas programadas.

* **Estrutura de dados:** Usuários
* **Instruções de acesso:**
  * O streak é atualizado automaticamente a cada sessão registrada e aparece no topo de qualquer tela
  * As conquistas ficam no perfil do usuário
* **Tela da funcionalidade:**

  ![streak](images/funcionalidades/streak.png)

  ![conquistas](images/funcionalidades/conquistas.png)

### Funcionalidade 5 - Amigos e Grupos

Permite que o usuário tenha amigos e grupos com amigos. É possível buscar usuários, enviar pedidos de amizade e aceitar ou recusar os recebidos. Com amigos adicionados, o usuário pode criar grupos, convidar amigos para participar e aceitar ou recusar convites de grupo. Cada grupo acumula o tempo programado por seus membros e tem um ranking próprio.

* **Estrutura de dados:** Pedidos de Amizade, Grupos, Convites de Grupo
* **Instruções de acesso:**
  * Acesse "Social" na barra de navegação
  * **Amigos:** clique em "Adicionar amigo", busque o usuário e clique em "Enviar pedido". Em "Pedidos de amizade", aceite ou recuse as solicitações recebidas
  * **Grupos:** clique em "Criar novo grupo" e dê um nome ao grupo. Na lista de amigos, use "Convidar pra grupo" e selecione o grupo. Convites recebidos ficam em "Convites de Grupo", com as opções "Aceitar" e "Recusar"
  * Clique em um grupo da lista para ver o ranking só dos membros
* **Tela da funcionalidade:**

  ![social](images/funcionalidades/social.png)

  ![grupo](images/funcionalidades/grupo.png)

  ![pedidos](images/funcionalidades/pedidos.png)

### Funcionalidade 6 - Ranking Global e de Grupo

Exibe a classificação dos usuários por horas programadas e streak dentro da temporada, com contador regressivo até o encerramento. Cada grupo tem um ranking próprio, restrito aos seus membros.

* **Estrutura de dados:** Usuários, Grupos
* **Instruções de acesso:**
  * Acesse "Ranking" na barra de navegação para o ranking global
  * Em "Social", clique em um grupo para ver o ranking só dos membros
* **Tela da funcionalidade:**

  ![ranking](images/funcionalidades/ranking.png)

  ![rankgrupo](images/funcionalidades/grupo.png)

### Funcionalidade 7 - Reações

Permite reagir às atividades de outros usuários com uma de quatro reações, incentivando a interação sem competição agressiva. As reações expiram conforme as postagens, que somem às 00:00 de cada dia.

* **Estrutura de dados:** Reações
* **Instruções de acesso:**
  * No Ranking, clique no ícone de coração ao lado do usuário
  * Escolha uma das quatro reações para enviar
* **Tela da funcionalidade:**

  ![reacoes](images/funcionalidades/reacoes.png)

## Minimundo
O CodeRats é uma plataforma web que ajuda estudantes e profissionais de tecnologia a manterem constância nos estudos de programação, permitindo registrar sessões de estudo, acompanhar sua evolução e se conectar com outros usuários.

Cada perfil possui nome de usuário, senha e foto, e acumula uma sequência de dias consecutivos de estudo (streak). Um usuário pode registrar várias sessões de estudo, mas cada sessão de estudo pertence a um único usuário.

Cada sessão de estudo possui data, duração, linguagem de programação utilizada e, opcionalmente, uma descrição do trabalho realizado e um trecho de código compartilhado.

Um usuário pode reagir às sessões de estudo de outros usuários. Uma sessão de estudo pode receber reações de vários usuários, e um usuário pode reagir a várias sessões.

Um usuário pode adicionar outros usuários como amigos. Para adicionar outros usuários como amigos é preciso enviar um pedido de amizade, que possui um status (pendente, aceito ou recusado) e envolve dois usuários: quem enviou e quem recebeu o pedido.

Um usuário pode criar um grupo, tornando-se seu líder. Um grupo é criado por um único usuário, mas pode ter vários outros usuários como membros, e um usuário pode participar de vários grupos. A entrada em um grupo ocorre por meio de um convite, enviado por um membro do grupo a um amigo, que também possui status (pendente, aceito ou recusado). Cada grupo possui um nome e um tempo total acumulado, correspondente à soma das sessões de estudo registradas por seus membros.

O sistema mantém um ranking global de usuários, calculado a partir do total de horas programadas e do streak de cada um, dentro de uma temporada com data de encerramento definida. Cada grupo também possui um ranking próprio, restrito aos seus membros, calculado da mesma forma. 

## Estruturas de Dados

Descrição das estruturas de dados utilizadas na solução, com exemplos no formato JSON. No projeto, os dados ficam armazenados no arquivo `codigo/db/db.json` e são servidos automaticamente pelo **JSON Server**: cada chave de nível superior desse arquivo vira uma coleção com sua própria API RESTful (`GET`, `POST`, `PUT`, `DELETE`), sem que seja necessário programar um banco de dados à parte.

### Estrutura de Dados - Usuários

Contas da plataforma: login, perfil, streak, horas e conquistas. A senha é guardada com hash.

```json
{
  "id": 1,
  "nome_usuario": "ana_debug",
  "nome_exibicao": "Ana Clara Ribeiro",
  "email": "",
  "senha": "pbkdf2$100000$<salt>$<hash>",
  "foto": "../../assets/images/avatars/pfp3.png",
  "streak": 1,
  "streak_ativo": true,
  "ultimo_post": "2026-11-26",
  "total_horas_programadas": 94.78,
  "horas_temporada": 30.75,
  "data_cadastro": "2026-08-05",
  "bio": "Dev Android em formação.",
  "github": "https://github.com/ana-debug",
  "localizacao": "Belo Horizonte, MG",
  "linguagens_interesse": ["Outras", "Java"],
  "posts_primeiro": true,
  "posts_dez": true,
  "posts_tres_dia": false,
  "streak_sete": true,
  "streak_trinta": true,
  "horas_dez": true,
  "horas_vintecinco": true,
  "horas_cinquenta": true
}
```

### Estrutura de Dados - Sessões

Cada sessão registrada pelo usuário.

```json
{
  "id": 1,
  "id_usuario": 1,
  "data": "2026-08-06",
  "duracao_minutos": 30,
  "linguagem": "Kotlin",
  "descricao": "Jetpack Compose basico",
  "trecho_codigo": "val pares = lista.filter { it % 2 == 0 }"
}
```

### Estrutura de Dados - Grupos

Cada grupo criado pelo usuário para competir com os amigos

```json
{
  "id": 1,
  "nome": "Ratos de Biblioteca",
  "id_lider": 3,
  "data_criacao": "2026-08-25",
  "duracao_dias": 30
}
```

### Estrutura de Dados - Pedidos de Amizade

Pedido entre dois usuários, com status pendente, aceito ou recusado.

```json
{
   "id": 1,
   "id_remetente": 1,
   "id_destinatario": 21,
   "status": "aceito"
}
```

### Estrutura de Dados - Convites de Grupo

Convite enviado por um membro do grupo a um amigo, com status pendente, aceito ou recusado.

```json
{
  "id": 1,
  "id_grupo": 1,
  "id_remetente": 3,
  "id_destinatario": 5,
  "status": "pendente"
}
```

### Estrutura de Dados - Membros de Grupo

Relaciona usuários e grupos (um usuário pode estar em vários grupos).

```json
{
  "id": 1,
  "id_grupo": 1,
  "id_usuario": 5
}
```

### Estrutura de Dados - Reações

Reação de um usuário a uma sessão de estudo de outro usuário.

```json
{
  "id": 1,
  "id_sessao": 1,
  "id_usuario": 2,
  "tipo": "fogo"
}
```

## Módulos e APIs

Esta seção apresenta os módulos e APIs utilizados na solução.

**Scripts / Bibliotecas:**

* Bootstrap 5.3.8 (CSS e JS) - [https://getbootstrap.com/](https://getbootstrap.com/)
* Chart.js 4.4.1 (gráfico de linguagens) - [https://www.chartjs.org/](https://www.chartjs.org/)

**Fonts / Ícones:**

* Bootstrap Icons 1.11.3 - [https://icons.getbootstrap.com/](https://icons.getbootstrap.com/)

**APIs e recursos do navegador:**

* JSON Server 0.17 (API REST sobre o `db.json`) - [https://github.com/typicode/json-server](https://github.com/typicode/json-server)
* Fetch API (comunicação com o JSON Server)
* Web Crypto API (hash de senhas com PBKDF2)
* `sessionStorage` (usuário logado)

**Images:**

* Criados pelo integrante do grupo Matheus Dornas

---

# Referências

As referências utilizadas no trabalho foram:
 
* DESIGNTHINKERS GROUP. *DesignThinkers Academy Brasil* — templates de Persona e Mapa de Stakeholders. Disponível em: https://www.designthinkersacademy.com.br/. Acesso em: 2026.
* OSTERWALDER, A.; PIGNEUR, Y.; BERNARDA, G.; SMITH, A. *Value Proposition Design: Como Construir Propostas de Valor Inovadoras*. Rio de Janeiro: Alta Books, 2019.
* PATTON, J.; ECONOMY, P. *User Story Mapping: Discover the Whole Story, Build the Right Product*. Sebastopol: O'Reilly Media, 2014.
* ORGANIZAÇÃO DAS NAÇÕES UNIDAS (ONU). *Objetivos de Desenvolvimento Sustentável*. Disponível em: https://brasil.un.org/pt-br/sdgs. Acesso em: 2026.
* BOOTSTRAP. *Bootstrap 5.3 Documentation*. Disponível em: https://getbootstrap.com/. Acesso em: 2026.
* CHART.JS. *Chart.js Documentation*. Disponível em: https://www.chartjs.org/. Acesso em: 2026.
* TYPICODE. *JSON Server*. Disponível em: https://github.com/typicode/json-server. Acesso em: 2026.
* MDN WEB DOCS. *Web Crypto API*. Disponível em: https://developer.mozilla.org/pt-BR/docs/Web/API/Web_Crypto_API. Acesso em: 2026.
