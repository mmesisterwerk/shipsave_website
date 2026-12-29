export default {
  "code": {
    "title": "O que acontece se o cliente se esquecer do código?",
    "text": "Se todos tiverem portes grátis a partir de 60 €, pode combinar um desconto automático no envio com um código para a newsletter. Se a vantagem for exclusiva dos subscritores, a mesma regra também beneficiaria os restantes visitantes. Anote os dois preços antes de introduzir o código. Na nossa loja de teste, um artigo de 60 € teve 10% de desconto e só uma tarifa ficou gratuita. No envio expresso, a redução de 6 € manteve-se.",
    "q": "Porque é que o cliente paga a tarifa expresso por inteiro?",
    "answer": "Ao trocar de serviço, perde a oferta do envio normal. Paga o preço habitual do serviço expresso, salvo outra oferta aplicável. Identifique o serviço incluído antes da escolha.",
    "focus": {
      "title": "Quando é que 10 € valem mais do que 10%?",
      "body": [
        "Compare duas ofertas com os mesmos portes grátis. Uma retira 10 € por encomenda e a outra 10% do valor dos artigos. Numa compra de 60 €, o cliente paga 50 € com o desconto fixo e 54 € com a percentagem. O montante fixo permite poupar mais 4 €.",
        "Aos 100 € as duas ofertas equivalem-se. Aos 150 €, o desconto de 10% já vale 15 €. Para encontrar o ponto de equilíbrio, divida o valor fixo pela taxa em formato decimal. Neste caso, 10 a dividir por 0,10 dá 100. Os portes oferecidos são iguais nos dois casos.",
        "Para artigos caros, o desconto fixo por encomenda facilita a previsão dos custos. Experimente duas unidades e confirme que os 10 € são descontados uma única vez. Inclua os portes no [cálculo do valor mínimo](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Encontrar o nome exato de uma tarifa calculada",
    "text": "Na primeira tentativa não apareceu nenhuma tarifa da DHL. Repetimos o teste com stock num local de expedição com morada completa. Para um artigo de 100 €, a transportadora calculou 6,49 €. Após 10 € de desconto no artigo, o total com portes era de 96,49 €. Entre tentativas, retirámos o código e confirmámos que o total voltava a 106,49 €.",
    "q": "Devo incluir o nome da transportadora antes do serviço?",
    "answer": "Comece pelo nome do serviço nas definições de envio. No teste, «DHL Paket» funcionou. Com o título completo «DHL Germany DHL Paket», os portes continuaram a ser cobrados."
  },
  "express": {
    "title": "Comparar quatro regras no mesmo carrinho",
    "text": "Com 10% de desconto sobre 80 €, os produtos custam 72 €. Na primeira zona, o envio normal custa 4,90 € e o expresso 12,90 €. Na segunda, o normal custa 6 € e um estafeta local cobra 5 € pelo expresso. Compare o serviço oferecido em cada caso. Um limite de preço ajuda a controlar o orçamento. A seleção de uma tarifa específica permite cumprir a promessa sobre o prazo de entrega.",
    "q": "E se duas tarifas tiverem o mesmo preço mínimo?",
    "answer": "Ambas cumprem o critério de preço. Para oferecer apenas uma, selecione-a pelo nome. Confirme a escolha quando a transportadora alterar o nome ou o preço."
  },
  "margin": {
    "title": "Recalcular o limite para um volume maior",
    "text": "Repita o cálculo para o escalão de peso seguinte. Com uma margem de 40%, um desconto de 10% e um objetivo de 13 € após despesas, sobram 30 cêntimos de cada euro adicional para cobrir os portes. Um acréscimo de 3 € no envio aumenta o valor mínimo em 10 €. Arredonde por excesso só no final.",
    "q": "Posso usar a tarifa que aparece no fim da compra?",
    "answer": "Apenas se refletir os custos reais. O cliente poupa a tarifa apresentada. A loja paga o transporte, a embalagem e os restantes custos por encomenda."
  },
  "welcome": {
    "title": "Simular a passagem de novo cliente a cliente habitual",
    "text": "Use um perfil sem encomendas e outro com compras anteriores. Confirme qual é o perfil reconhecido no final da compra. Troque de perfil sem alterar o carrinho e veja se o desconto desaparece. É mais fácil identificar uma condição incorreta desta forma. A tabela mostra o resultado esperado com 80 € em produtos, 10% de desconto e 4,90 € de envio normal.",
    "q": "Um novo subscritor é sempre um novo cliente?",
    "answer": "Um cliente habitual pode subscrever a newsletter pela primeira vez. Decida se pretende premiar a subscrição ou a primeira encomenda e verifique os membros do segmento na Shopify."
  },
  "link": {
    "title": "Verificar a ligação em três etapas",
    "text": "Confirme que a ligação abre a página certa. Verifique se a variante escolhida está abrangida. Compare o total com o de uma nova sessão em que introduz o código manualmente. Se só funcionar a introdução manual, verifique o endereço depois dos redirecionamentos da plataforma de email. Preste atenção à parte que se segue ao ponto de interrogação.",
    "q": "Porquê evitar um código real de utilização única num exemplo público?",
    "answer": "Qualquer pessoa pode copiar ou encaminhar a ligação. Numa campanha individual, cada ligação deve incluir o código atribuído ao contacto. Use um exemplo fictício nas imagens públicas."
  },
  "bulk": {
    "title": "E se a criação parar nos 251 códigos?",
    "text": "Testámos quatro lotes, dois de 1 000 códigos e outros de 251 e 252. Saímos da aplicação durante a criação do último. Quando voltámos, a Shopify tinha confirmado 251 de 252. A cópia e a exportação ainda estavam bloqueadas. Após a espera, retomámos o mesmo lote. O ficheiro final continha exatamente 252 códigos diferentes. A tabela inclui uma encomenda simulada em cada lote grande.",
    "q": "Porque é que 1 000 códigos ocupam uma única linha?",
    "answer": "O lote partilha datas, destinatários e desconto. Abra a linha para ver cada código. Se dois grupos precisarem de valores ou prazos diferentes, crie ofertas separadas.",
    "focus": {
      "title": "Quantos códigos ainda pode distribuir?",
      "body": [
        "Dos 1 000 códigos únicos, colocou 600 em encomendas e enviou outros 150 por e-mail. A lista indica 120 utilizações e 880 códigos por utilizar. Quantos cartões pode imprimir para a próxima feira?",
        "**No máximo 250.** Já atribuiu 750 códigos. Dos 880 por utilizar, 630 já estão na posse de pessoas que ainda não os usaram. Se os imprimisse todos, duas pessoas poderiam apresentar o mesmo código. Só a primeira beneficiaria do desconto.",
        "Compare a [exportação CSV completa](guide:csv) com as duas listas de distribuição usando o código inteiro. Separe os envios duvidosos e reserve os códigos da feira quando entregar o ficheiro à gráfica. Se alguém usar entretanto um código recebido por e-mail, o número de utilizações muda, mas a quantidade de cartões disponíveis para a feira mantém-se."
      ]
    }
  },
  "csv": {
    "title": "Confirmar se o ficheiro está completo",
    "text": "Para cada lote grande, descarregámos um ficheiro antes da utilização e depois o lote completo e os dois filtros de estado. Os lotes pequenos acrescentaram uma exportação completa cada um. Os dez ficheiros da aplicação estavam em UTF-8 e usavam ponto e vírgula como separador. As colunas indicam o código, o estado e as utilizações. A demonstração usa dados fictícios. Para um envio real, use o ficheiro da aplicação.",
    "q": "Porque aparece tudo numa só coluna?",
    "answer": "Escolha a importação de texto delimitado. Selecione UTF-8 e o separador visível na primeira linha. Defina a coluna dos códigos como texto e confira uma linha antes de guardar."
  },
  "products": {
    "title": "Qual é o subtotal que ativa os portes grátis?",
    "text": "No teste, o artigo selecionado custava 60 € e o acessório excluído 24,90 €. Apesar do total de 84,90 €, ainda faltavam 20 € para o limite de envio de 80 €. Uma segunda unidade abrangida ativou os portes grátis. O código dava 10% a partir de 60 €. Estes foram os totais observados com o envio expresso que normalmente custava 9,99 €.",
    "q": "O que muda com a regra mais restritiva?",
    "answer": "Um único artigo excluído impede os portes grátis mesmo que os restantes atinjam o limite. No teste, o desconto nos produtos abrangidos manteve-se."
  },
  "newsletter": {
    "title": "Quem precisa de um código novo?",
    "text": "Em 500 inscrições encontra 20 duplicados. Sobram 480 contactos, dos quais 30 já têm um código válido para esta campanha. Só precisa de atribuir 450 códigos novos. Guarde o identificador interno, o código e a data de envio na plataforma de email. A exportação da aplicação não contém dados dos destinatários. Teste com dois contactos antes de enviar a toda a lista.",
    "q": "O que faço se o campo estiver vazio?",
    "answer": "Suspenda essa mensagem e confirme a atribuição. Um código de substituição comum no modelo poderia circular entre várias pessoas e comprometer a distribuição individual."
  },
  "customers": {
    "title": "Testar a seleção com dois perfis",
    "text": "Usámos dois perfis fictícios, produtos no valor de 60 € e 4,99 € de portes. O cliente selecionado recebia 7 € de desconto. Primeiro escolhemos o perfil B, depois um segmento apenas com A e por fim voltámos a B. Os preços acompanharam a seleção em cada alteração. Não foi necessário finalizar nenhuma encomenda.",
    "q": "Posso escolher um cliente específico com o Free?",
    "answer": "Com o Free, os códigos estão disponíveis para todos. Para restringir a utilização a clientes, segmentos ou mercados, precisa do Pro. Incluir o nome do cliente no código não impede que outras pessoas o utilizem."
  },
  "limits": {
    "title": "Uma utilização por código ou por pessoa?",
    "text": "Duas pessoas partilham um código público. Com uma única utilização no total, a primeira encomenda esgota a oferta. Com um limite por cliente, ambas podem comprar. Num lote, cada uma recebe um código diferente. Quem tiver dois códigos válidos pode usá-los em encomendas sucessivas. Antes de imprimir, decida se pretende limitar os cartões, as encomendas ou os compradores.",
    "q": "Como pode o código ser recusado com o contador a zero?",
    "answer": "A encomenda simulada já tinha impedido a reutilização antes da atualização do contador. Outro código do mesmo lote ainda funcionava. Mais tarde atualizámos o resumo para conferir os dados com o ficheiro."
  },
  "creator": {
    "title": "Comparar utilizações com códigos distribuídos",
    "text": "Uma parceira distribui 200 códigos individuais e outro parceiro 80. A primeira consegue 30 utilizações e o segundo 20. Ela lidera em volume, mas ele atinge 25% dos códigos distribuídos contra 15% da primeira. O cálculo exige o registo das entregas efetivas. Num código partilhado publicamente, esse dado nem sempre existe.",
    "q": "Posso calcular a comissão diretamente pelas utilizações?",
    "answer": "Consulte o acordo. Uma utilização não indica se a encomenda foi depois cancelada ou devolvida. Confira as encomendas elegíveis antes de liquidar a comissão."
  },
  "schedule": {
    "title": "Encadear duas campanhas sem interrupções",
    "text": "Use a hora local da loja. Defina o fim da primeira promoção antes de agendar a segunda. A hora de fim é o primeiro momento em que o código anterior deve deixar de funcionar. A tabela compara duas ofertas de código único com transição ao sábado às 10h. Uma oferta sem data de fim pode coincidir com uma campanha prevista para semanas depois.",
    "q": "O que devo verificar na mudança da hora?",
    "answer": "No outono, a mesma hora local pode ocorrer duas vezes. Confirme a diferença em relação a UTC. Na primavera pode saltar uma hora. Escolha um horário sem ambiguidades."
  },
  "debug": {
    "title": "O que o total a pagar revela",
    "text": "Prepare um carrinho de controlo com 80 € de artigos abrangidos, 4,90 € de envio normal e nenhuma outra promoção. O código deve dar 10% e oferecer o envio normal. O total ajuda a identificar a vantagem em falta. Estes cálculos aplicam-se a este caso. Refaça as contas se mudar os impostos, os descontos ou a tarifa.",
    "q": "Quando devo emitir um novo código?",
    "answer": "Confirme se o original foi guardado, utilizado ou agendado para mais tarde. Alterar o nome não resolve uma restrição de clientes ou um valor mínimo impossível de alcançar.",
    "focus": {
      "title": "O que revela o total a pagar?",
      "body": [
        "Com 80 € de artigos e 4,90 € de portes, um total de 84,90 € indica que não se aplicou nenhum benefício. Aos **76,90 €** os 8 € de desconto já foram deduzidos. Verifique o método de envio, o destino e o mínimo para os portes grátis.",
        "Aos **80 €** desapareceram apenas os portes neste exemplo. Retire o código. Se continuarem a zero, a loja poderá já oferecer os portes. Experimente uma tarifa paga. Mesmo aos 72 €, confirme que os dois benefícios desaparecem ao retirar o código.",
        "Para pedir ajuda, registe a hora e o fuso horário, os montantes elegíveis e excluídos, o país de entrega, o serviço exato e os totais antes e depois. Oculte os dados pessoais e os códigos válidos nas capturas de ecrã. Com várias campanhas, junte os [testes individuais e em conjunto](guide:stack)."
      ]
    }
  },
  "stack": {
    "title": "Distinguir um conflito de uma restrição de clientes",
    "text": "Na loja de teste configurámos dois descontos compatíveis sobre a encomenda. Um destinava-se a um segmento. O perfil abrangido via um total de 49,99 €. Ao mudar para o perfil excluído, a Shopify retirou exatamente 5 € de desconto. A promoção pública manteve-se ativa. Conserve o mesmo carrinho e mude só o perfil antes de alterar as regras.",
    "q": "Posso acrescentar outro desconto nos portes?",
    "answer": "Só pode aplicar um desconto de envio por encomenda. Para juntar um desconto em produtos, confirme se aceita todas as categorias do código combinado e se este também permite o desconto adicional."
  }
};
export const hints = {
  "ifRejected": "Se a Shopify recusar alguns códigos",
  "switchPlan": "Ao mudar para Free",
  "ending": "Ao terminar a campanha",
  "clock": "Com a mudança da hora, uma hora pode ser omitida ou repetir-se. Verifique a diferença em relação a UTC."
};
