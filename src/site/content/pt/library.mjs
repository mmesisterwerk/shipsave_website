export const appTitle = "Aplicação Shopify para juntar desconto e portes grátis num só código";
export const appDescription = "A DealDuo é uma aplicação para a Shopify em desenvolvimento. Com um só código, poderá oferecer um desconto percentual ou de valor fixo na encomenda e portes grátis nos métodos de envio selecionados. Já pode usar o simulador gratuito sem instalar nada.";
export const updates = [
  {
    "key": "code",
    "intro": "A Shopify permite combinar descontos compatíveis na encomenda e nos portes. Se ambas as vantagens dependerem da introdução do mesmo código, uma aplicação pode reunir os dois tipos de desconto num só código.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Um vale de desconto e uma carrinha de entregas com um visto representam as duas vantagens."
    },
    "sources": [
      {
        "label": "Ajuda da Shopify sobre a combinação de descontos (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-combinations"
      },
      {
        "label": "Documentação da Shopify sobre descontos criados por aplicações (em inglês)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "O desconto na encomenda funciona, mas os portes continuam a ser cobrados? Confirme se a tarifa escolhida está disponível para a morada de entrega e se está abrangida pela promoção. Depois, teste o valor mínimo sem outros códigos.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Uma lupa ao lado de uma carrinha de entregas ilustra a verificação do método de envio."
    },
    "sources": [
      {
        "label": "Ajuda da Shopify sobre portes grátis (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Ajuda da Shopify sobre a combinação de descontos (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-portes-gratis-excluir-expresso",
    "kicker": "Regras de envio",
    "title": "Como oferecer portes grátis apenas no envio normal na Shopify",
    "metaTitle": "Portes grátis na Shopify sem incluir o envio expresso",
    "description": "Defina um limite para as tarifas de envio na Shopify e saiba quando o preço não basta para excluir o envio expresso.",
    "teaser": "Descubra se um limite de preço basta para excluir o envio expresso em todas as zonas.",
    "intro": "Se o envio expresso for sempre mais caro do que o normal, exclua do desconto na Shopify as tarifas acima de um determinado valor. Se os intervalos de preços se sobrepuserem, precisa de uma regra por método de envio.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Escolha um limite comum",
        "body": [
          "Compare o preço mais alto do envio normal com o preço mais baixo do envio expresso de todas as zonas abrangidas. Um único limite só funciona se o primeiro for inferior ao segundo.",
          "Se o envio normal custar 4,90 € e o expresso 12,90 €, ative a opção de excluir tarifas acima de um determinado valor no desconto de portes grátis e introduza 5 €."
        ]
      },
      {
        "title": "Identifique as exceções",
        "body": [
          "Noutra zona, o envio normal custa 6 € e uma transportadora local cobra 5 € pelo envio expresso. Com um limite de 6 €, ambos os envios seriam gratuitos. A regra da tarifa mais baixa escolheria o envio expresso.",
          "Se promete portes grátis apenas no envio normal, selecione essa tarifa pelo nome. Esta opção está prevista na DealDuo."
        ]
      },
      {
        "title": "Confirme o total a pagar",
        "body": [
          "Teste o mesmo carrinho em cada zona. Numa compra de 80 € com 10% de desconto, o total deverá ser 72 € com envio normal gratuito ou 84,90 € com envio expresso de 12,90 €.",
          "Experimente também uma morada onde só esteja disponível o envio expresso. O cliente deve manter o desconto na encomenda e pagar os portes na íntegra."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Envio normal incluído e envio expresso com custo adicional."
    },
    "sources": [
      {
        "label": "Ajuda da Shopify sobre portes grátis (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Documentação da Shopify sobre descontos criados por aplicações (em inglês)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "calcular-valor-minimo-portes-gratis",
    "kicker": "Rentabilidade",
    "title": "Como calcular o valor mínimo para oferecer portes grátis com desconto",
    "metaTitle": "Valor mínimo para portes grátis com desconto na Shopify",
    "description": "Calcule o valor mínimo da encomenda com base na margem, no custo de envio e na contribuição pretendida. Compare 10% de desconto com 8 € de desconto fixo.",
    "teaser": "Saiba quanto precisa de vender por encomenda para cobrir os portes e manter a contribuição pretendida.",
    "intro": "Divida a soma do custo de envio e da contribuição pretendida pela diferença entre a margem bruta percentual e a percentagem de desconto. Use preços sem IVA, antes do desconto, e assuma uma margem constante.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Comece pelos custos reais",
        "body": [
          "Se vende por 100 € artigos que lhe custam 60 €, a margem bruta é de 40%. Depois de um desconto de 10%, sobram 30 € antes dos portes. Considere o custo real do envio, mesmo que cobre menos ao cliente.",
          "Suponha que o transporte e a embalagem custam 5 € e que pretende ficar com 13 € por encomenda. Neste exemplo, não incluímos outros custos variáveis."
        ]
      },
      {
        "title": "Compare os dois tipos de desconto",
        "body": [
          "Com 10% de desconto, o mínimo é **(5 € + 13 €) ÷ (0,40 − 0,10) = 60 €**. Aos 60 € subtraem-se 36 € de custo dos artigos, 6 € de desconto e 5 € de portes. Sobram 13 €.",
          "Se o desconto for de 8 € fixos, some esse valor ao numerador. **(5 € + 13 € + 8 €) ÷ 0,40 = 65 €**. A encomenda tem de valer mais 5 €."
        ]
      },
      {
        "title": "Verifique os pressupostos",
        "body": [
          "Repita o cálculo com artigos de margem inferior e inclua as comissões de pagamento e os custos previstos com devoluções. Se o desconto percentual igualar ou ultrapassar a margem, aumentar o mínimo não cobrirá os portes neste modelo.",
          "Ajuste o valor sem IVA à forma como apresenta os preços na loja. O simulador da DealDuo compara os totais a pagar pelo cliente e não conhece os seus custos de aquisição."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Calculadora e gráfico de barras com uma linha a indicar o valor mínimo."
    },
    "sources": [
      {
        "label": "Shopify sobre custos de envio e margens (em inglês)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Ajuda da Shopify sobre portes grátis (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-desconto-primeira-encomenda",
    "kicker": "Novos clientes",
    "title": "Como limitar um desconto na Shopify à primeira encomenda",
    "metaTitle": "Desconto de boas-vindas na Shopify por segmento de clientes",
    "description": "Reserve um código de boas-vindas a clientes sem encomendas anteriores e verifique se os portes grátis também são exclusivos para novos clientes.",
    "teaser": "Perceba por que razão limitar o código a uma utilização por cliente também permite que clientes habituais o utilizem.",
    "intro": "Crie um segmento de clientes na Shopify com a condição `number_of_orders = 0` e limite o desconto a esse segmento. Um cliente habitual que nunca tenha usado o código também cumpre o limite de uma utilização por cliente.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Defina os dois critérios",
        "body": [
          "Guarde o segmento na secção Clientes e selecione-o nas condições de elegibilidade do desconto. Se quiser impedir utilizações repetidas, limite também o código a uma utilização por cliente.",
          "O histórico de encomendas determina quem tem direito ao desconto. O limite de utilização determina quantas vezes cada cliente o pode usar."
        ]
      },
      {
        "title": "Quem beneficia dos portes grátis?",
        "body": [
          "Uma promoção automática de portes grátis para toda a loja pode abranger clientes habituais. Verifique também as condições do desconto nos portes e permita a combinação nas definições de ambos os descontos.",
          "Um código único simplifica a compra. Confirme à parte se a aplicação que utiliza permite selecionar o segmento pretendido."
        ]
      },
      {
        "title": "Faça três testes",
        "body": [
          "Use dois perfis de teste com o mesmo carrinho e a mesma morada de entrega. Ao finalizar a compra, introduza o e-mail ou o número de telefone de cada perfil. Com o código, o perfil sem encomendas deverá obter as duas vantagens e o cliente habitual não deverá obter nenhuma.",
          "Teste também o novo perfil sem código. Se os portes já forem gratuitos, confirme se é isso que pretende antes de enviar a newsletter."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Perfil de cliente com um visto e um vale para a primeira encomenda."
    },
    "sources": [
      {
        "label": "Ajuda da Shopify sobre segmentos de clientes e ligações de desconto (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/managing-discounts"
      },
      {
        "label": "Ajuda da Shopify sobre a combinação de descontos (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "criar-ligacao-desconto-shopify",
    "kicker": "Campanhas de e-mail",
    "title": "Como criar uma ligação de desconto para uma coleção na Shopify",
    "metaTitle": "Aplicar um código de desconto da Shopify através de uma ligação",
    "description": "Crie uma ligação de desconto com redirecionamento para uma coleção, teste o e-mail e saiba que limitações se aplicam aos códigos criados por aplicações.",
    "teaser": "Encaminhe o cliente para a coleção certa com o código já aplicado.",
    "intro": "Copie a ligação de partilha de um código de desconto ativo na Shopify. Acrescente `?redirect=/collections/sale` para abrir a coleção. O cliente continua a ter de cumprir as condições do desconto.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Prepare a ligação",
        "body": [
          "Na secção Descontos, abra o código guardado e copie a ligação de partilha. Substitua o domínio, o código e o caminho da coleção neste exemplo pelos da sua loja.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "O que faz a ligação?",
        "body": [
          "Cada ligação de partilha aplica um desconto. O redirecionamento define a página de destino. Não limita os artigos abrangidos nem acrescenta um segundo desconto nos portes.",
          "Se o código tiver sido criado por uma aplicação de terceiros, o painel de administração da Shopify não disponibiliza esta ligação. Consulte as instruções da aplicação. DUO10 é apenas um exemplo."
        ]
      },
      {
        "title": "Teste o e-mail enviado",
        "body": [
          "Abra um e-mail de teste no telemóvel e use uma nova sessão do navegador. Toque no botão, confirme a coleção e adicione um artigo abrangido pela promoção.",
          "Introduza a morada e verifique em separado o desconto na encomenda e os portes. Repita o teste sem a ligação numa nova sessão para identificar descontos automáticos."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Uma ligação associa uma mensagem de e-mail a um vale de desconto."
    },
    "sources": [
      {
        "label": "Ajuda da Shopify sobre segmentos de clientes e ligações de desconto (português do Brasil)",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/managing-discounts"
      }
    ]
  }
];
