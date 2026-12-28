export default {
  "code": {
    "title": "Comece pela frase que o cliente vai ler",
    "steps": [
      "Escreva o texto da campanha. «10% de desconto em mochilas e portes grátis a partir de 80 €» deixa uma dúvida. Contam todos os artigos do carrinho ou é preciso gastar 80 € em mochilas? Se só as mochilas contarem, indique esse valor na oferta.",
      "Se pretender dar o desconto a partir de 60 € e oferecer os portes a partir de 80 €, experimente um carrinho de 70 €. Entre os dois limites, apenas o preço dos artigos deve baixar. Os portes mantêm-se.",
      "Prepare outro carrinho do mesmo valor com artigos diferentes. Compare o preço de cada linha e o custo de envio em separado. Se olhar apenas para o total, um desconto excessivo nos artigos pode esconder a falta de desconto nos portes."
    ]
  },
  "help": {
    "title": "Identifique o perfil de envio que altera as tarifas",
    "steps": [
      "Retire todos os códigos e introduza a morada de entrega completa. Se já faltar a tarifa, verifique o perfil de envio do produto, a zona e as condições de peso ou preço. Um desconto só pode aplicar-se a serviços disponíveis.",
      "Comece por um artigo físico com stock num local que faça entregas nessa morada. Acrescente os restantes um a um. Quando as opções mudarem, consulte primeiro o perfil do último artigo que adicionou.",
      "Para tarifas calculadas pela transportadora, experimente dois códigos postais da mesma zona com a mesma encomenda. Anote o nome exato do serviço e o preço antes de aplicar o código."
    ]
  },
  "express": {
    "title": "Teste as exceções antes de anunciar a campanha",
    "steps": [
      "Procure o destino com o envio normal mais caro e aquele onde o envio expresso é mais barato. Compare os preços para a mesma embalagem. Repita com uma encomenda mais pesada para verificar se a ordem das tarifas muda.",
      "Defina o limite exatamente no preço do envio normal. Retire o código e repita com um limite inferior em um cêntimo. Só a primeira tentativa deverá dar portes grátis. Escolha um serviço que habitualmente seja pago.",
      "Experimente uma morada sem envio normal. Se a regra estiver associada a esse serviço, o envio expresso mantém o preço habitual. Identifique na campanha as zonas onde a oferta não se aplica."
    ]
  },
  "margin": {
    "title": "Encontre um mínimo adequado à sua gama de produtos",
    "steps": [
      "Escolha três encomendas frequentes. Em cada uma, subtraia o custo de aquisição dos artigos ao valor das vendas sem impostos e divida o resultado por esse valor de vendas. Para uma estimativa prudente, comece pela margem mais baixa.",
      "Separe os custos fixos por volume das comissões proporcionais. Some o custo da embalagem ao montante a recuperar. No caso de uma comissão percentual, confirme sobre que valor o prestador de serviços de pagamento a calcula.",
      "Compare uma encomenda no limite com outra ligeiramente acima. Se o artigo adicional exigir uma segunda caixa, os portes extra podem absorver toda a margem desse artigo. Pondere restringir a oferta a determinadas coleções."
    ]
  },
  "welcome": {
    "title": "Confirme quem pode usar o desconto de boas-vindas",
    "steps": [
      "Defina o que considera uma primeira compra. Para encontrar perfis sem encomendas registadas, experimente um segmento na Shopify com a condição `number_of_orders = 0`. Consulte os membros antes de associar o segmento ao desconto.",
      "Utilize uma ficha de cliente sem encomendas e outra com compras anteriores. A pré-visualização simula a regra. Introduza os dados de teste ao finalizar a compra para confirmar o perfil que a Shopify reconhece.",
      "Teste também o percurso de um visitante sem ficha de cliente. Pode ser diferente do percurso de quem já tem uma conta sem compras. Se for necessário iniciar sessão, explique esse passo no e-mail de boas-vindas."
    ]
  },
  "link": {
    "title": "A ligação abre a página certa mas falta o desconto",
    "steps": [
      "Abra a ligação original numa janela privada. Adicione um artigo elegível depois de chegar à página. Ao finalizar a compra, confirme se ainda tem de escrever o código. A abertura da coleção certa só comprova o redirecionamento.",
      "Envie a versão final do e-mail para o seu endereço com a medição de cliques ativa. Abra a mensagem na aplicação de correio e prossiga no mesmo dispositivo. Mudar do navegador integrado para outro pode iniciar uma nova sessão.",
      "Compare a ligação original com a que recebeu. Se faltar o código, reveja o campo do modelo. Se a Shopify receber o código mas o recusar, confirme as datas e os artigos no carrinho."
    ]
  },
  "bulk": {
    "title": "Prepare a impressão de 1 000 vales de desconto",
    "steps": [
      "Agrupe os vales pelas condições reais da oferta. Se o desconto, as datas e os critérios de acesso coincidirem, basta um lote. Separe as campanhas com públicos ou prazos diferentes. O prefixo identifica o lote, mas não limita quem pode utilizar o código.",
      "Escolha um nome que continue a fazer sentido daqui a alguns meses. Registe o canal, a quantidade e a data de validade no pedido à gráfica. Aguarde a confirmação da criação e verifique se o número de códigos únicos exportados corresponde à tiragem.",
      "Peça uma prova com a primeira e a última linha de dados. Verifique os hífenes, os zeros iniciais e os caracteres semelhantes. Se utilizou um código numa encomenda de teste concluída, retire-o do ficheiro e ajuste a quantidade a imprimir."
    ]
  },
  "csv": {
    "title": "Confira os dados de três ficheiros CSV",
    "steps": [
      "Exporte o lote completo. A seguir, descarregue em separado os códigos utilizados e os que ainda estão por utilizar. Limpe a pesquisa antes de cada exportação filtrada para incluir todas as linhas desse estado.",
      "Compare o número de valores únicos na coluna dos códigos com o número de linhas de dados, excluindo o cabeçalho. Procure cada código do ficheiro completo nos outros dois. Num dado momento, deve constar de apenas um deles.",
      "Uma encomenda entre as transferências pode alterar as contagens. Atualize a lista e repita a comparação numa altura de menor movimento. Guarde a data, a hora e os filtros junto do ficheiro que vai utilizar."
    ]
  },
  "products": {
    "title": "Escolha produtos específicos ou uma coleção",
    "steps": [
      "Selecione produtos para uma lista fixa, por exemplo três mochilas em fim de coleção. Para uma campanha sazonal em que a oferta muda com frequência, considere uma coleção. Verifique as variantes incluídas na seleção.",
      "Escolha um artigo elegível e um excluído de preço semelhante. Troque um pelo outro mantendo artigos elegíveis suficientes para atingir o mínimo. Confirme em que linhas aparece o desconto.",
      "Adicione os dois ao mesmo tempo e veja como se distribui um desconto de valor fixo. Retire depois todos os artigos elegíveis. O produto excluído deve manter o preço normal e perder qualquer benefício de envio associado à seleção."
    ]
  },
  "newsletter": {
    "title": "Mantenha o mesmo código nos lembretes",
    "steps": [
      "Prepare uma cópia de trabalho com duas colunas essenciais, o identificador estável do contacto e o código atribuído. Ordene sempre as linhas completas. Ordenar apenas os códigos pode alterar as atribuições já comunicadas.",
      "Teste o modelo com um campo preenchido e outro vazio. Decida se suspende os envios sem código ou apresenta um texto alternativo. Confirme que a ligação do botão usa o mesmo código que aparece no corpo da mensagem.",
      "Envie um lembrete para o mesmo endereço interno. Deve manter o código inicial. Se o primeiro envio falhar, verifique se esse código continua válido antes de atribuir outro."
    ]
  },
  "customers": {
    "title": "Reserve um gesto comercial para a pessoa certa",
    "steps": [
      "Para compensar um cliente por um incidente pontual, selecione a sua ficha diretamente. Para uma campanha recorrente destinada a um grupo cuja composição muda, prefira um segmento. Reveja os membros antes da ativação.",
      "Se houver nomes iguais, confirme a ficha na Shopify. Escolha um código neutro sem dados pessoais. Restrinja o próprio desconto ao destinatário para que o reencaminhamento da mensagem não alargue o acesso.",
      "Defina uma data de fim e limite o total a uma utilização. Teste o perfil autorizado e depois um perfil excluído sem concluir nenhuma encomenda. Compare os resultados antes de enviar a mensagem."
    ]
  },
  "limits": {
    "title": "Escolha o limite de acordo com a campanha",
    "steps": [
      "Para um único prémio basta uma utilização no total. Se a oferta se destinar aos primeiros 100 compradores, combine um limite global com uma utilização por cliente. Defina o que acontece quando alguém volta a comprar.",
      "Para reservar uma oportunidade a cada pessoa, distribua códigos individuais de utilização única. Guarde a lista de atribuições em separado. O estado indica se o código foi usado, mas não revela a quem se destinava inicialmente.",
      "Conclua uma encomenda de teste e volte a tentar com o mesmo código numa nova compra. A introdução do código no carrinho confirma as condições atuais. A segunda tentativa permite verificar o bloqueio após a utilização."
    ]
  },
  "creator": {
    "title": "Prepare instruções breves para cada parceiro",
    "steps": [
      "Indique o código exato, a coleção, as datas com o fuso horário e as exceções de envio. Inclua uma compra elegível e outra imediatamente abaixo do mínimo. Assim o parceiro consegue esclarecer as dúvidas mais frequentes.",
      "Para uma publicação aberta, use um código partilhado por parceiro. Para distribuir códigos por um grupo limitado, crie um lote próprio. Escolha prefixos distintos se prevê comparar os ficheiros manualmente.",
      "Combine um período de análise e anote quando saiu cada publicação. Se um parceiro começar dois dias depois, compare intervalos com a mesma duração e registe quantos códigos foram efetivamente distribuídos."
    ]
  },
  "schedule": {
    "title": "Defina o último minuto de validade",
    "steps": [
      "Pense na hora que o cliente vai ver. Se a oferta abranger o domingo até às 23h59, o primeiro instante excluído é a segunda-feira às 00h00. Confirme o fuso horário da loja.",
      "Consulte em conjunto as campanhas ativas e agendadas. Uma oferta diária e uma promoção de fim de semana podem sobrepor-se por um único minuto. Verifique as horas guardadas antes de anunciar a mudança.",
      "Teste o mesmo carrinho imediatamente antes e depois do limite. Atualize a página de pagamento entre as tentativas. Um separador aberto pode continuar a mostrar um preço calculado antes do fim da campanha."
    ]
  },
  "debug": {
    "title": "Confirme a causa alterando uma condição de cada vez",
    "steps": [
      "Se o código for recusado de imediato, compare cada caráter com o código guardado no painel de administração. Confirme o fuso horário, as datas e as utilizações disponíveis. Uma campanha agendada pode aparecer na lista antes de estar ativa.",
      "Se o código for aceite mas o valor parecer errado, retire os artigos excluídos. Confirme a base da percentagem. Um desconto de 6 € num carrinho de 80 € pode estar correto se apenas 60 € derem direito a 10% de desconto.",
      "Volte a adicionar os artigos e os outros códigos um a um. Se o segundo código causar o problema, verifique as combinações de ambos. Se o resultado depender da morada, consulte a zona de envio e as tarifas disponíveis."
    ]
  },
  "stack": {
    "title": "Verifique as classes de desconto nos dois sentidos",
    "steps": [
      "Anote se cada desconto se aplica aos produtos, à encomenda ou ao envio. Um código combinado pode abranger várias classes. Verifique se o segundo desconto permite as classes do primeiro e depois faça a verificação inversa.",
      "Experimente cada código isoladamente no mesmo carrinho. Registe os preços dos produtos e os portes. Se um código falhar sozinho, reveja as condições de acesso antes de alterar as combinações.",
      "Aplique ambos e procure campanhas automáticas já em vigor. Confirme se o segundo desconto incide sobre os artigos ou sobre o subtotal já reduzido. Com bases de cálculo diferentes, a poupança conjunta pode divergir da soma dos testes individuais."
    ]
  }
};
