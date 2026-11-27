/* Monta a página a partir de js/dados.js. Normalmente você não precisa mexer aqui. */
(function () {
  var D = window.SITE;
  if (!D) return;

  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'text') el.textContent = attrs[k];
      else if (attrs[k] !== '' && attrs[k] != null) el.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) el.appendChild(c); });
    return el;
  }
  function ext(href) { return /^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {}; }
  function link(cls, texto, href) {
    var a = { class: cls, href: href, text: texto }, e = ext(href);
    a.target = e.target; a.rel = e.rel;
    return h('a', a);
  }
  // "texto [destaque]" -> texto com <em>
  function comDestaque(el, s) {
    s.split(/(\[[^\]]+\])/).forEach(function (p) {
      if (/^\[.*\]$/.test(p)) el.appendChild(h('em', { text: p.slice(1, -1) }));
      else if (p) el.appendChild(document.createTextNode(p));
    });
    return el;
  }
  function wrap(kids) { return h('div', { class: 'wrap' }, kids); }
  function secao(cls, id, kids) { return h('section', { class: 'sec ' + cls, id: id }, [wrap(kids)]); }
  function cab(etiqueta, titulo, texto) {
    return [
      h('div', { class: 'eyebrow', text: etiqueta }),
      h('h2', { class: 'display', text: titulo }),
      texto ? h('p', { class: 'sub', text: texto }) : null
    ];
  }

  var root = document.getElementById('app');
  root.textContent = '';

  /* topo + hero */
  var hero = h('header', { class: 'sec sec-hero' }, [
    wrap([
      h('div', { class: 'topo' }, [
        h('a', { class: 'marca display', href: '#', text: D.nome }),
        h('nav', { class: 'menu', 'aria-label': 'Principal' }, [
          h('a', { href: '#projetos', text: 'Projetos' }),
          h('a', { href: '#processo', text: 'Como trabalho' }),
          h('a', { href: '#contato', text: 'Contato' })
        ])
      ]),
      h('div', { class: 'hero' }, [
        h('div', { class: 'eyebrow sobe', text: D.hero.etiqueta }),
        comDestaque(h('h1', { class: 'display sobe' }), D.hero.titulo),
        h('hr', { class: 'filete sobe' }),
        h('p', { class: 'lead sobe', text: D.hero.texto }),
        h('div', { class: 'botoes sobe' }, [
          link('btn cheio', D.hero.botaoPrincipal, '#projetos'),
          link('btn vazio', D.hero.botaoSecundario, '#contato')
        ])
      ])
    ])
  ]);
  root.appendChild(hero);

  /* destaques */
  var lista = h('div', { class: 'destaques' }, D.destaques.projetos.map(function (p, i) {
    var midia = h('div', { class: 'proj-midia' }, [
      p.imagem
        ? h('img', { src: p.imagem, alt: p.imagemAlt || p.nome, loading: 'lazy' })
        : h('div', { class: 'placa' }, [
            h('div', { class: 'num', text: '0' + (i + 1) }),
            h('div', { class: 'nome display', text: p.nome })
          ])
    ]);
    var texto = h('div', {}, [
      h('span', { class: 'tag', text: p.tipo }),
      h('h3', { class: 'display', text: p.nome }),
      h('p', { text: p.descricao }),
      h('ul', {}, (p.pontos || []).map(function (t) { return h('li', { text: t }); })),
      p.link ? link('link', p.linkTexto + ' ↗', p.link) : null
    ]);
    return h('article', { class: 'proj' }, [midia, texto]);
  }));
  root.appendChild(secao('sec-proj', 'projetos', cab(D.destaques.etiqueta, D.destaques.titulo, D.destaques.texto).concat([lista])));

  /* mais projetos */
  var minis = h('div', { class: 'outros' }, D.mais.projetos.map(function (p) {
    return h('article', { class: 'mini' }, [
      p.imagem ? h('img', { src: p.imagem, alt: p.imagemAlt || p.nome, loading: 'lazy' }) : null,
      h('div', { class: 'corpo' }, [
        h('span', { class: 'estado', text: p.estado }),
        h('h3', { class: 'display', text: p.nome }),
        h('p', { text: p.descricao }),
        p.nota ? h('p', { class: 'nota', text: p.nota }) : null
      ])
    ]);
  }));
  root.appendChild(secao('sec-mais', 'mais', cab(D.mais.etiqueta, D.mais.titulo).concat([minis])));

  /* processo */
  var passos = h('div', { class: 'passos' }, D.processo.passos.map(function (p, i) {
    return h('div', { class: 'passo' }, [
      h('div', { class: 'n display', text: String(i + 1) }),
      h('h3', { class: 'display', text: p.titulo }),
      h('p', { text: p.texto })
    ]);
  }));
  root.appendChild(secao('sec-proc', 'processo', cab(D.processo.etiqueta, D.processo.titulo).concat([passos])));

  /* contato */
  var c = D.contato, botoes = [];
  if (c.whatsapp) botoes.push(link('btn cheio', c.whatsappTexto, 'https://wa.me/' + c.whatsapp.replace(/\D/g, '')));
  if (c.github) botoes.push(link('btn ' + (c.whatsapp ? 'vazio' : 'cheio'), 'GitHub', c.github));
  var sc = secao('sec-contato contato', 'contato', [
    h('div', { class: 'eyebrow', text: c.etiqueta }),
    h('h2', { class: 'display', text: c.titulo }),
    h('p', { text: c.texto }),
    h('div', { class: 'botoes' }, botoes)
  ]);
  sc.appendChild(h('footer', {}, [wrap([
    document.createTextNode(c.rodape + ' · '),
    link('', 'código-fonte deste site', 'https://github.com/mende-debug/isaacmendes')
  ])]));
  root.appendChild(sc);
})();
