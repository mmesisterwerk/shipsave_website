export default {
  "bulk": {
    "title": "Criar 1 000 códigos de desconto únicos na Shopify",
    "intro": "Com o DealDuo Pro, defina as condições uma vez e gere até 1 000 códigos diferentes por lote.",
    "steps": [
      "Crie um lote só com desconto ou acrescente portes grátis. Escolha o valor, os produtos e o prazo de validade.",
      "Indique a quantidade e um prefixo curto. Aguarde a confirmação da Shopify e confira o total antes de exportar."
    ],
    "sample": "Para incluir um cartão em 300 encomendas, crie 300 códigos com o prefixo OBRIGADO. Imprima um código diferente em cada cartão.",
    "caution": "Se o lote estiver incompleto, veja primeiro que códigos já existem para evitar criar códigos a mais."
  },
  "csv": {
    "title": "Exportar códigos de desconto da Shopify para CSV",
    "intro": "Guarde o lote completo para consulta ou exporte apenas os códigos de que precisa.",
    "steps": [
      "Abra o lote e filtre os códigos por estado de utilização. Use a pesquisa para restringir os resultados.",
      "Verifique o número de resultados e exporte a seleção para CSV. Na folha de cálculo, importe a coluna dos códigos como texto."
    ],
    "sample": "Se já foram usados 65 dos 200 códigos, o ficheiro de códigos por utilizar terá 135 linhas de dados e um cabeçalho.",
    "caution": "Um código por utilizar pode já ter sido enviado. Consulte o histórico de envios antes de o atribuir a outra pessoa."
  },
  "products": {
    "title": "Limitar um desconto da Shopify a produtos ou coleções",
    "intro": "Só os artigos selecionados contam para atingir o valor mínimo da promoção.",
    "steps": [
      "Escolha produtos, variantes ou coleções no editor. Esta opção está incluída no Free.",
      "Com o Free, todos os artigos têm de pertencer à seleção para que os portes sejam grátis. Com o Pro, pode definir em alternativa um valor mínimo separado para os artigos selecionados."
    ],
    "sample": "Uma mochila de 60 € está abrangida, mas um cachecol de 20 € fica de fora. Apesar do total de 80 €, faltam 10 € para atingir o mínimo de 70 € em mochilas.",
    "caution": "Com a regra mais restritiva, o desconto na mochila pode manter-se mesmo que o cliente pague os portes."
  },
  "newsletter": {
    "title": "Enviar códigos únicos da Shopify na newsletter",
    "intro": "Atribua um código diferente a cada subscritor e envie a newsletter através da sua plataforma de email.",
    "steps": [
      "Remova os endereços duplicados. Crie um código por destinatário e exporte o lote.",
      "Associe um código a cada contacto. Importe-o para um campo personalizado e insira esse campo no modelo da mensagem."
    ],
    "sample": "Envie duas mensagens de teste para endereços seus. A oferta deve ser igual e os códigos diferentes.",
    "caution": "Guarde a correspondência entre contactos e códigos para incluir o código original em cada lembrete."
  },
  "customers": {
    "title": "Reservar um desconto da Shopify para um cliente",
    "intro": "Associe uma oferta pessoal à ficha do cliente na Shopify.",
    "steps": [
      "No Pro, abra as condições relativas aos clientes e escolha o perfil correto. A Shopify pede o acesso de leitura durante a instalação.",
      "Limite as utilizações. Teste o código ao finalizar a compra com uma conta abrangida e com outra conta de teste."
    ],
    "sample": "Para compensar um atraso na entrega, ofereça 10 € de desconto na encomenda seguinte. Selecione esse cliente e permita uma única utilização.",
    "caution": "Se houver nomes iguais, confirme a ficha na Shopify. Incluir o nome no código não restringe a sua utilização."
  },
  "limits": {
    "title": "Limitar um código da Shopify a uma utilização",
    "intro": "Distinga o limite total da promoção do limite por cliente ou por código do lote.",
    "steps": [
      "Defina o limite total como um se a oferta se destinar apenas à primeira encomenda. Para uma campanha pública, pode permitir uma utilização por cliente.",
      "Crie um lote se cada cartão ou mensagem tiver um código diferente de utilização única."
    ],
    "sample": "Para 50 cartões, crie 50 códigos. Um código partilhado com uma única utilização no total deixaria de funcionar após a primeira compra.",
    "caution": "Uma pessoa com dois códigos diferentes do lote pode fazer duas encomendas."
  },
  "creator": {
    "title": "Gerir códigos de desconto da Shopify para influenciadores",
    "intro": "Crie uma promoção por parceria para comparar o número de utilizações de cada código.",
    "steps": [
      "Escolha um código curto e fácil de ler. Defina os produtos em destaque e uma data de fim.",
      "Use o Pro se as campanhas coincidirem no tempo. Para códigos individuais, exporte um lote separado por parceiro."
    ],
    "sample": "LENA10 e MIKA10 dão ambos 10% de desconto em mochilas. Pode consultar as utilizações em separado.",
    "caution": "Um código pode aparecer em sites de cupões. O número de utilizações, por si só, não mede as vendas adicionais geradas pela parceria."
  },
  "schedule": {
    "title": "Agendar descontos na Shopify com início e fim",
    "intro": "Defina as datas com antecedência para a campanha começar à hora certa sem ter de entrar na loja.",
    "steps": [
      "Escolha o início e o fim. Compare o fuso horário da loja com o do envio agendado da newsletter.",
      "Verifique se há outras ofertas no mesmo período. Com o Free, duas promoções de código único podem suceder-se sem intervalo."
    ],
    "sample": "A oferta de sexta-feira acaba no sábado às 10h. A do fim de semana começa no sábado às 10h. O Free é suficiente.",
    "caution": "A meia-noite marca o início do dia escolhido. Para abranger todo o domingo, termine a promoção à segunda-feira às 00h00."
  },
  "debug": {
    "title": "Porque é que o meu código de desconto da Shopify não funciona?",
    "intro": "Comece com um artigo abrangido e retire os outros descontos para identificar a causa.",
    "steps": [
      "Confirme a grafia do código, as datas e as utilizações disponíveis. Verifique o cliente e o subtotal dos artigos abrangidos.",
      "Se faltarem apenas os portes grátis, introduza uma morada. Confirme a tarifa e experimente retirar os artigos excluídos."
    ],
    "sample": "Numa oferta de 10% de desconto com portes grátis no envio normal, o envio expresso continua a ser pago. Escolha o envio normal e compare os totais.",
    "caution": "As alterações e utilizações recentes podem demorar a aparecer. Atualize a lista antes de criar um código de substituição."
  },
  "stack": {
    "title": "Combinar descontos da Shopify sem conflitos",
    "intro": "Duas ofertas distintas podem ser aplicadas em conjunto se cada uma aceitar a categoria de desconto da outra.",
    "steps": [
      "Abra as duas promoções e confirme as combinações permitidas para produtos, encomendas e envios.",
      "Teste os códigos em separado e depois em conjunto. Compare os preços dos artigos, o subtotal e os portes."
    ],
    "sample": "O desconto em produtos tem de aceitar descontos nos portes e o desconto nos portes tem de aceitar descontos em produtos.",
    "caution": "Um código combinado do DealDuo reúne duas vantagens. Para um desconto adicional continuam a aplicar-se as regras de combinação."
  }
};
