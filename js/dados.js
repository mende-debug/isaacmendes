/* =====================================================================
   CONTEÚDO DO PORTFÓLIO — é aqui que você edita os textos.
   Funciona para as duas versões (index.html e roxo-branco.html).
   Regras simples:
   - Mexa só no que está entre aspas "..." e não apague vírgulas nem chaves.
   - Para adicionar um projeto, copie um bloco { ... }, cole logo abaixo
     (com vírgula depois dele) e troque os textos.
   - "imagem": caminho de um print dentro da pasta do site, ex.:
     "assets/crm-flow.png". Se ficar vazio "", aparece uma placa roxa com o nome.
   ===================================================================== */

window.SITE = {

  nome: "Isaac Mendes",

  hero: {
    etiqueta: "Sites · Sistemas · Agentes de IA",
    // Para destacar uma palavra em itálico, coloque entre [colchetes]
    titulo: "Sites e sistemas que saem do papel e [funcionam].",
    texto: "Crio sites, sistemas e agentes de IA sob medida para negócios reais, do primeiro rascunho até o link no ar.",
    botaoPrincipal: "Ver projetos",
    botaoSecundario: "Falar comigo"
  },

  destaques: {
    etiqueta: "Trabalhos recentes",
    titulo: "Projetos em destaque",
    texto: "Sites para clientes e ferramentas que eu mesmo criei em 2026.",
    projetos: [
      {
        tipo: "Landing page",
        nome: "Art Cortes",
        descricao: "Uma página com a cara do negócio do Airton: fundo preto em degradê, pouca animação e texto escrito na linguagem de quem vai ler.",
        pontos: [
          "Pensada primeiro para o celular",
          "Texto específico, sem frase genérica",
          "No ar em endereço próprio"
        ],
        linkTexto: "Ver o site",
        link: "https://art-cortes.pages.dev",
        imagem: ""
      },
      {
        tipo: "Sistema",
        nome: "CRM Flow",
        descricao: "Um app que mostra, em poucos toques, como fica o pagamento de cada cliente. Dá para simular o fluxo, gerar o PDF e mandar tudo pelo WhatsApp.",
        pontos: [
          "Simulador de fluxo de pagamento",
          "Relatório em PDF pronto para enviar",
          "Envio direto pelo WhatsApp"
        ],
        linkTexto: "Ver no GitHub",
        link: "https://github.com/mende-debug",
        imagem: ""
      },
      {
        tipo: "Ferramenta",
        nome: "Radar de Leads",
        descricao: "Uma ferramenta para achar negócios locais que ainda não têm um bom site e já levar uma demonstração pronta para a primeira conversa.",
        pontos: [
          "Lista de potenciais clientes",
          "Site de demonstração para cada negócio",
          "Abordagem com algo concreto na mão"
        ],
        linkTexto: "Ver no GitHub",
        link: "https://github.com/mende-debug/radar-de-leads",
        imagem: ""
      },
      {
        tipo: "Landing page",
        nome: "Rede Visual+",
        descricao: "A página do portfólio 2026 da Rede Visual+, feita com fotos reais dos produtos e do atendimento e animações leves.",
        pontos: [
          "Fotos reais, sem banco de imagem",
          "Projeto Embaixadores incluído",
          "Leve e pronta para o celular"
        ],
        linkTexto: "Ver o site",
        link: "rede-visual/",
        imagem: "rede-visual/assets/real/estande.webp",
        imagemAlt: "Estande da Rede Visual+ com armações de óculos"
      }
    ]
  },

  mais: {
    etiqueta: "Mais projetos",
    titulo: "Protótipos e primeiros sistemas",
    projetos: [
      {
        estado: "No ar",
        nome: "Avaliação Física",
        descricao: "Sistema para personal trainers acompanharem a evolução dos clientes, com 5 protocolos de cálculo e fotos de progresso lado a lado.",
        nota: "",
        imagem: "assets/avaliacao-fisica.png",
        imagemAlt: "Tela do Avaliação Física com ficha de cliente e gráfico de evolução"
      },
      {
        estado: "Protótipo",
        nome: "Nova, assistente de IA",
        descricao: "Assistente que organiza tarefas e finanças de um pequeno negócio por chat e lê até comprovantes de pagamento.",
        nota: "Bella Massa é um negócio fictício, usado como prova de conceito.",
        imagem: "assets/nova-demo.png",
        imagemAlt: "Chat da Nova respondendo sobre finanças e tarefas"
      },
      {
        estado: "Protótipo",
        nome: "Empire Streetwear",
        descricao: "Loja virtual de estudo com busca, filtros, carrinho e checkout, sem depender de plataforma pronta.",
        nota: "Loja demonstrativa, não realiza vendas reais.",
        imagem: "assets/empire-streetwear.png",
        imagemAlt: "Catálogo da Empire Streetwear com camisetas e bonés"
      }
    ]
  },

  processo: {
    etiqueta: "Como trabalho",
    titulo: "Três etapas, sem enrolação",
    passos: [
      { titulo: "Entendo o seu negócio", texto: "Converso com você, olho o que já existe e só pergunto o que não consigo descobrir sozinho." },
      { titulo: "Construo e mostro cedo", texto: "Você vê o resultado logo, pede os ajustes e nada vai ao ar sem a sua aprovação." },
      { titulo: "Coloco no ar", texto: "Publico com endereço próprio e deixo tudo funcionando no celular e no computador." }
    ]
  },

  contato: {
    etiqueta: "Contato",
    titulo: "Vamos tirar a sua ideia do papel?",
    texto: "Me conte em poucas linhas o que você precisa e eu respondo com os próximos passos.",
    // WhatsApp só com números, com país e DDD. Exemplo: "5511999999999".
    // Se ficar vazio "", o botão do WhatsApp não aparece.
    whatsapp: "",
    whatsappTexto: "Chamar no WhatsApp",
    github: "https://github.com/mende-debug",
    rodape: "Isaac Mendes"
  }
};
