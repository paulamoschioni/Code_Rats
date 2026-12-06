//const URL_SERVIDOR = "http://localhost:3000";

const CONQUISTAS = [
  { campo: "posts_primeiro", titulo: "1º Post!", icone: "/assets/images/icones_conquistas/posts1pic.png", descricao: "Publicar a primeira sessão de estudo.", tipo: "posts", meta: 1 },
  { campo: "posts_dez", titulo: "10 Posts", icone: "/assets/images/icones_conquistas/posts10pic.png", descricao: "Publicar 10 sessões de estudo.", tipo: "posts", meta: 10 },
  { campo: "posts_tres_dia", titulo: "3 Posts em 1 dia", icone: "/assets/images/icones_conquistas/3numdiapic.png", descricao: "Publicar 3 sessões de estudo no mesmo dia.", tipo: "posts_dia", meta: 3 },
  { campo: "streak_sete", titulo: "Streak 7", icone: "/assets/images/icones_conquistas/streak7pic.png", descricao: "Chegar a 7 dias seguidos de streak.", tipo: "streak", meta: 7 },
  { campo: "streak_trinta", titulo: "Streak 30", icone: "/assets/images/icones_conquistas/streak30pic.png", descricao: "Chegar a 30 dias seguidos de streak.", tipo: "streak", meta: 30 },
  { campo: "horas_dez", titulo: "10H", icone: "/assets/images/icones_conquistas/10hpic.png", descricao: "Acumular 10 horas de sessões de estudo.", tipo: "horas", meta: 10 },
  { campo: "horas_vintecinco", titulo: "25H", icone: "/assets/images/icones_conquistas/25h.png", descricao: "Acumular 25 horas de sessões de estudo.", tipo: "horas", meta: 25 },
  { campo: "horas_cinquenta", titulo: "50H", icone: "/assets/images/icones_conquistas/50hpic.png", descricao: "Acumular 50 horas de sessões de estudo.", tipo: "horas", meta: 50 }
];

function dataHojeBrasilia() {
  // "en-CA" devolve a data como AAAA-MM-DD, igual ao db.json
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
}

function diasEntre(dataInicio, dataFim) {
  const inicio = new Date(dataInicio);
  const fim = new Date(dataFim);
  return Math.round((fim - inicio) / (1000 * 60 * 60 * 24));
}

function somarDias(data, quantidade) {
  const novaData = new Date(data);
  novaData.setUTCDate(novaData.getUTCDate() + quantidade);
  return novaData.toISOString().slice(0, 10);
}

async function buscarNoServidor(caminho) {
  //const resposta = await fetch(URL_SERVIDOR + caminho);
  const resposta = await fetch(caminho);
  if (!resposta.ok) {
    throw new Error("Erro " + resposta.status + " em " + caminho);
  }
  return await resposta.json();
}

async function atualizarUsuario(id, dados) {
  //const resposta = await fetch(URL_SERVIDOR + "/usuarios/" + id, {
  const resposta = await fetch("/usuarios/" + id, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });
  if (!resposta.ok) {
    throw new Error("Erro " + resposta.status + " ao atualizar o usuário " + id);
  }
  return await resposta.json();
}

function normalizarStreak(usuario, hoje) {
  const streak = Number(usuario.streak) || 0;

  // db antigo, sem o campo ultimo_post: não mexe
  if (usuario.ultimo_post === undefined) {
    return { streak: streak, streak_ativo: usuario.streak_ativo === true };
  }

  if (!usuario.ultimo_post || streak === 0) {
    return { streak: 0, streak_ativo: false };
  }

  // 0 dias = postou hoje | 1 dia = fogo apagado, mas o streak ainda é mantido | 2+ dias = zera
  const dias = diasEntre(usuario.ultimo_post, hoje);

  if (dias <= 0) {
    return { streak: streak, streak_ativo: true };
  }
  if (dias === 1) {
    return { streak: streak, streak_ativo: false };
  }
  return { streak: 0, streak_ativo: false };
}

async function sincronizarUsuario(usuario, hoje) {
  const novo = normalizarStreak(usuario, hoje);

  if (novo.streak === usuario.streak && novo.streak_ativo === usuario.streak_ativo) {
    return usuario;
  }
  return await atualizarUsuario(usuario.id, novo);
}

async function sincronizarTodos(hoje) {
  const usuarios = await buscarNoServidor("/usuarios");

  // um de cada vez: vários PATCH ao mesmo tempo atrapalham o json-server
  for (let i = 0; i < usuarios.length; i++) {
    try {
      await sincronizarUsuario(usuarios[i], hoje);
    } catch (erro) {
      console.log("Não foi possível atualizar o streak do usuário " + usuarios[i].id, erro);
    }
  }
}

function calcularEstatisticas(sessoes) {
  const postsPorDia = {};
  let maxPostsNoDia = 0;
  let minutos = 0;

  for (let i = 0; i < sessoes.length; i++) {
    const dia = sessoes[i].data;

    if (postsPorDia[dia] === undefined) {
      postsPorDia[dia] = 0;
    }
    postsPorDia[dia] = postsPorDia[dia] + 1;

    if (postsPorDia[dia] > maxPostsNoDia) {
      maxPostsNoDia = postsPorDia[dia];
    }

    minutos = minutos + (Number(sessoes[i].duracao_minutos) || 0);
  }

  return {
    totalPosts: sessoes.length,
    maxPostsNoDia: maxPostsNoDia,
    horas: minutos / 60,
    streak: 0
  };
}

function conquistaCumprida(conquista, estatisticas) {
  if (conquista.tipo === "posts") {
    return estatisticas.totalPosts >= conquista.meta;
  }
  if (conquista.tipo === "posts_dia") {
    return estatisticas.maxPostsNoDia >= conquista.meta;
  }
  if (conquista.tipo === "streak") {
    return estatisticas.streak >= conquista.meta;
  }
  if (conquista.tipo === "horas") {
    return estatisticas.horas >= conquista.meta;
  }
  return false;
}

// chamar DEPOIS de salvar a sessão em /sessoes_estudo
async function registrarPost(idUsuario, hoje) {
  const usuario = await buscarNoServidor("/usuarios/" + idUsuario);
  const sessoes = await buscarNoServidor("/sessoes_estudo?id_usuario=" + idUsuario);

  let streak = normalizarStreak(usuario, hoje).streak;

  if (!usuario.ultimo_post || diasEntre(usuario.ultimo_post, hoje) > 0) {
    streak = streak + 1;
  } else if (streak < 1) {
    streak = 1;
  }

  const estatisticas = calcularEstatisticas(sessoes);
  estatisticas.streak = streak;

  const novasConquistas = [];
  for (let i = 0; i < CONQUISTAS.length; i++) {
    const conquista = CONQUISTAS[i];
    if (!usuario[conquista.campo] && conquistaCumprida(conquista, estatisticas)) {
      novasConquistas.push(conquista);
    }
  }

  const dados = {
    streak: streak,
    streak_ativo: true,
    ultimo_post: hoje,
    total_horas_programadas: Math.round(estatisticas.horas * 100) / 100
  };
  for (let i = 0; i < novasConquistas.length; i++) {
    dados[novasConquistas[i].campo] = true;
  }

  const usuarioAtualizado = await atualizarUsuario(idUsuario, dados);
  return { usuario: usuarioAtualizado, novasConquistas: novasConquistas };
}

function mensagemConquistas(novas) {
  if (novas.length === 0) {
    return "";
  }

  let titulo = "🏆 Conquista desbloqueada!\n";
  if (novas.length > 1) {
    titulo = "🏆 Conquistas desbloqueadas!\n";
  }

  const linhas = [];
  for (let i = 0; i < novas.length; i++) {
    linhas.push("• " + novas[i].titulo + " — " + novas[i].descricao);
  }
  return titulo + linhas.join("\n");
}
