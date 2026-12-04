/* =====================================================================
   EPISÓDIOS DO PODCAST
   Este é o único arquivo que você precisa editar para publicar um
   episódio novo. Copie um bloco { ... }, cole no TOPO da lista,
   troque os dados e salve. O site se atualiza sozinho.

   - numero:     "05", "06"... (dois dígitos)
   - spotify:    o código do episódio no Spotify. É o trecho depois de
                 /episode/ no link de compartilhar.
                 Ex.: open.spotify.com/episode/5HPfquAvbF6p3hM55ktpnq
                                               └──────── isto ───────┘
   - youtube:    (opcional) o link do vídeo no YouTube. Se ficar vazio,
                 o botão leva para o canal.
   - capa:       a imagem quadrada do episódio, salva em img/capas/
   - leituras:   textos e pesquisas citados. Pode deixar [] vazio.
   ===================================================================== */

const EPISODIOS = [
  {
    numero: "04",
    titulo: "Quem investiga o investigador?",
    data: "15/09/2026",
    duracao: "1h17",
    capa: "img/capas/ep04.jpg",
    spotify: "5HPfquAvbF6p3hM55ktpnq",
    youtube: "",
    participantes: ["diogenes", "jose", "pedro"],
    resumo: [
      "Neste episódio, analisamos criticamente decisões recentes do STF para discutir o papel dos juízes na condução de investigações.",
      "A conversa parte do sistema acusatório, que separa quem investiga, quem acusa e quem julga, e passa pelo Inquérito das Fake News, aberto pelo próprio tribunal em 2019 sem provocação do Ministério Público, até a crise institucional de 2026 entre os ministros André Mendonça e Alexandre de Moraes. No fim, a pergunta que fica: quem guarda os guardiões?"
    ],
    leituras: [
      { texto: "STF. ADPF 572, julgada pelo Plenário em junho de 2020, sobre a validade do Inquérito 4.781 (inquérito das fake news).", nota: "Decisão que reconheceu a constitucionalidade do art. 43 do Regimento Interno do STF." },
      { texto: "STF. Informativo nº 982.", nota: "Resumo oficial do julgamento da ADPF 572, com o voto vencido do ministro Marco Aurélio." },
      { texto: "STF. Regimento Interno, art. 43.", nota: "Dispositivo que permite ao tribunal instaurar inquérito para apurar infrações ocorridas em sua sede." }
    ]
  },
  {
    numero: "03",
    titulo: "Garantismo: obstáculo ou proteção?",
    data: "14/09/2026",
    duracao: "1h42",
    capa: "img/capas/ep03.jpg",
    spotify: "4XEeCHS6jB3uObPc1EeuHP",
    youtube: "",
    participantes: ["diogenes", "jose", "pedro"],
    resumo: [
      "Neste episódio, discutimos o garantismo: o que Luigi Ferrajoli quis dizer com essa teoria, por que ela é tantas vezes confundida com \"defesa de bandido\" no debate público e qual é, na prática, a diferença entre garantismo penal e garantismo constitucional.",
      "A conversa retoma o episódio anterior e pergunta se o garantismo é o contraponto institucional à construção do \"inimigo\", e quem, afinal, tem medo das garantias."
    ],
    leituras: [
      { texto: "FERRAJOLI, Luigi. Direito e razão: teoria do garantismo penal. São Paulo: Revista dos Tribunais.", nota: "A obra que dá origem ao conceito discutido no episódio." }
    ]
  },
  {
    numero: "02",
    titulo: "Quem é o inimigo?",
    data: "31/08/2026",
    duracao: "1h02",
    capa: "img/capas/ep02.jpg",
    spotify: "0e6dJThmOMabnY8zBItuBJ",
    youtube: "",
    participantes: ["diogenes", "jose", "pedro"],
    resumo: [
      "O que acontece quando o Estado passa a dividir a população entre \"cidadãos\" e \"inimigos\"? Partimos de um trecho de plano de governo oficial de um candidato à Presidência, em 2026, para discutir o Direito Penal do Inimigo, teoria do jurista alemão Günther Jakobs que ganhou força inesperada no debate eleitoral brasileiro.",
      "A conversa passa pela violência estrutural no Brasil e suas raízes, pelo lugar (quase sempre esquecido) da vítima no processo penal, pela discussão sobre a redução da maioridade penal e termina no papel do advogado criminalista."
    ],
    leituras: [
      { texto: "JAKOBS, Günther; CANCIO MELIÁ, Manuel. Direito penal do inimigo: noções e críticas. Porto Alegre: Livraria do Advogado.", nota: "A formulação da teoria pelo próprio Jakobs, acompanhada da crítica de Cancio Meliá." },
      { texto: "IPEA e Fórum Brasileiro de Segurança Pública. Atlas da Violência.", link: "https://www.ipea.gov.br/atlasviolencia/", nota: "Dados sobre a distribuição da violência no Brasil." },
      { texto: "Fórum Brasileiro de Segurança Pública. Anuário Brasileiro de Segurança Pública.", link: "https://forumseguranca.org.br/", nota: "Inclui dados sobre letalidade policial." }
    ]
  },
  {
    numero: "01",
    titulo: "Por que Direito e Violência?",
    data: "17/08/2026",
    duracao: "15 min",
    capa: "img/capas/ep01.jpg",
    spotify: "6UlUjsjAsSvXzPAXmgZ7WI",
    youtube: "",
    participantes: ["diogenes", "jose", "pedro"],
    resumo: [
      "No episódio piloto, contamos o que nos motivou a criar o podcast e por que escolhemos unir Direito e Violência como eixo das discussões.",
      "Um episódio de abertura, para apresentar a proposta multidisciplinar do programa e o que vem por aí."
    ],
    leituras: []
  }
];

/* =====================================================================
   APRESENTADORES
   Para trocar a foto, salve a imagem em img/equipe/ e escreva o
   caminho em "foto". Sem foto, aparecem as iniciais.
   ===================================================================== */

const EQUIPE = {
  diogenes: {
    nome: "Diógenes Ribeiro",
    instagram: "diogenesribeiro",
    foto: "img/equipe/diogenes.jpg",
    bio: "Professor universitário e pesquisador."
  },
  jose: {
    nome: "José Linck",
    instagram: "joseantoniolinck",
    foto: "img/equipe/jose.jpg",
    bio: "Professor universitário e pesquisador."
  },
  pedro: {
    nome: "Pedro Lima",
    instagram: "prl.pedrolima",
    foto: "img/equipe/pedro.jpg",
    bio: "Professor universitário e pesquisador."
  }
};

/* Links do podcast */
const LINKS = {
  youtube: "https://www.youtube.com/@direitoeviolencia",
  spotify: "https://open.spotify.com/show/0348giWq81uyXiEqLAzNZE",
  instagram: "https://www.instagram.com/direitoeviolencia"
};
