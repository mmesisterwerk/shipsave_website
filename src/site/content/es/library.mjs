export const appDescription = "DealDuo es una aplicación para Shopify en desarrollo. Permitirá combinar un descuento porcentual o fijo en el pedido con el envío gratis en las modalidades elegidas mediante un único código. Ya puedes usar la calculadora gratuita sin instalar nada.";
export const appTitle = "App para Shopify con descuento y envío gratis en un código";
export const updates = [
  {
    "key": "code",
    "title": "¿Cuándo combinar descuentos de Shopify y cuándo usar un solo código?",
    "metaTitle": "Combinar descuentos en Shopify o usar un solo código",
    "intro": "Shopify permite combinar descuentos compatibles en el pedido y el envío. Para que ambas ventajas dependan del mismo código, puedes usar un descuento de aplicación que incluya las dos clases de descuento.",
    "image": {
      "src": "/assets/guides/code.png",
      "alt": "Un cupón y un vehículo de reparto con una marca de verificación representan dos ventajas."
    },
    "sources": [
      {
        "label": "Ayuda de Shopify sobre combinaciones de descuentos",
        "href": "https://help.shopify.com/es/manual/discounts/discount-combinations"
      },
      {
        "label": "Documentación de Shopify sobre descuentos de aplicaciones (en inglés)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "help",
    "intro": "Si baja el precio del pedido pero sigues viendo gastos de envío, comprueba que la tarifa esté disponible para esa dirección y se incluya en la oferta. Después prueba la compra mínima sin otros códigos.",
    "image": {
      "src": "/assets/guides/help.png",
      "alt": "Una lupa junto a un vehículo de reparto ilustra la comprobación del envío."
    },
    "sources": [
      {
        "label": "Ayuda de Shopify sobre descuentos de envío gratis",
        "href": "https://help.shopify.com/es/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Ayuda de Shopify sobre combinaciones de descuentos",
        "href": "https://help.shopify.com/es/manual/discounts/discount-combinations"
      }
    ]
  }
];
export const articles = [
  {
    "key": "express",
    "slug": "shopify-envio-gratis-excluir-urgente",
    "kicker": "Reglas de envío",
    "title": "Cómo ofrecer solo el envío estándar gratis en Shopify",
    "metaTitle": "Cómo excluir el envío urgente del envío gratis en Shopify",
    "description": "Fija un límite para las tarifas en Shopify y descubre cuándo hace falta elegir la modalidad para seguir cobrando el envío urgente.",
    "teaser": "Comprueba si un límite de precio basta para excluir el envío urgente.",
    "intro": "Si el envío urgente siempre cuesta más que el estándar, excluye del descuento de Shopify las tarifas superiores a un importe. Si los precios se solapan entre zonas, necesitas una regla por modalidad.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Elige el límite",
        "body": [
          "Compara la tarifa estándar más alta con la urgente más baja de todas las zonas incluidas. Un límite único solo funciona si la primera es inferior a la segunda.",
          "Si el estándar cuesta 4,90 € y el urgente 12,90 €, activa en el descuento de envío gratis la opción de excluir las tarifas superiores a 5 €."
        ]
      },
      {
        "title": "Detecta las excepciones",
        "body": [
          "En otra zona, el envío estándar cuesta 6 € y un servicio urgente local cobra 5 €. Con un límite de 6 €, ambos salen gratis. La regla de la tarifa más económica elegiría el urgente.",
          "Si prometes solo envío estándar gratis, selecciona esa tarifa por su nombre. DealDuo tiene prevista esta opción."
        ]
      },
      {
        "title": "Verifica la oferta al pagar",
        "body": [
          "Usa el mismo carrito en cada zona. Con 80 € de compra y un 10 % de descuento, el total debería ser 72 € con envío estándar gratis y 84,90 € con envío urgente de 12,90 €.",
          "Prueba también una dirección donde solo haya envío urgente. Deben mantenerse el descuento en el pedido y el coste íntegro del envío."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/express.png",
      "alt": "Envío estándar incluido y envío urgente con coste adicional."
    },
    "sources": [
      {
        "label": "Ayuda de Shopify sobre descuentos de envío gratis",
        "href": "https://help.shopify.com/es/manual/discounts/discount-types/free-shipping"
      },
      {
        "label": "Documentación de Shopify sobre descuentos de aplicaciones (en inglés)",
        "href": "https://shopify.dev/docs/apps/build/discounts"
      }
    ]
  },
  {
    "key": "margin",
    "slug": "calcular-importe-minimo-envio-gratis",
    "kicker": "Rentabilidad",
    "title": "Cómo calcular el pedido mínimo para envío gratis con descuento",
    "metaTitle": "Calcula el umbral de envío gratis con descuento",
    "description": "Fija la compra mínima en Shopify según el margen, el coste del paquete y la contribución deseada. Compara un 10 % de descuento con 8 €.",
    "teaser": "Averigua cuánto debe gastar el cliente para cubrir el envío y conservar tu margen de contribución objetivo.",
    "intro": "Divide la suma del coste de envío y la contribución deseada entre el margen bruto menos el porcentaje de descuento. Usa importes antes del descuento, sin impuestos, y un margen constante.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Parte del coste real",
        "body": [
          "Si vendes por 100 € productos que te cuestan 60 €, el margen bruto es del 40 %. Con un 10 % de descuento te quedan 30 € antes del envío. Usa lo que pagas por enviar el paquete, aunque cobres menos al cliente.",
          "Supongamos que el transporte y el embalaje cuestan 5 € y quieres conservar 13 € por pedido. Omitimos otros costes variables."
        ]
      },
      {
        "title": "Compara dos descuentos",
        "body": [
          "Con un 10 % de descuento, el mínimo es **(5 € + 13 €) ÷ (0,40 − 0,10) = 60 €**. De 60 € restas 36 € de producto, 6 € de descuento y 5 € de envío. Quedan 13 €.",
          "Si descuentas 8 € fijos, súmalos al numerador. **(5 € + 13 € + 8 €) ÷ 0,40 = 65 €**. El pedido debe ser 5 € mayor."
        ]
      },
      {
        "title": "Pon a prueba el resultado",
        "body": [
          "Repite el cálculo con productos de menor margen y añade comisiones de pago y devoluciones previstas. Si el descuento porcentual iguala o supera el margen, subir el mínimo no cubrirá el envío en este modelo.",
          "Adapta el importe sin impuestos a los precios que muestra tu tienda. La calculadora de DealDuo compara lo que paga el cliente y desconoce tus costes."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/margin.png",
      "alt": "Calculadora y gráfico de barras con una línea que indica el umbral."
    },
    "sources": [
      {
        "label": "Shopify sobre costes de envío y márgenes (en inglés)",
        "href": "https://www.shopify.com/ca/blog/free-shipping-and-conversion"
      },
      {
        "label": "Ayuda de Shopify sobre descuentos de envío gratis",
        "href": "https://help.shopify.com/es/manual/discounts/discount-types/free-shipping"
      }
    ]
  },
  {
    "key": "welcome",
    "slug": "shopify-descuento-primer-pedido",
    "kicker": "Nuevos clientes",
    "title": "Cómo limitar un descuento de Shopify al primer pedido",
    "metaTitle": "Descuento de bienvenida en Shopify con segmentos",
    "description": "Reserva el código de bienvenida a clientes sin pedidos y comprueba si el envío gratis también es exclusivo para ellos.",
    "teaser": "Por qué limitar el código a un uso por cliente también permite que lo utilicen clientes habituales.",
    "intro": "Crea en Shopify un segmento con `number_of_orders = 0` y limita el descuento a ese segmento. Un cliente habitual que nunca haya utilizado el código también cumple el límite de un uso por cliente.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Configura ambos requisitos",
        "body": [
          "Guarda el segmento en Clientes y selecciónalo entre los clientes elegibles del descuento. Si quieres evitar usos repetidos, limita también el código a un uso por cliente.",
          "El historial de pedidos determina quién cumple los requisitos. El límite de uso determina cuántas veces se puede canjear ese descuento."
        ]
      },
      {
        "title": "¿Quién recibe el envío gratis?",
        "body": [
          "Una promoción automática de envío para toda la tienda puede beneficiar a clientes habituales. Revisa también los requisitos del descuento de envío y permite la combinación en ambos descuentos.",
          "Un código único simplifica la compra. Comprueba por separado si la aplicación admite tu segmento."
        ]
      },
      {
        "title": "Haz tres pruebas",
        "body": [
          "Usa dos perfiles con el mismo carrito y dirección. Introduce el correo o teléfono correspondiente al pagar. Con el código, el perfil sin pedidos debe recibir ambas ventajas y el que ya compró, ninguna.",
          "Prueba el perfil nuevo sin código. Si el envío ya es gratis, confirma que esa sea tu intención antes de enviar el boletín."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/welcome.png",
      "alt": "Perfil de cliente verificado junto a un cupón de primer pedido."
    },
    "sources": [
      {
        "label": "Ayuda de Shopify sobre segmentos de clientes y enlaces de descuento",
        "href": "https://help.shopify.com/es/manual/discounts/managing-discounts"
      },
      {
        "label": "Ayuda de Shopify sobre combinaciones de descuentos",
        "href": "https://help.shopify.com/es/manual/discounts/discount-combinations"
      }
    ]
  },
  {
    "key": "link",
    "slug": "crear-enlace-descuento-shopify",
    "kicker": "Campañas por correo",
    "title": "Cómo crear un enlace de descuento de Shopify a una colección",
    "metaTitle": "Aplicar un código de Shopify mediante un enlace",
    "description": "Crea un enlace de descuento con redirección a una colección, prueba el correo y conoce la limitación de los códigos creados por aplicaciones.",
    "teaser": "Lleva al cliente a la colección con el código ya aplicado.",
    "intro": "Copia el enlace para compartir de un código activo de Shopify. Añade `?redirect=/collections/sale` para abrir la colección. Se siguen aplicando los requisitos del descuento.",
    "datePublished": "2026-12-27",
    "readingMinutes": 1,
    "sections": [
      {
        "title": "Prepara el enlace",
        "body": [
          "Abre el código guardado en Descuentos y copia el enlace para compartir. Sustituye el dominio, el código y la ruta de la colección por los tuyos.",
          "`https://shop.example/discount/DUO10?redirect=/collections/sale`"
        ]
      },
      {
        "title": "Qué incluye el enlace",
        "body": [
          "El enlace transmite un descuento. La redirección solo elige la página de destino. No limita los productos incluidos ni añade un segundo descuento de envío.",
          "Si una aplicación externa creó el código, el panel de Shopify no ofrece ese enlace. Consulta las instrucciones de la aplicación. DUO10 es un ejemplo."
        ]
      },
      {
        "title": "Prueba el correo real",
        "body": [
          "Abre un correo de prueba en el móvil con una sesión nueva del navegador. Toca el botón, comprueba la colección y añade un producto incluido.",
          "Introduce la dirección y comprueba por separado el descuento y los gastos de envío. Repite el proceso sin enlace en otra sesión para detectar descuentos automáticos."
        ]
      }
    ],
    "image": {
      "src": "/assets/guides/link.png",
      "alt": "Un enlace conecta un correo con un cupón de descuento."
    },
    "sources": [
      {
        "label": "Ayuda de Shopify sobre segmentos de clientes y enlaces de descuento",
        "href": "https://help.shopify.com/es/manual/discounts/managing-discounts"
      }
    ]
  }
];
