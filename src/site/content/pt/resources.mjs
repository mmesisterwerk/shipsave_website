export default {
  "hub": "Ferramentas",
  "tests": "Testes no checkout",
  "about": "Sobre a DealDuo",
  "hubIntro": "Planeie uma campanha na Shopify com nove ferramentas e comparações gratuitas. Os cálculos são feitos no seu navegador.",
  "testsIntro": "Cinco testes numa loja de desenvolvimento da Shopify mostram quanto pagaria o cliente e em que situações o checkout recusou um código.",
  "aboutIntro": "A boncici ecom desenvolve a DealDuo na Alemanha. Queremos que cada lojista saiba que efeito terá um código antes de lançar uma campanha.",
  "owner": "Desenvolvimento e responsabilidade editorial",
  "method": "Como testamos",
  "methodText": "Configuramos uma promoção com preços conhecidos numa loja de desenvolvimento da Shopify. Comparamos os totais com e sem código, alteramos uma condição e verificamos os artigos e os portes em separado. Simulamos encomendas para testar a utilização dos códigos. Os quadros apresentam valores em euros e não incluem dados de clientes.",
  "testNote": "Os resultados dizem respeito à configuração testada. Os perfis de envio, os grupos de clientes e outros descontos podem alterar o resultado.",
  "readTest": "Ler o relatório",
  "details": "Em pormenor",
  "use": "Experimentar",
  "readAlso": "Veja também",
  "findings": {
    "bulk": "Obtivemos 2 503 códigos distintos em quatro lotes. Após uma interrupção, só 251 dos últimos 252 estavam confirmados. Ao retomar o processo, o ficheiro ficou com exatamente 252 códigos distintos. Verificámos dez exportações CSV.",
    "shipping": "Com 100 € em artigos e 10 € de desconto, os portes da DHL Paket custavam 6,49 €. O nome do serviço «DHL Paket» funcionou. Com o título mais longo que incluía a transportadora, os portes continuaram a ser cobrados. Um limite um cêntimo abaixo da tarifa também impediu a oferta dos portes.",
    "stack": "Dois descontos compatíveis na encomenda reduziram o total para 49,99 €. Ao mudar de perfil, só se perderam os 5 € de desconto do segmento. O outro desconto manteve-se. Noutro teste, dois descontos incompatíveis não se acumularam.",
    "limits": "Simulámos uma encomenda por cada lote grande. O checkout recusou os códigos já utilizados e aceitou outro código do mesmo lote. O contador no painel só foi atualizado mais tarde. Ao terminar os lotes, até os códigos por utilizar ficaram bloqueados.",
    "products": "Com 10 % de desconto a partir de 60 € e portes grátis a partir de 80 €, só contaram os artigos abrangidos. O acessório de 24,90 € não ajudou a atingir o mínimo. Uma segunda unidade elegível permitiu o envio expresso gratuito."
  },
  "copy": "Copiar",
  "copied": "Copiado",
  "next": "Novo código",
  "download": "Descarregar CSV",
  "prefixHint": "1 a 10 letras (A–Z) ou algarismos",
  "local": "Os códigos são gerados no navegador. Ative-os na Shopify antes de os distribuir. Não verificamos se já existem na loja.",
  "blank": "Verifique os valores assinalados.",
  "postage": "Custo do envio",
  "margin": "Margem antes do desconto",
  "target": "Contribuição pretendida",
  "impossible": "A margem tem de ser superior ao desconto.",
  "accepted": "Aceite",
  "excluded": "Recusado",
  "required": "Valor mínimo da encomenda",
  "eligible": "Artigos abrangidos",
  "paid": "Outros artigos",
  "need": "Que campanha pretende criar?",
  "simple": "Um código para todos os clientes",
  "advanced": "Tarifa de envio específica, limite de preço ou país de entrega",
  "audience": "Clientes, segmentos ou mercados específicos",
  "threshold": "Valor mínimo distinto para portes grátis",
  "currencies": "Valor personalizado por moeda",
  "longer": "Mais de 7 dias de utilizações ou 14 dias de encomendas",
  "exportExisting": "Exportar uma série existente em CSV",
  "simultaneous": "Campanhas em simultâneo",
  "listOnly": "Importar códigos existentes",
  "basic": "Dois descontos separados",
  "auto": "Combinação automática",
  "nativeTip": "Para acumular duas ofertas distintas, permita a combinação em ambos os descontos na Shopify.",
  "autoTip": "Segundo a ficha da aplicação, é possível combinar automaticamente descontos em produtos, encomendas e portes.",
  "listTip": "A ficha descreve a criação de códigos únicos e a importação de listas existentes.",
  "comboTip": "Um único código combina um desconto com uma regra de envio. A DealDuo também permite criar lotes de até 1 000 códigos.",
  "pages": {
    "bulk": {
      "slug": "codigos-desconto-shopify-em-lote",
      "title": "Gerador de códigos de desconto em lote para Shopify",
      "intro": "Gere até 1 000 códigos distintos com o mesmo prefixo. Descarregue um ficheiro CSV para a sua campanha.",
      "tip": "Antes de imprimir os códigos, confirme que estão ativos na loja. A DealDuo Pro permite definir as regras de cada lote de uma só vez e acompanhar as utilizações."
    },
    "combo": {
      "slug": "desconto-e-portes-gratis-shopify",
      "title": "Calcule o desconto com portes grátis na Shopify",
      "intro": "Compare os totais do envio normal e expresso com um só código. Neste exemplo, apenas o envio normal é gratuito.",
      "tip": "O cliente poupa o desconto nos artigos e o valor dos portes normais. Se optar pelo envio expresso, paga a tarifa integral além dos artigos com desconto."
    },
    "generator": {
      "slug": "gerador-codigos-desconto",
      "title": "Gerador gratuito de códigos de desconto para Shopify",
      "intro": "Crie um código com o seu prefixo. Copie-o para o desconto na Shopify ou gere outra versão.",
      "tip": "Um prefixo ajuda a reconhecer a oferta. Se o código só puder ser usado uma vez, limite a utilização a uma na Shopify."
    },
    "csv": {
      "slug": "exportar-codigos-shopify-csv",
      "title": "Teste a exportação de códigos Shopify em CSV",
      "intro": "Filtre um lote de exemplo por estado de utilização e descarregue as linhas selecionadas para verificar o ficheiro antes de o importar.",
      "tip": "Abra o ficheiro em UTF-8 com o separador «ponto e vírgula». Um código por utilizar pode já ter sido enviado a alguém."
    },
    "products": {
      "slug": "descontos-em-produtos-shopify",
      "title": "Descontos em produtos Shopify num carrinho misto",
      "intro": "Aplique 10 % de desconto apenas aos artigos selecionados. Compare duas regras de envio com outros artigos no carrinho.",
      "tip": "Se todos os artigos tiverem de ser elegíveis, basta um artigo excluído para perder os portes grátis. Na regra de valor mínimo, só contam os artigos abrangidos. Em ambos os casos, estes mantêm o desconto."
    },
    "compare": {
      "slug": "comparar-aplicacoes-desconto-shopify",
      "title": "Comparação de aplicações de descontos para Shopify",
      "intro": "Que solução serve a sua campanha? Compare a Shopify, a DealDuo, a OneCode e a Bulk Discount Code Bot em quatro situações comuns.",
      "tip": "As funcionalidades de terceiros são descritas nas fichas da App Store indicadas. Não testámos essas aplicações. Confirme os preços e requisitos junto de cada fornecedor."
    },
    "shipping": {
      "slug": "calculadora-portes-gratis",
      "title": "Calculadora de portes grátis para Shopify",
      "intro": "Quanto tem de gastar o cliente para que sobre o valor pretendido após o desconto e o envio? Calcule o mínimo com os seus custos.",
      "tip": "Divida a soma dos portes e da contribuição pretendida pela diferença entre a taxa de margem e a de desconto. Use valores sem IVA e inclua despesas adicionais na contribuição pretendida."
    },
    "plans": {
      "slug": "free-ou-pro",
      "title": "DealDuo Free ou Pro para a sua loja",
      "intro": "Escolha a próxima campanha e compare os preços previstos na moeda de faturação da sua loja.",
      "tip": "O Free permite campanhas consecutivas com as funções incluídas no plano. Um limite mínimo distinto para portes grátis ou a seleção de clientes requer o Pro, mesmo para um único código. O preço depende da moeda de faturação da Shopify, independentemente da moeda no checkout."
    },
    "newsletter": {
      "slug": "codigos-desconto-newsletter",
      "title": "Planeie códigos de desconto para a newsletter na Shopify",
      "intro": "De quantos códigos novos precisa? Subtraia da lista os contactos duplicados e os destinatários que já receberam um código.",
      "tip": "Conte os códigos atribuídos depois de remover os duplicados. Nos lembretes, volte a enviar o código original de cada contacto."
    }
  },
  "csvCode": "Código",
  "redemptions": "Utilizações",
  "csvUsed": "Utilizado",
  "csvUnused": "Por utilizar",
  "contactTitle": "Contactar a equipa da DealDuo",
  "hubTitle": "Ferramentas para promoções na Shopify",
  "testsTitle": "Cinco testes no checkout da Shopify",
  "reportTitles": {
    "bulk": "2 503 códigos de desconto e dez ficheiros CSV",
    "shipping": "DHL Paket e o limite de 6,49 €",
    "stack": "Dois descontos e uma mudança de cliente",
    "limits": "É possível voltar a usar o mesmo código?",
    "products": "Que artigos contam para os portes grátis?"
  },
  "batches": "Lotes de até 1 000 códigos",
  "match": "Solução sugerida"
};
