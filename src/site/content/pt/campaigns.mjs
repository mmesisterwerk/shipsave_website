export default {
  "report": {
    "slug": "analisar-codigos-desconto-shopify",
    "title": "Como analisar códigos de desconto na Shopify",
    "metaTitle": "Códigos de desconto e reembolsos na Shopify",
    "kicker": "Resultados",
    "intro": "Três clientes utilizaram um código e pagaram um total de 270 €. Uma semana depois, fez um reembolso de 30 €. Os pagamentos após o reembolso somam 240 €. Para perceber que parte da série já foi utilizada, consulte o número de códigos usados.",
    "description": "Compare as utilizações dos códigos com os pagamentos após reembolsos. Separe descontos em produtos e portes sem contar a mesma encomenda duas vezes.",
    "sections": [
      {
        "id": "native",
        "title": "Onde consultar as vendas por código na Shopify",
        "body": [
          "Nos relatórios da Shopify, procure as vendas por código de desconto. Selecione as datas da campanha e confirme se a linha corresponde ao nome do desconto ou a um código individual. O relatório inclui os artigos abrangidos. Se alguém comprar uma mochila com desconto e uma garrafa ao preço normal, o pagamento inclui os dois artigos, mesmo que o relatório mostre apenas a mochila.",
          {
            "note": "Uma encomenda com vários descontos pode aparecer em várias linhas. Confira os números de encomenda antes de somar os resultados das campanhas."
          }
        ]
      },
      {
        "id": "case",
        "title": "Três encomendas e um reembolso parcial",
        "body": [
          "Cada código oferece 10% nos produtos e portes padrão gratuitos no valor de 4,90 €. Os preços incluem impostos. Só a segunda encomenda tem um reembolso parcial.",
          {
            "table": {
              "head": [
                "Código",
                "Produtos",
                "Pago",
                "Reembolso",
                "Saldo"
              ],
              "rows": [
                [
                  "01",
                  "80 €",
                  "72 €",
                  "0 €",
                  "72 €"
                ],
                [
                  "02",
                  "100 €",
                  "90 €",
                  "30 €",
                  "60 €"
                ],
                [
                  "03",
                  "120 €",
                  "108 €",
                  "0 €",
                  "108 €"
                ],
                [
                  "Total",
                  "300 €",
                  "270 €",
                  "30 €",
                  "240 €"
                ]
              ]
            }
          },
          "Os descontos originais de 30 € nos produtos e de 14,70 € nos portes já foram deduzidos. Após o reembolso, o pagamento médio é de 80 € por encomenda. Consulte a fatura da transportadora para saber o custo real do envio."
        ]
      },
      {
        "id": "rates",
        "title": "Que percentagem dos códigos foi utilizada?",
        "body": [
          "Dos dez códigos criados, só seis foram enviados numa [newsletter](guide:newsletter). Três utilizações resultam em duas taxas diferentes.",
          {
            "table": {
              "head": [
                "Indicador",
                "Cálculo",
                "Taxa"
              ],
              "rows": [
                [
                  "Parte da série utilizada",
                  "3 em 10 criados",
                  "30%"
                ],
                [
                  "Utilização dos códigos enviados",
                  "3 em 6 enviados",
                  "50%"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Interpretar os dados da DealDuo",
        "body": [
          "Selecione o período no fuso horário da loja. As encomendas canceladas ficam de fora. O reembolso altera o valor no dia da encomenda original. Repita a análise no fim do prazo de devolução. O CSV diário agrupa encomendas, pagamentos após reembolsos, os dois descontos originais e valores reembolsados.",
          "As duas primeiras encomendas ocorreram no mesmo dia. O CSV mostra 132 € no primeiro dia e 108 € no segundo. Consulte o pagamento por código na aplicação. Com dois códigos, o valor total aparece em ambos e conta apenas uma vez no total geral.",
          "A medição começa na primeira consulta das estatísticas. Uma utilização comunicada com atraso pode surgir no dia seguinte. Um travessão indica um dado em falta. Os valores de hoje são provisórios.",
          "A classificação Pro inclui as utilizações desde o início. Para comparar períodos são necessários registos completos. As encomendas com mais de 60 dias exigem uma autorização adicional da Shopify."
        ]
      },
      {
        "id": "checklist",
        "title": "Comparar duas séries",
        "body": [
          "Crie uma [série por canal](guide:bulk). Dê às duas campanhas o mesmo prazo para devoluções e verifique cancelamentos, encomendas de teste e duplicados.",
          {
            "ol": [
              "Registe quantos códigos criou e quantos enviou.",
              "Se criou dez códigos, enviou seis e três foram utilizados, utilizou 30% da série e 50% dos códigos enviados.",
              "Compare períodos de igual duração. Divida 240 € por seis para obter 40 € por código enviado."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "Posso somar os pagamentos por código?",
        "a": "Quando uma encomenda tem dois códigos, o valor total aparece em ambos. O total geral conta essa encomenda uma única vez."
      },
      {
        "q": "O que mede o desconto nos portes?",
        "a": "Mede a poupança do cliente. O custo cobrado pela transportadora pode ser diferente."
      },
      {
        "q": "Que período posso analisar?",
        "a": "O plano Free inclui até 14 dias de encomendas e sete de utilizações. O Pro mostra até 90 dias de utilizações desde a primeira medição. O histórico de encomendas depende das permissões da Shopify."
      },
      {
        "q": "Cada utilização representa uma venda adicional?",
        "a": "Alguns clientes comprariam mesmo sem desconto. Compare dois grupos escolhidos ao acaso, com e sem oferta, para estimar a diferença."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Relatórios de vendas",
        "href": "https://help.shopify.com/pt-BR/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Exportar descontos",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Calcular a taxa de utilização dos códigos",
      "labels": [
        "Criados",
        "Distribuídos",
        "Utilizados"
      ],
      "results": [
        "Dos códigos criados",
        "Dos códigos distribuídos",
        "Por distribuir"
      ],
      "reset": "Carregar exemplo",
      "error": "Use números inteiros a partir de zero. Não pode utilizar mais códigos do que distribuiu nem distribuir mais do que criou.",
      "download": "Transferir o exemplo de relatório diário (CSV)",
      "columns": [
        "Data",
        "Encomendas",
        "Pagamentos após reembolsos",
        "Descontos nos produtos",
        "Descontos nos portes",
        "Reembolsos"
      ]
    }
  },
  "bulk": {
    "title": "Como criar até 1 000 códigos de desconto em série na Shopify",
    "metaTitle": "Criar códigos de desconto em série na Shopify",
    "description": "Gere códigos Shopify de utilização única, confira o CSV e atribua um código diferente a cada encomenda ou subscritor da newsletter.",
    "intro": "Vai enviar 1 000 encomendas. Cada cartão deve oferecer 10% de desconto na próxima compra e portes padrão grátis com um só código. Defina as condições uma vez, crie os códigos em série e confira o ficheiro antes da impressão.",
    "sections": [
      {
        "id": "choice",
        "title": "Um código para 1 000 compras ou 1 000 códigos únicos?",
        "body": [
          "Se alguém publicar o código comum num fórum, outras pessoas podem esgotar o limite da campanha. Se partilhar um código de utilização única, só uma pessoa poderá usá-lo.",
          {
            "table": {
              "head": [
                "Objetivo",
                "Configuração",
                "Verificação"
              ],
              "rows": [
                [
                  "Oferta pública",
                  "Código comum",
                  "Limite total de utilizações"
                ],
                [
                  "Um vale por encomenda",
                  "Um código por cartão",
                  "Cada posição tem um código diferente"
                ],
                [
                  "Um benefício por cliente",
                  "Limite adicional por cliente",
                  "Teste dois códigos na mesma conta"
                ]
              ]
            }
          },
          {
            "note": "Um código único pode ser partilhado. Sem uma restrição por cliente, uma pessoa com dois códigos pode usá-los em duas compras distintas."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Preparar a série na Shopify",
        "body": [
          {
            "ol": [
              "Separe os cartões das campanhas de e-mail para comparar os resultados de cada canal.",
              "Na DealDuo Pro, escolha um desconto em produtos ou combine-o com portes grátis. Neste exemplo, aplique 10% à encomenda e ofereça apenas os portes padrão. O envio expresso continua a ser pago.",
              "Confirme as datas e o fuso horário da loja. Use um código de teste separado com as mesmas condições para manter os 1 000 códigos disponíveis.",
              "Indique a quantidade e um prefixo como CAIXA. Cada série Pro aceita de 2 a 1 000 códigos. Aguarde a confirmação da Shopify.",
              "Exporte o CSV. Conte os códigos preenchidos e depois os valores únicos, sem o cabeçalho. Ambos os resultados devem ser 1 000."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Quantas séries são necessárias para 1 500 cartões?",
        "body": [
          "Use dois prefixos com condições iguais para identificar as caixas. Procure duplicados no conjunto dos dois ficheiros.",
          {
            "table": {
              "head": [
                "Cartões",
                "Séries Pro",
                "Códigos distintos"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1 000",
                  "1 × 1 000",
                  "1 000"
                ],
                [
                  "1 500",
                  "1 × 1 000 + 1 × 500",
                  "1 500"
                ]
              ]
            }
          },
          "A [API Admin da Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) aceita até 250 códigos por pedido nesta operação. Uma aplicação pode fazer vários pedidos para uma série. Não precisa de dividir manualmente os 1 000 cartões em quatro ficheiros."
        ]
      },
      {
        "id": "editor",
        "title": "Conferir o CSV antes de imprimir",
        "body": [
          "Importe o ficheiro da DealDuo em UTF-8 com ponto e vírgula como separador. Leia os códigos como texto para conservar os zeros iniciais. Guarde o original com os estados e as utilizações. Atribua as posições de impressão numa cópia.",
          {
            "table": {
              "head": [
                "Posição",
                "Exemplo de código"
              ],
              "rows": [
                [
                  "0001",
                  "CAIXA-7QBK"
                ],
                [
                  "0002",
                  "CAIXA-M9XR"
                ],
                [
                  "0003",
                  "CAIXA-4NDT"
                ]
              ]
            }
          },
          "Compare o primeiro cartão, um do meio e o último com as linhas correspondentes. Se todos mostrarem CAIXA-7QBK, a impressão em série está a repetir o primeiro registo.",
          {
            "note": "A Shopify permite [exportar descontos para CSV](https://help.shopify.com/pt-BR/manual/discounts/export-discount-codes). A mesma função não importa códigos. Uma lista de caracteres aleatórios por si só não cria descontos válidos no pagamento."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Retomar uma série interrompida",
        "body": [
          "Se a Shopify confirmar 749 de 1 000 códigos, verifique se o processamento continua antes de retomar a série original. Quando terminar, faltam 251 códigos. Confira novamente todos os valores.",
          "Registe os cartões enviados. Um código por utilizar pode já estar a caminho. Para o e-mail, consulte o [guia de newsletters](guide:newsletter). No fim da campanha, [analise os pagamentos por código](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "Posso gerar estes códigos gratuitamente?",
        "a": "A Shopify permite criar um código comum. A DealDuo Free admite um código individual ativo. As séries de 2 a 1 000 códigos exigem o plano Pro."
      },
      {
        "q": "Posso carregar a minha própria lista de códigos?",
        "a": "Para valores predefinidos, use uma solução de importação compatível ou a API Admin. Neste exemplo, a DealDuo gera novos códigos."
      },
      {
        "q": "São precisos dois vales para oferecer os portes?",
        "a": "Uma oferta combinada aplica os dois benefícios com um só código. Confirme a tarifa num carrinho elegível."
      },
      {
        "q": "O que acontece aos códigos distribuídos se passar para o plano Free?",
        "a": "As séries Pro ficam em pausa no fim do período pago. Mantenha o Pro até à data de validade anunciada."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Limites de utilização",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Exportar descontos",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Enviar códigos de desconto Shopify únicos na newsletter",
    "metaTitle": "Códigos de desconto Shopify para newsletters",
    "description": "Planeie uma campanha com um código Shopify por subscritor, um modelo de e-mail, três testes de compra e um exemplo de taxa de utilização.",
    "intro": "Uma cliente recebe um vale na segunda-feira e um lembrete na quinta-feira. O código é o mesmo nas duas mensagens? Guarde a associação antes do primeiro envio para evitar vales duplicados e medir a campanha.",
    "sections": [
      {
        "id": "case",
        "title": "Quantos códigos novos são precisos?",
        "body": [
          "A lista tem 500 linhas, incluindo 20 duplicadas. Trinta pessoas já têm um código válido por utilizar nesta campanha. O lembrete deve apresentar esse mesmo código.",
          {
            "table": {
              "head": [
                "Etapa",
                "Cálculo",
                "Resultado"
              ],
              "rows": [
                [
                  "Remover duplicados",
                  "500 − 20",
                  "480 contactos"
                ],
                [
                  "Manter atribuições",
                  "480 − 30",
                  "450 códigos novos"
                ],
                [
                  "Separar os grupos",
                  "450 + 30",
                  "480 destinatários"
                ]
              ]
            }
          },
          "Envie a primeira mensagem aos 450 novos contactos. Reserve o lembrete para os outros 30. Antes de cada envio, reveja as anulações de subscrição e os endereços bloqueados."
        ]
      },
      {
        "id": "checklist",
        "title": "Associar o código Shopify ao destinatário",
        "body": [
          {
            "ol": [
              "Defina a oferta. Neste exemplo, são 10% de desconto em mochilas a partir de 60 € em mochilas e portes padrão grátis na Alemanha. O envio expresso tem um custo adicional.",
              "Crie uma [série de 450 códigos de utilização única](guide:bulk) na DealDuo Pro. Escolha um prefixo e defina o fim da campanha no fuso horário da loja.",
              "Guarde o identificador do contacto, a campanha e o código em conjunto. Use um campo ou uma lista por campanha para manter as atribuições anteriores.",
              "Envie mensagens de teste a dois contactos com códigos reservados. Cada um deve receber um código diferente e voltar a ver o seu numa segunda mensagem.",
              "Suspenda o envio se o campo estiver vazio e procure duplicados. Um código público de substituição permitiria contornar o limite de utilização."
            ]
          },
          "A DealDuo gera os códigos. A plataforma de e-mail distribui-os. Para [carregar cupões no Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), copie os códigos disponíveis para um CSV com uma única coluna chamada **Coupon**. Mantenha o estado e as utilizações no original. Confirme a aceitação das 450 linhas. Escolha entre uma reserva de cupões e um campo fixo por contacto."
        ]
      },
      {
        "id": "editor",
        "title": "Modelo de e-mail com desconto e portes grátis",
        "body": [
          "**Assunto** · A sua próxima mochila chega com portes grátis",
          "**Pré-visualização** · Poupe 10% a partir de 60 € em mochilas e receba a encomenda com portes padrão grátis na Alemanha.",
          "**Mensagem** · Já planeou o próximo passeio? Até domingo, 14 de março de 2027, às 23h59, hora de Berlim, aproveite 10% de desconto em mochilas ao gastar pelo menos 60 € nesta categoria. Introduza o código de utilização única **[O SEU CÓDIGO]** no pagamento. Oferecemos os portes padrão na Alemanha. O envio expresso tem um custo adicional.",
          "**Botão** · Ver mochilas",
          "Substitua o marcador pelo campo de cupão e ligue o botão à coleção. Se usar uma ligação de desconto, confirme que contém o código da mensagem. Um parâmetro como utm_campaign=mochilas_marco identifica o tráfego. Deixe o código pessoal fora desse parâmetro."
        ]
      },
      {
        "id": "tests",
        "title": "Três carrinhos para testar antes do envio",
        "body": [
          "Neste exemplo os portes padrão na Alemanha custam 4,90 €. Para o mínimo contam apenas as mochilas antes do desconto.",
          {
            "table": {
              "head": [
                "Carrinho",
                "Envio",
                "Resultado esperado"
              ],
              "rows": [
                [
                  "Mochila de 59 € e garrafa de 12 €",
                  "Padrão",
                  "Sem desconto, portes de 4,90 €"
                ],
                [
                  "Mochila de 60 €",
                  "Padrão",
                  "6 € de desconto, portes grátis"
                ],
                [
                  "Mochila de 80 €",
                  "Expresso",
                  "8 € de desconto, tarifa expresso normal"
                ]
              ]
            }
          },
          "Conclua uma compra de teste com um código separado. Tente voltar a utilizá-lo e confirme a validade com outra oferta de curta duração."
        ]
      },
      {
        "id": "measure",
        "title": "Enviar o lembrete e avaliar a campanha",
        "body": [
          "Atualize as utilizações antes do lembrete e conte com possíveis atrasos. Exclua quem já comprou. Envie aos restantes contactos o código original com a data limite.",
          "**Assunto do lembrete** · O seu vale para mochilas termina no domingo",
          "Se as 450 mensagens iniciais foram entregues e 45 códigos utilizados, a taxa é **45 ÷ 450 = 10%**. Os 30 códigos anteriores ficam de fora. Um lembrete com o mesmo código não aumenta o número de códigos distribuídos.",
          "Compare os [pagamentos após reembolsos e os descontos nos portes](guide:report). Para testar os portes grátis, divida os destinatários aleatoriamente em dois grupos. Mantenha os produtos, o desconto, as datas e a hora de envio. Compare os pagamentos por primeiro e-mail entregue e os custos reais de transporte."
        ]
      }
    ],
    "questions": [
      {
        "q": "Preciso de uma newsletter por destinatário?",
        "a": "Um modelo com um campo dinâmico é suficiente. Teste a mensagem final com dois contactos."
      },
      {
        "q": "É possível reencaminhar o vale?",
        "a": "Sim. A primeira pessoa elegível pode utilizá-lo. Restrinja os clientes abrangidos nas ofertas exclusivas."
      },
      {
        "q": "O que faço aos códigos de e-mails devolvidos?",
        "a": "Separe-os e investigue a causa antes de os voltar a atribuir, mesmo que a Shopify os mostre como disponíveis."
      },
      {
        "q": "Porque diferem os cliques e as utilizações?",
        "a": "Um cliente pode clicar e comprar sem o código ou introduzi-lo sem clicar. Meça os dois indicadores em separado."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Carregar cupões",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Códigos de desconto",
        "href": "https://help.shopify.com/pt-BR/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
