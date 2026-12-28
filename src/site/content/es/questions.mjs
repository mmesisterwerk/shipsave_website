export default {
  "code": [
    {
      "q": "¿Hay que introducir dos códigos?",
      "a": "Un código combinado de DealDuo activa ambas ventajas si se cumplen sus respectivas condiciones."
    },
    {
      "q": "¿El descuento fijo se aplica por unidad?",
      "a": "En el ejemplo se descuentan 10 € una sola vez por pedido, aunque haya dos mochilas."
    },
    {
      "q": "¿Cuándo basta el envío gratis automático?",
      "a": "Cuando también quieras ofrecerlo a quienes alcancen el mínimo sin introducir el código."
    }
  ],
  "help": [
    {
      "q": "¿Por qué no aparece el precio antes de indicar la dirección?",
      "a": "Las tarifas dependen de la zona. Introduce primero la dirección de entrega completa."
    },
    {
      "q": "¿Qué compruebo al quitar el código?",
      "a": "Si sigue faltando la tarifa, revisa el perfil de envío, el peso y las existencias."
    },
    {
      "q": "¿Por qué cambian las opciones al añadir otro artículo?",
      "a": "Puede tener otro perfil de envío o hacer que el paquete pase a otro tramo de peso."
    }
  ],
  "express": [
    {
      "q": "¿Cómo evito regalar el envío urgente?",
      "a": "Selecciona la tarifa estándar por su nombre y prueba una dirección donde solo haya envío urgente."
    },
    {
      "q": "¿Entra una tarifa justo en el límite?",
      "a": "Sí. Una tarifa de 5 € cumple un máximo de 5 €."
    },
    {
      "q": "¿Se descuentan 5 € de una tarifa de 6 €?",
      "a": "No. Si supera el máximo de 5 €, se pagan los 6 € íntegros."
    }
  ],
  "margin": [
    {
      "q": "¿Qué gastos incluyo?",
      "a": "Suma el transporte, el embalaje y la preparación del pedido."
    },
    {
      "q": "¿Y si necesito dos paquetes?",
      "a": "Repite el cálculo con ambos. El margen del artículo adicional podría no cubrir el segundo envío."
    },
    {
      "q": "¿Qué indica un margen restante negativo?",
      "a": "Con esos supuestos, aumentar la cesta no cubre los costes fijos. Reduce el descuento o cambia la selección."
    }
  ],
  "welcome": [
    {
      "q": "¿Cómo encuentro perfiles sin compras?",
      "a": "Filtra en Shopify por cero pedidos y revisa los miembros del segmento."
    },
    {
      "q": "¿Un uso por cliente limita el código al primer pedido?",
      "a": "No. Un cliente habitual también puede usar este código por primera vez."
    },
    {
      "q": "¿Cómo pruebo la compra como invitado?",
      "a": "Usa un correo nuevo y compáralo con un perfil existente sin pedidos."
    }
  ],
  "link": [
    {
      "q": "¿Dónde va el código en el enlace?",
      "a": "Justo después de /discount/. El parámetro redirect contiene el destino."
    },
    {
      "q": "¿Cómo pruebo la redirección?",
      "a": "Abre el correo definitivo en una sesión nueva y comprueba el descuento al pagar."
    },
    {
      "q": "¿Conviene mostrar también el código escrito?",
      "a": "Sí, facilita continuar la compra en otro dispositivo."
    }
  ],
  "bulk": [
    {
      "q": "¿Puedo repartir 1.500 códigos en varias series?",
      "a": "Sí. Crea una serie de 1.000 y otra de 500 con las mismas reglas."
    },
    {
      "q": "¿Cómo recupero una serie interrumpida?",
      "a": "Abre la serie existente, actualiza el estado y reanuda la creación si hace falta."
    },
    {
      "q": "¿Cuántos códigos puedo imprimir?",
      "a": "Solo los confirmados y sin asignar. Descuenta las reservas y los usados en pruebas."
    }
  ],
  "csv": [
    {
      "q": "¿Se exporta solo la página visible?",
      "a": "El archivo incluye todas las coincidencias de la búsqueda y los filtros activos."
    },
    {
      "q": "¿Cómo conservo los ceros iniciales?",
      "a": "Importa la columna de códigos como texto antes de que la hoja convierta los números."
    },
    {
      "q": "¿Por qué faltan filas en la exportación completa?",
      "a": "Borra la búsqueda y el filtro de estado y actualiza la serie antes de exportar."
    }
  ],
  "products": [
    {
      "q": "¿Cuentan los artículos excluidos para el mínimo?",
      "a": "Solo cuenta el valor de los artículos seleccionados antes del descuento."
    },
    {
      "q": "¿Cuántas colecciones puedo elegir?",
      "a": "Hasta 100. Basta con que el producto pertenezca a una de ellas."
    },
    {
      "q": "¿Se incluyen las variantes?",
      "a": "Sí, al seleccionar un producto se incluyen todas sus variantes."
    }
  ],
  "newsletter": [
    {
      "q": "¿Puedo reutilizar el código en el recordatorio?",
      "a": "Sí. Mantén la asignación original y ten en cuenta los códigos ya utilizados."
    },
    {
      "q": "¿Qué campo vinculo a la lista de correo?",
      "a": "Asocia exactamente un código a cada identificador estable de contacto."
    },
    {
      "q": "¿Qué reviso antes del envío masivo?",
      "a": "Compara el código visible y el enlace de dos destinatarios de prueba."
    }
  ],
  "customers": [
    {
      "q": "¿Qué hago si dos clientes se llaman igual?",
      "a": "Confirma la ficha correcta en Shopify antes de guardar el descuento."
    },
    {
      "q": "¿Hay que pertenecer a todos los segmentos?",
      "a": "Basta con pertenecer a uno de los seleccionados."
    },
    {
      "q": "¿El borrador guarda los clientes individuales?",
      "a": "Vuelve a seleccionarlos al abrir el borrador."
    }
  ],
  "limits": [
    {
      "q": "¿Cómo limito la oferta a 100 compras?",
      "a": "Fija en 100 el límite total de usos del código compartido."
    },
    {
      "q": "¿Puede alguien canjear dos códigos de una serie?",
      "a": "Sí, en pedidos distintos con dos códigos válidos diferentes."
    },
    {
      "q": "¿Cuándo pruebo el bloqueo?",
      "a": "Completa un pedido de prueba e intenta usar el mismo código en una nueva compra."
    }
  ],
  "creator": [
    {
      "q": "¿Cuándo basta un código por creador?",
      "a": "Para una publicación abierta suele bastar un código compartido distinto por colaborador."
    },
    {
      "q": "¿Cómo calculo la tasa de uso?",
      "a": "Divide los canjes entre los códigos realmente entregados y multiplica por 100."
    },
    {
      "q": "¿Cómo comparo fechas de inicio diferentes?",
      "a": "Compara, por ejemplo, los siete primeros días tras cada publicación."
    }
  ],
  "schedule": [
    {
      "q": "¿Cómo incluyo todo el domingo?",
      "a": "Fija el final el lunes a las 00:00 en la zona horaria de la tienda."
    },
    {
      "q": "¿Puede empezar una campaña cuando termina otra?",
      "a": "Sí, la siguiente puede comenzar a la hora exacta en que finaliza la anterior."
    },
    {
      "q": "¿Cómo termino antes la promoción?",
      "a": "Elige el momento actual como hora de fin y guarda el cambio."
    }
  ],
  "debug": [
    {
      "q": "¿Por qué me falta justo el importe del envío?",
      "a": "Comprueba el método elegido y el mínimo para el envío gratis."
    },
    {
      "q": "¿Por qué ahorro 6 € en vez de 8 €?",
      "a": "El 10 % de 60 € en artículos válidos son 6 €, aunque la cesta sume 80 €."
    },
    {
      "q": "¿Qué envío al soporte?",
      "a": "Incluye la tarifa, la hora y los totales antes y después. Oculta los datos personales y los códigos válidos."
    }
  ],
  "stack": [
    {
      "q": "¿Dónde permito la combinación?",
      "a": "Revisa las clases de descuento admitidas en ambas promociones."
    },
    {
      "q": "¿Por qué falla solo con un perfil?",
      "a": "Una de las ofertas puede estar reservada a un segmento concreto."
    },
    {
      "q": "¿Puede influir un descuento automático?",
      "a": "Sí. Mira qué rebajas aparecen antes de introducir los códigos."
    }
  ]
};
