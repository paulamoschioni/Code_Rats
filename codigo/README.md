# Código Fonte

Front-end em HTML, CSS e JavaScript, com back-end simulado pelo [JSON Server](https://github.com/typicode/json-server).

## Como executar

```bash
npm install
npm start
```

O JSON Server sobe em `http://localhost:3000`: serve o site da pasta `public/` e a API REST a partir de `db/db.json`.

## Estrutura

```plaintext
codigo/
├── db/
│   ├── db.json                    # banco de dados (dados fictícios)
│   └── coderats_formato_db.json   # formato/esquema das entidades
│
└── public/                        # site (front-end)
    ├── index.html                 # página inicial
    ├── assets/
    │   ├── css/                   # estilos compartilhados
    │   ├── js/                    # scripts compartilhados
    │   └── images/                # avatares, ícones e conquistas
    └── modulos/                   # uma pasta por funcionalidade
        ├── login/                 # cadastro e login
        ├── sessoes/               # registro de sessões de estudo
        ├── hist-sessoes/          # histórico de sessões
        ├── grafico/               # gráfico de progresso
        ├── streak/                # sequência de dias de estudo
        ├── conquistas/            # conquistas
        ├── social/                # feed, amigos e reações
        ├── criar_grupo/           # criação de grupos
        ├── configgrupo/           # configuração de grupos
        ├── ranking-global/        # ranking global
        ├── ranking_grupo/         # ranking do grupo
        ├── config_perfil/         # edição de perfil
        ├── visualizar_perfil/     # perfil de outros usuários
        ├── sobre-nos/             # equipe
        ├── index/                 # scripts/estilos da home
        └── layout/                # header, footer e estilos base
```
