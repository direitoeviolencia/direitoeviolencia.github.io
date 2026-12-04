/* Monta as partes repetidas do site a partir de js/episodios.js.
   Não é preciso editar este arquivo para publicar episódios. */

const ICONES = {
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.75.75 0 0 1-1 .25c-2.85-1.74-6.43-2.13-10.66-1.17a.75.75 0 1 1-.33-1.46c4.62-1.06 8.6-.6 11.74 1.33.36.21.47.68.25 1.05Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.26-2-8.23-2.59-12.09-1.42a.94.94 0 1 1-.55-1.8c4.41-1.33 9.89-.68 13.62 1.62.44.27.58.85.31 1.29Zm.13-3.4C15.2 8.3 8.73 8.09 5 9.22a1.12 1.12 0 1 1-.65-2.15c4.28-1.3 11.42-1.05 15.9 1.62a1.12 1.12 0 1 1-1.15 1.93Z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z"/></svg>'
};

function esc(t) {
  return String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function botao(rede, texto, url, cheio) {
  return `<a class="botao${cheio ? " cheio" : ""}" href="${url}" target="_blank" rel="noopener">${ICONES[rede]}${texto}</a>`;
}

function botoesRedes() {
  return botao("youtube", "YouTube", LINKS.youtube) +
         botao("spotify", "Spotify", LINKS.spotify) +
         botao("instagram", "Instagram", LINKS.instagram);
}

function playerSpotify(ep) {
  return `<div class="player"><iframe src="https://open.spotify.com/embed/episode/${ep.spotify}?theme=0"
    height="152" loading="lazy" title="Ouvir o episódio ${ep.numero} no Spotify"
    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`;
}

function linkEpisodio(ep) { return `episodio.html?n=${ep.numero}`; }

function cartaoEpisodio(ep) {
  return `<a class="cartao" href="${linkEpisodio(ep)}">
    <img src="${ep.capa}" alt="Capa do episódio ${ep.numero}" loading="lazy" width="800" height="800">
    <span class="num">EP. ${ep.numero}</span>
    <h3>${esc(ep.titulo)}</h3>
    <p>${ep.data} · ${ep.duracao}</p>
  </a>`;
}

function avatar(p) {
  const iniciais = p.nome.split(" ").map(s => s[0]).slice(0, 2).join("");
  return p.foto
    ? `<img class="avatar" src="${p.foto}" alt="">`
    : `<span class="avatar sem-foto" aria-hidden="true">${iniciais}</span>`;
}

/* ---------- Cabeçalho e rodapé (todas as páginas) ---------- */
function montarMoldura() {
  const atual = document.body.dataset.pagina;
  const item = (href, nome, chave) =>
    `<a href="${href}"${atual === chave ? ' aria-current="page"' : ""}>${nome}</a>`;

  document.getElementById("cabecalho").innerHTML = `
    <div class="conteiner">
      <a class="marca" href="index.html">Direito <span>&amp;</span> Violência</a>
      <nav class="menu" aria-label="Principal">
        ${item("index.html", "Início", "inicio")}
        ${item("episodios.html", "Episódios", "episodios")}
        ${item("sobre.html", "Sobre", "sobre")}
      </nav>
    </div>`;

  document.getElementById("rodape").innerHTML = `
    <div class="conteiner">
      <div>
        <a class="marca" href="index.html">Direito <span>&amp;</span> Violência</a>
        <small>Pesquisa crítica e debate, com um olhar multidisciplinar.</small>
      </div>
      <div class="botoes">${botoesRedes()}</div>
    </div>`;
}

/* ---------- Página inicial ---------- */
function montarInicio() {
  const ultimo = EPISODIOS[0];
  document.getElementById("redes-capa").innerHTML = botoesRedes();

  document.getElementById("ultimo").innerHTML = `
    <a href="${linkEpisodio(ultimo)}"><img src="${ultimo.capa}" alt="Capa do episódio ${ultimo.numero}" width="800" height="800"></a>
    <div>
      <p class="rotulo">Episódio mais recente · EP. ${ultimo.numero}</p>
      <h3>${esc(ultimo.titulo)}</h3>
      <p class="meta">${ultimo.data} · ${ultimo.duracao}</p>
      <p>${esc(ultimo.resumo[0])}</p>
      ${playerSpotify(ultimo)}
      <a class="link-seta" href="${linkEpisodio(ultimo)}">Resumo completo e leituras →</a>
    </div>`;

  document.getElementById("lista-inicio").innerHTML =
    EPISODIOS.slice(1, 4).map(cartaoEpisodio).join("");
}

/* ---------- Lista de episódios ---------- */
function montarEpisodios() {
  document.getElementById("lista").innerHTML = EPISODIOS.map(cartaoEpisodio).join("");
}

/* ---------- Página de um episódio ---------- */
function montarEpisodio() {
  const n = new URLSearchParams(location.search).get("n");
  const i = Math.max(0, EPISODIOS.findIndex(e => e.numero === n));
  const ep = EPISODIOS[i];
  document.title = `EP. ${ep.numero}: ${ep.titulo} | Direito & Violência`;

  const youtube = ep.youtube || LINKS.youtube;
  const pessoas = ep.participantes.map(id => EQUIPE[id]).filter(Boolean);
  const leituras = ep.leituras.length ? `
    <section>
      <h2>Para ler mais</h2>
      <ul class="leituras">
        ${ep.leituras.map(l => `<li>${l.link ? `<a href="${l.link}" target="_blank" rel="noopener">${esc(l.texto)}</a>` : esc(l.texto)}
          ${l.nota ? `<span class="nota">${esc(l.nota)}</span>` : ""}</li>`).join("")}
      </ul>
    </section>` : "";

  const anterior = EPISODIOS[i + 1], proximo = EPISODIOS[i - 1];

  document.getElementById("episodio").innerHTML = `
    <div class="ep-topo">
      <div class="conteiner">
        <img src="${ep.capa}" alt="Capa do episódio ${ep.numero}" width="800" height="800">
        <div>
          <p class="rotulo">Episódio ${ep.numero} · ${ep.data} · ${ep.duracao}</p>
          <h1>${esc(ep.titulo)}</h1>
          ${playerSpotify(ep)}
          <div class="botoes">
            ${botao("spotify", "Ouvir no Spotify", "https://open.spotify.com/episode/" + ep.spotify, true)}
            ${botao("youtube", ep.youtube ? "Assistir no YouTube" : "Canal no YouTube", youtube)}
          </div>
        </div>
      </div>
    </div>
    <div class="conteiner ep-corpo">
      <div>
        <section>
          <h2>Sobre o episódio</h2>
          ${ep.resumo.map(p => `<p>${esc(p)}</p>`).join("")}
        </section>
        ${leituras}
        <nav class="navegacao-ep" aria-label="Outros episódios">
          <span>${anterior ? `<a href="${linkEpisodio(anterior)}">← EP. ${anterior.numero}</a>` : ""}</span>
          <a href="episodios.html">Todos os episódios</a>
          <span>${proximo ? `<a href="${linkEpisodio(proximo)}">EP. ${proximo.numero} →</a>` : ""}</span>
        </nav>
      </div>
      <aside class="lateral">
        <h3>Nesta conversa</h3>
        <ul class="pessoas">
          ${pessoas.map(p => `<li>${avatar(p)}<span>${esc(p.nome)}<br>
            <a class="link-seta" href="https://www.instagram.com/${p.instagram}" target="_blank" rel="noopener">@${p.instagram}</a></span></li>`).join("")}
        </ul>
      </aside>
    </div>`;
}

/* ---------- Sobre ---------- */
function montarEquipe() {
  document.getElementById("equipe").innerHTML = Object.values(EQUIPE).map(p => {
    const iniciais = p.nome.split(" ").map(s => s[0]).slice(0, 2).join("");
    const foto = p.foto
      ? `<img src="${p.foto}" alt="${esc(p.nome)}" loading="lazy">`
      : `<div class="sem-foto" aria-hidden="true">${iniciais}</div>`;
    return `<div class="membro">${foto}
      <h3>${esc(p.nome)}</h3>
      <p>${esc(p.bio)}</p>
      <p><a href="https://www.instagram.com/${p.instagram}" target="_blank" rel="noopener">@${p.instagram}</a></p>
    </div>`;
  }).join("");
}

montarMoldura();
({ inicio: montarInicio, episodios: montarEpisodios, episodio: montarEpisodio, sobre: montarEquipe }
  [document.body.dataset.pagina] || (() => {}))();
