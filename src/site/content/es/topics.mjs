export default {
  "bulk": {
    "title": "Crear 1.000 códigos de descuento únicos en Shopify",
    "intro": "Con DealDuo Pro puedes definir las condiciones una sola vez y crear hasta 1.000 códigos distintos por lote.",
    "steps": [
      "Elige un lote con descuento o añade el envío gratis. Define el importe o porcentaje, los productos y las fechas.",
      "Indica la cantidad y un prefijo corto. Espera la confirmación de Shopify y comprueba el total antes de exportar."
    ],
    "sample": "Para incluir una tarjeta en 300 paquetes, crea 300 códigos con el prefijo GRACIAS. Imprime uno distinto en cada tarjeta.",
    "caution": "Si faltan códigos, comprueba primero cuántos se han creado para evitar generar más de los necesarios."
  },
  "csv": {
    "title": "Exportar códigos de descuento de Shopify a CSV",
    "intro": "Guarda el lote completo o filtra los códigos que necesitas para tu próxima campaña.",
    "steps": [
      "Abre el lote y filtra por estado de uso. Acota los resultados con el buscador.",
      "Revisa el número de coincidencias y exporta la selección a CSV. Importa la columna de códigos como texto en la hoja de cálculo."
    ],
    "sample": "Si se han usado 65 de los 200 códigos, el archivo de códigos sin usar tendrá 135 filas de datos y una de encabezado.",
    "caution": "Un código sin usar puede estar ya en la bandeja de entrada de un cliente. Revisa los envíos anteriores antes de asignarlo de nuevo."
  },
  "products": {
    "title": "Limitar un descuento de Shopify a productos o colecciones",
    "intro": "Solo los artículos seleccionados cuentan para alcanzar el importe mínimo de la promoción.",
    "steps": [
      "Elige productos, variantes o colecciones en el editor. Free incluye esta selección.",
      "Con Free, todos los artículos deben estar en la selección para que el envío sea gratis. Con Pro, también puedes fijar un mínimo independiente para los artículos seleccionados."
    ],
    "sample": "Una mochila de 60 € entra en la oferta, pero una bufanda de 20 € queda fuera. El carrito de 80 € no alcanza el mínimo de 70 € en mochilas.",
    "caution": "Con la regla de envío más estricta, la mochila puede conservar el descuento aunque el cliente pague el envío."
  },
  "newsletter": {
    "title": "Enviar códigos únicos de Shopify por correo electrónico",
    "intro": "Asigna un código distinto a cada suscriptor y envía la campaña desde tu plataforma de correo.",
    "steps": [
      "Elimina direcciones duplicadas. Crea tantos códigos como destinatarios y exporta el lote.",
      "Asocia un código a cada contacto. Impórtalo como campo personalizado e inserta ese campo en la plantilla."
    ],
    "sample": "Envía dos mensajes de prueba a direcciones propias. Deben mostrar la misma oferta con códigos distintos.",
    "caution": "Guarda la correspondencia entre contactos y códigos para que cada persona reciba el mismo código en los recordatorios."
  },
  "customers": {
    "title": "Crear un descuento de Shopify para un solo cliente",
    "intro": "Vincula la oferta a la ficha del cliente en Shopify para que solo pueda usarla esa persona.",
    "steps": [
      "En Pro, abre las condiciones de cliente y selecciona la ficha correcta. Shopify solicita acceso de lectura al instalar la aplicación.",
      "Limita los usos y prueba el código en la pantalla de pago con una cuenta autorizada y otra distinta."
    ],
    "sample": "Tras una entrega tardía, ofrece 10 € de descuento en el siguiente pedido. Selecciona a ese cliente y permite un solo uso.",
    "caution": "Si coinciden varios nombres, verifica la ficha en Shopify. Incluir el nombre en el código no limita quién puede usarlo."
  },
  "limits": {
    "title": "Limitar un código de Shopify a un solo uso",
    "intro": "Puedes limitar los usos de toda la promoción, de cada cliente o de cada código de un lote.",
    "steps": [
      "Fija el límite total en uno si solo cuenta el primer pedido. Para una promoción pública puedes permitir un uso por cliente.",
      "Crea un lote para que cada tarjeta o correo tenga un código propio de un solo uso."
    ],
    "sample": "Para 50 tarjetas necesitas 50 códigos. Un código compartido con un límite total de un uso dejaría de funcionar tras la primera compra.",
    "caution": "Una persona con dos códigos distintos del lote puede hacer dos pedidos."
  },
  "creator": {
    "title": "Gestionar códigos de Shopify para influencers",
    "intro": "Crea una promoción por colaboración para comparar cuántas veces se ha usado el código de cada creador.",
    "steps": [
      "Elige un código fácil de recordar. Selecciona los productos anunciados y una fecha de fin.",
      "Si las campañas coinciden en el tiempo, usa Pro. Cuando repartas códigos individuales, exporta un lote distinto para cada colaborador."
    ],
    "sample": "LENA10 y MIKA10 ofrecen un 10 % en mochilas. Puedes consultar los usos por separado.",
    "caution": "Los códigos pueden acabar en páginas de cupones. Los usos por sí solos no indican cuántas ventas adicionales ha generado cada colaboración."
  },
  "schedule": {
    "title": "Programar descuentos en Shopify con fecha de inicio y fin",
    "intro": "Deja preparada la promoción para que empiece a la hora prevista aunque no estés en la tienda.",
    "steps": [
      "Define el inicio y el fin. Compara la zona horaria de la tienda con la de tu campaña de correo.",
      "Revisa si hay otras ofertas en ese periodo. Con Free, una promoción de código único puede empezar justo cuando termina otra."
    ],
    "sample": "La oferta del viernes termina el sábado a las 10:00 y la del fin de semana empieza a las 10:00. Con Free es suficiente.",
    "caution": "Las 00:00 marcan el inicio del día. Para incluir todo el domingo, fija el final el lunes a las 00:00."
  },
  "debug": {
    "title": "¿Por qué no funciona mi código de descuento en Shopify?",
    "intro": "Prueba primero con un solo producto válido y sin otros descuentos para aislar el problema.",
    "steps": [
      "Comprueba el código, las fechas y los usos disponibles. Revisa el cliente y el subtotal de los artículos incluidos.",
      "Si solo falta el envío gratis, introduce una dirección. Revisa la tarifa y prueba a quitar los productos excluidos."
    ],
    "sample": "Un 10 % de descuento con envío estándar gratis no cubre el envío urgente. Selecciona el envío estándar y compara los totales.",
    "caution": "Los cambios y los usos pueden tardar en aparecer. Actualiza la lista antes de crear un código de sustitución."
  },
  "stack": {
    "title": "Combinar descuentos en Shopify sin conflictos",
    "intro": "Dos promociones independientes pueden aplicarse juntas si cada una admite el tipo de descuento de la otra.",
    "steps": [
      "Abre las dos promociones y revisa las combinaciones permitidas para productos, pedidos y envíos.",
      "Prueba los códigos por separado y luego juntos. Compara los precios de los artículos, el subtotal y el envío."
    ],
    "sample": "El descuento de producto debe admitir descuentos de envío y el de envío debe admitir descuentos de producto.",
    "caution": "Un código combinado de DealDuo reúne dos ventajas. Para añadir otro descuento se siguen aplicando las reglas de combinación."
  }
};
