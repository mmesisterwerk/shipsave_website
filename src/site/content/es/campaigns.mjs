export default {
  "report": {
    "slug": "analizar-codigos-descuento-shopify",
    "title": "Cómo analizar los códigos de descuento en Shopify",
    "metaTitle": "Códigos de descuento en Shopify y reembolsos",
    "kicker": "Resultados",
    "intro": "Tres clientes utilizaron un código y pagaron 270 €. Una semana después devolviste 30 €. Los pagos tras el reembolso suman 240 €. Para saber qué parte de la serie has utilizado, necesitas otra cifra, la cantidad de códigos canjeados.",
    "description": "Compara los usos de un código con los pagos tras los reembolsos y separa el descuento en productos del descuento en el envío sin duplicar pedidos.",
    "sections": [
      {
        "id": "native",
        "title": "Dónde consultar las ventas en Shopify",
        "body": [
          "En los informes de Shopify, busca las ventas por código de descuento. Selecciona las fechas de la campaña y distingue el nombre del descuento del código individual. El informe incluye las líneas afectadas. Si alguien compra una mochila rebajada y una botella a precio completo, el pago incluye ambos artículos aunque el informe solo muestre la mochila.",
          {
            "note": "Un pedido con varios descuentos puede aparecer en varias filas. Comprueba los números de pedido antes de sumar campañas."
          }
        ]
      },
      {
        "id": "case",
        "title": "Tres pedidos y un reembolso parcial",
        "body": [
          "Cada código aplica un 10 % a los productos y cubre los 4,90 € del envío estándar. Los precios incluyen impuestos. Solo hay una devolución parcial en el segundo pedido.",
          {
            "table": {
              "head": [
                "Código",
                "Productos",
                "Pagado",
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
          "Los descuentos originales suman 30 € en productos y 14,70 € en envíos. Ya se aplicaron antes de cobrar. El pago medio tras los reembolsos es de 80 € por pedido. Consulta la factura del transportista para conocer el coste del envío."
        ]
      },
      {
        "id": "rates",
        "title": "¿Qué parte de los códigos se ha canjeado?",
        "body": [
          "De diez códigos creados, enviaste seis en una [newsletter](guide:newsletter). Tres canjes dan dos tasas distintas según la pregunta.",
          {
            "table": {
              "head": [
                "Indicador",
                "Cálculo",
                "Tasa"
              ],
              "rows": [
                [
                  "Uso del lote",
                  "3 de 10 creados",
                  "30 %"
                ],
                [
                  "Uso de los códigos distribuidos",
                  "3 de 6 enviados",
                  "50 %"
                ]
              ]
            }
          }
        ]
      },
      {
        "id": "editor",
        "title": "Cómo leer las cifras de DealDuo",
        "body": [
          "Consulta los pedidos según la zona horaria de la tienda. Se excluyen los pedidos cancelados. Cada reembolso modifica el día del pedido original. Repite la consulta cuando termine el plazo de devoluciones. El CSV diario agrupa los pedidos, los pagos tras los reembolsos, ambos descuentos originales y las cantidades reembolsadas.",
          "Los dos primeros pedidos se realizaron el mismo día. El CSV indica 132 € el primer día y 108 € el segundo. Consulta el detalle por código en la aplicación. Con dos códigos, el pago completo figura en ambos y solo una vez en el total.",
          "El seguimiento empieza al abrir las estadísticas por primera vez. Un canje comunicado con retraso puede aparecer al día siguiente. Un guion indica que falta el dato. Las cifras de hoy son provisionales.",
          "La clasificación Pro incluye todos los canjes históricos. Para comparar períodos hacen falta registros completos. Consultar pedidos de más de 60 días requiere autorización adicional de Shopify."
        ]
      },
      {
        "id": "checklist",
        "title": "Cómo comparar dos campañas",
        "body": [
          "Crea un [lote por canal](guide:bulk). Deja el mismo plazo para devoluciones y revisa cancelaciones, pruebas y números de pedido duplicados.",
          {
            "ol": [
              "Anota cuántos códigos has creado y cuántos has enviado.",
              "Si creas diez códigos, envías seis y se usan tres, se ha utilizado el 30 % de la serie y el 50 % de los códigos enviados.",
              "Compara períodos iguales. Divide 240 € entre seis para obtener 40 € por código enviado."
            ]
          }
        ]
      }
    ],
    "questions": [
      {
        "q": "¿Puedo sumar los pagos por código?",
        "a": "Si un pedido tiene dos códigos, verás el importe completo en ambos. El total general cuenta el pedido una sola vez."
      },
      {
        "q": "¿Cuánto cuesta el envío gratuito?",
        "a": "El descuento refleja el ahorro del cliente. Comprueba el coste real en la factura de transporte."
      },
      {
        "q": "¿Qué período puedo consultar?",
        "a": "Free cubre hasta 14 días de pedidos y siete de canjes. Pro ofrece hasta 90 días de canjes desde la primera medición. El historial de pedidos depende de los permisos de Shopify."
      },
      {
        "q": "¿Cada canje es una venta adicional?",
        "a": "Algunos clientes habrían comprado igualmente. Compara dos grupos aleatorios con y sin oferta para estimar la diferencia."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Informes de ventas",
        "href": "https://help.shopify.com/es/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report"
      },
      {
        "label": "Shopify · Exportar descuentos",
        "href": "https://help.shopify.com/es/manual/discounts/export-discount-codes"
      }
    ],
    "calculator": {
      "title": "Calcula la tasa de canje de códigos de un solo uso",
      "labels": [
        "Creados",
        "Entregados",
        "Canjeados"
      ],
      "results": [
        "De los códigos creados",
        "De los códigos entregados",
        "Sin entregar"
      ],
      "reset": "Cargar ejemplo",
      "error": "Usa enteros a partir de cero. Los canjes no pueden superar los códigos entregados ni estos los creados.",
      "download": "Descargar el ejemplo de informe diario (CSV)",
      "columns": [
        "Fecha",
        "Pedidos",
        "Pagos tras reembolsos",
        "Descuentos en productos",
        "Descuentos en envíos",
        "Reembolsos"
      ]
    }
  },
  "bulk": {
    "title": "Cómo crear hasta 1.000 códigos de descuento en Shopify por lotes",
    "metaTitle": "Crear códigos de descuento en lote en Shopify",
    "description": "Genera hasta 1.000 códigos de un solo uso, comprueba el CSV y asigna un descuento de Shopify a cada paquete o suscriptor de tu newsletter.",
    "intro": "Vas a preparar 1.000 paquetes. Cada tarjeta debe ofrecer un 10 % en el próximo pedido y envío estándar gratis con un solo código. Configura las condiciones una vez, genera los códigos en lote y revisa el archivo antes de imprimir.",
    "sections": [
      {
        "id": "choice",
        "title": "¿Un código con 1.000 usos o 1.000 códigos únicos?",
        "body": [
          "Si alguien comparte el código común en un foro, otras personas pueden agotar el cupo. Si comparte un código de un solo uso, solo está en juego un canje.",
          {
            "table": {
              "head": [
                "Objetivo",
                "Configuración",
                "Qué comprobar"
              ],
              "rows": [
                [
                  "Oferta pública",
                  "Código compartido",
                  "Límite total de usos"
                ],
                [
                  "Un cupón por paquete",
                  "Un código por tarjeta",
                  "Cada posición lleva un código distinto"
                ],
                [
                  "Un descuento por cliente",
                  "Límite adicional por cliente",
                  "Prueba dos códigos con la misma cuenta"
                ]
              ]
            }
          },
          {
            "note": "Un código único se puede reenviar. Sin un límite por cliente, una persona con dos códigos válidos puede utilizarlos en dos pedidos."
          }
        ]
      },
      {
        "id": "checklist",
        "title": "Prepara el lote en Shopify",
        "body": [
          {
            "ol": [
              "Separa los paquetes de las campañas por correo para poder comparar ambos canales.",
              "En DealDuo Pro, elige un descuento en productos o combínalo con envío gratis. En este ejemplo aplica un 10 % al pedido y cubre solo la tarifa estándar. El envío urgente sigue siendo de pago.",
              "Comprueba las fechas y la zona horaria de la tienda. Reserva un código de prueba aparte con las mismas condiciones para conservar intactos los 1.000 códigos.",
              "Indica la cantidad y un prefijo como CAJA. Cada lote Pro admite de 2 a 1.000 códigos. Espera la confirmación de Shopify.",
              "Exporta el CSV. Cuenta las celdas con código y los valores únicos sin incluir la cabecera. Ambos resultados deben ser 1.000."
            ]
          }
        ]
      },
      {
        "id": "case",
        "title": "Cuántos lotes necesitas para 1.500 tarjetas",
        "body": [
          "Utiliza dos prefijos con las mismas condiciones para identificar cada caja. Busca duplicados entre los dos archivos.",
          {
            "table": {
              "head": [
                "Tarjetas",
                "Lotes Pro",
                "Códigos distintos"
              ],
              "rows": [
                [
                  "300",
                  "1 × 300",
                  "300"
                ],
                [
                  "1.000",
                  "1 × 1.000",
                  "1.000"
                ],
                [
                  "1.500",
                  "1 × 1.000 + 1 × 500",
                  "1.500"
                ]
              ]
            }
          },
          "La [API de administración de Shopify](https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd) acepta hasta 250 códigos por solicitud en esta operación. Una aplicación puede enviar varias solicitudes por lote. No hace falta separar 1.000 tarjetas en cuatro archivos."
        ]
      },
      {
        "id": "editor",
        "title": "Revisa el CSV antes de imprimir",
        "body": [
          "Importa el archivo de DealDuo en UTF-8 con punto y coma como separador. Lee los códigos como texto para conservar los ceros iniciales. Guarda el original con el estado y los canjes. Asigna las posiciones de impresión en una copia.",
          {
            "table": {
              "head": [
                "Posición",
                "Código de ejemplo"
              ],
              "rows": [
                [
                  "0001",
                  "CAJA-7QBK"
                ],
                [
                  "0002",
                  "CAJA-M9XR"
                ],
                [
                  "0003",
                  "CAJA-4NDT"
                ]
              ]
            }
          },
          "Compara la primera tarjeta, una del centro y la última con sus filas. Si todas muestran CAJA-7QBK, la impresión está repitiendo el primer registro.",
          {
            "note": "Shopify permite [exportar descuentos a CSV](https://help.shopify.com/es/manual/discounts/export-discount-codes). Esa función no importa códigos. Una lista de caracteres aleatorios por sí sola no crea descuentos válidos al pagar."
          }
        ]
      },
      {
        "id": "followup",
        "title": "Si se interrumpe la creación",
        "body": [
          "Si Shopify confirma 749 de 1.000 códigos, comprueba si aún hay una tarea pendiente antes de reanudar el lote original. Si el proceso ha terminado, faltan 251. Revisa todos los valores otra vez.",
          "Registra las tarjetas enviadas. Un código sin usar puede estar de camino. Para el correo, consulta la [guía de newsletters](guide:newsletter). Después, [analiza los pagos por código](guide:report)."
        ]
      }
    ],
    "questions": [
      {
        "q": "¿Puedo generar estos códigos gratis?",
        "a": "Shopify permite crear un código compartido. DealDuo Free admite un código individual activo. Los lotes de 2 a 1.000 códigos requieren Pro."
      },
      {
        "q": "¿Puedo utilizar mi propia lista de códigos?",
        "a": "Para valores predeterminados necesitas una herramienta de importación compatible o la API de administración. Aquí generamos códigos nuevos en DealDuo."
      },
      {
        "q": "¿Hace falta otro cupón para el envío gratis?",
        "a": "Una oferta combinada aplica los dos beneficios con un solo código. Comprueba la tarifa en un carrito que cumpla las condiciones."
      },
      {
        "q": "¿Qué pasa con los códigos repartidos si cambio a Free?",
        "a": "Los lotes Pro se pausan al terminar el período pagado. Mantén Pro hasta la fecha de canje prometida."
      }
    ],
    "sources": [
      {
        "label": "Shopify · Límites de uso",
        "href": "https://help.shopify.com/es/manual/discounts/discounts-faq"
      },
      {
        "label": "Shopify · Exportar descuentos",
        "href": "https://help.shopify.com/es/manual/discounts/export-discount-codes"
      },
      {
        "label": "Shopify Admin API · discountRedeemCodeBulkAdd",
        "href": "https://shopify.dev/docs/api/admin-graphql/latest/mutations/discountRedeemCodeBulkAdd"
      }
    ]
  },
  "newsletter": {
    "title": "Cómo enviar códigos de descuento de Shopify en una newsletter",
    "metaTitle": "Códigos de Shopify para tu newsletter",
    "description": "Prepara una campaña con un código de Shopify por suscriptor, una plantilla de correo, tres pruebas de compra y un ejemplo de tasa de canje.",
    "intro": "Una clienta recibe un cupón el lunes y un recordatorio el jueves. ¿Aparece el mismo código en ambos mensajes? Guarda la asignación desde el primer envío para evitar cupones duplicados y medir la campaña.",
    "sections": [
      {
        "id": "case",
        "title": "Cuántos códigos nuevos necesitas",
        "body": [
          "La lista contiene 500 filas, entre ellas 20 duplicadas. Otras 30 personas ya tienen un código válido sin usar para esta oferta. El recordatorio debe conservarlo.",
          {
            "table": {
              "head": [
                "Paso",
                "Cálculo",
                "Resultado"
              ],
              "rows": [
                [
                  "Eliminar duplicados",
                  "500 − 20",
                  "480 contactos"
                ],
                [
                  "Conservar asignaciones",
                  "480 − 30",
                  "450 códigos nuevos"
                ],
                [
                  "Separar los grupos",
                  "450 + 30",
                  "480 destinatarios"
                ]
              ]
            }
          },
          "Envía el primer mensaje a los 450 contactos nuevos y reserva el recordatorio para los otros 30. Revisa las bajas y las direcciones bloqueadas antes de cada envío."
        ]
      },
      {
        "id": "checklist",
        "title": "Asigna cada código al contacto correcto",
        "body": [
          {
            "ol": [
              "Define la oferta. Por ejemplo, un 10 % en mochilas al gastar 60 € en mochilas y envío estándar gratis en Alemania. El urgente se cobra aparte.",
              "Crea un [lote de 450 códigos de un solo uso](guide:bulk) en DealDuo Pro. Elige un prefijo y fija la fecha de fin según la zona horaria de la tienda.",
              "Guarda juntos el identificador de contacto, la campaña y el código. Usa un campo o lista por campaña para conservar asignaciones anteriores.",
              "Envía dos correos de prueba con códigos reservados. Cada contacto debe recibir uno distinto y volver a ver el suyo al repetir el envío.",
              "Detén los mensajes sin código y busca duplicados. Un código público de reserva anularía la protección de un solo uso."
            ]
          },
          "DealDuo genera los códigos. Tu herramienta de correo los distribuye. Para [subir cupones a Klaviyo](https://help.klaviyo.com/hc/en-us/articles/115005084727), copia los códigos sin asignar a un CSV con una sola columna llamada **Coupon**. Conserva el estado en el original. Comprueba que se aceptaron las 450 filas. Elige un único sistema de reparto, ya sea una reserva de cupones o un campo fijo por contacto."
        ]
      },
      {
        "id": "editor",
        "title": "Plantilla de correo con descuento y envío gratis",
        "body": [
          "**Asunto** · Tu próxima mochila llega con envío gratis",
          "**Vista previa** · Ahorra un 10 % al gastar 60 € en mochilas y disfruta del envío estándar gratis en Alemania.",
          "**Mensaje** · ¿Planeando una escapada? Hasta el domingo 14 de marzo de 2027 a las 23:59, hora de Berlín, consigue un 10 % en mochilas al gastar al menos 60 € en esta categoría. Introduce tu código de un solo uso **[TU CÓDIGO]** al pagar. Cubrimos el envío estándar en Alemania. El urgente tiene un coste adicional.",
          "**Botón** · Ver mochilas",
          "Sustituye el marcador por el campo de cupón del sistema y enlaza la colección. Si incluyes un enlace de descuento, comprueba que lleve el mismo código. Utiliza utm_campaign=mochilas_marzo para distinguir el tráfico y evita poner el código personal en ese parámetro."
        ]
      },
      {
        "id": "tests",
        "title": "Tres carritos de prueba",
        "body": [
          "Supón una tarifa estándar de 4,90 € en Alemania. Solo cuentan las mochilas antes de aplicar el descuento.",
          {
            "table": {
              "head": [
                "Carrito",
                "Envío",
                "Resultado esperado"
              ],
              "rows": [
                [
                  "Mochila de 59 € y botella de 12 €",
                  "Estándar",
                  "Sin descuento, 4,90 € de envío"
                ],
                [
                  "Mochila de 60 €",
                  "Estándar",
                  "6 € de descuento, envío gratis"
                ],
                [
                  "Mochila de 80 €",
                  "Urgente",
                  "8 € de descuento, tarifa urgente habitual"
                ]
              ]
            }
          },
          "Completa una compra de prueba con un código aparte. Intenta reutilizarlo y comprueba la caducidad con otra oferta de corta duración."
        ]
      },
      {
        "id": "measure",
        "title": "Envía el recordatorio y mide la campaña",
        "body": [
          "Actualiza los canjes antes del recordatorio. Ten en cuenta posibles retrasos. Excluye a quienes ya compraron y recuerda al resto su código original y el último día de la oferta.",
          "**Asunto del recordatorio** · Tu cupón para mochilas vence el domingo",
          "Si se entregaron los 450 primeros correos y se canjearon 45 códigos, la tasa es **45 ÷ 450 = 10 %**. Los 30 códigos anteriores quedan aparte. Un recordatorio con el mismo código no aumenta el número emitido.",
          "Compara [pagos tras reembolsos y descuentos de envío](guide:report). Para probar el envío gratis, divide al público al azar. Mantén productos, descuento, fechas y hora de envío. Compara los pagos por primer correo entregado y tus gastos reales de transporte."
        ]
      }
    ],
    "questions": [
      {
        "q": "¿Necesito un correo diferente por destinatario?",
        "a": "Basta una plantilla con un campo dinámico. Prueba el mensaje final con dos contactos."
      },
      {
        "q": "¿Se puede reenviar el cupón?",
        "a": "Sí. Puede usarlo la primera persona que cumpla las condiciones. Limita los clientes admitidos para ofertas exclusivas."
      },
      {
        "q": "¿Qué hago con los códigos de correos devueltos?",
        "a": "Sepáralos y comprueba la causa antes de volver a asignarlos, aunque Shopify los marque como sin usar."
      },
      {
        "q": "¿Por qué hay diferencias entre clics y canjes?",
        "a": "Se puede comprar sin código tras un clic o introducirlo sin hacer clic. Mide las dos cifras por separado."
      }
    ],
    "sources": [
      {
        "label": "Klaviyo · Subir cupones",
        "href": "https://help.klaviyo.com/hc/en-us/articles/115005084727"
      },
      {
        "label": "Shopify · Códigos de descuento",
        "href": "https://help.shopify.com/es/manual/discounts/discount-methods/discount-codes"
      }
    ]
  }
};
