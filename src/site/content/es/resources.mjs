export default {
  "hub": "Herramientas",
  "tests": "Pruebas de compra",
  "about": "Sobre DealDuo",
  "hubIntro": "Planifica promociones en Shopify con nueve herramientas y comparativas gratuitas. Los cálculos se hacen en tu navegador.",
  "testsIntro": "Cinco pruebas en una tienda de desarrollo de Shopify muestran el importe final y en qué casos se rechazó un código.",
  "aboutIntro": "boncici ecom desarrolla DealDuo en Alemania. Queremos que cada tienda pueda comprobar cómo funciona un código antes de enviar una campaña.",
  "owner": "Desarrollo y redacción",
  "method": "Cómo hacemos las pruebas",
  "methodText": "Configuramos una oferta con precios conocidos en una tienda de desarrollo de Shopify. Comparamos los totales con y sin código, cambiamos una condición y revisamos los productos y el envío por separado. Simulamos pedidos para comprobar los usos. Las tablas muestran importes en euros sin datos personales.",
  "testNote": "Los resultados corresponden a la configuración probada. Tus perfiles de envío, grupos de clientes y demás descuentos pueden cambiar el resultado.",
  "readTest": "Ver la prueba",
  "details": "En detalle",
  "use": "Probar",
  "readAlso": "Más información",
  "findings": {
    "bulk": "Cuatro series dieron 2.503 códigos distintos. Tras una interrupción se confirmaron 251 de los últimos 252. Al reanudar la serie, el archivo contenía exactamente 252 códigos únicos. Comprobamos diez exportaciones CSV.",
    "shipping": "Con 100 € de productos y 10 € de descuento, DHL Paket costaba 6,49 €. Funcionó el nombre «DHL Paket». Con el encabezado que incluía al transportista se cobraron los portes. Un límite un céntimo inferior tampoco los cubrió.",
    "stack": "Dos descuentos compatibles dejaron el pedido en 49,99 €. Al cambiar de perfil se perdieron exactamente los 5 € del segmento. El otro descuento se mantuvo. En otra prueba, dos promociones incompatibles no se acumularon.",
    "limits": "Simulamos un pedido por serie grande. Shopify rechazó el código usado y aceptó otro de la misma serie. El contador tardó en actualizarse. Al finalizar las series también se bloquearon los códigos sin usar.",
    "products": "Con un 10 % desde 60 € y envío gratis desde 80 €, solo contaron los productos seleccionados. El accesorio de 24,90 € no sumó para el mínimo. Una segunda unidad válida permitió el envío urgente gratuito."
  },
  "copy": "Copiar",
  "copied": "Copiado",
  "next": "Nuevo código",
  "download": "Descargar CSV",
  "prefixHint": "De 1 a 10 letras (A–Z) o cifras",
  "local": "Los códigos se generan en tu navegador. Actívalos en Shopify antes de repartirlos. No se contrastan con los existentes.",
  "blank": "Revisa los valores indicados.",
  "postage": "Coste de envío",
  "margin": "Margen antes del descuento",
  "target": "Importe que quieres conservar",
  "impossible": "El margen debe superar el descuento.",
  "accepted": "Aceptado",
  "excluded": "Rechazado",
  "required": "Importe mínimo del pedido",
  "eligible": "Artículos válidos",
  "paid": "Otros artículos",
  "need": "¿Qué estás preparando?",
  "simple": "Un código para todos los clientes",
  "advanced": "Tarifa de envío concreta, precio máximo o país de destino",
  "audience": "Clientes, segmentos o mercados concretos",
  "threshold": "Mínimo independiente para el envío gratis",
  "currencies": "Importe por moneda",
  "longer": "Más de 7 días de canjes o 14 días de pedidos",
  "exportExisting": "Exportar una serie existente en CSV",
  "simultaneous": "Campañas simultáneas",
  "listOnly": "Importar códigos existentes",
  "basic": "Dos descuentos separados",
  "auto": "Combinación automática",
  "nativeTip": "En Shopify puedes habilitar la combinación en ambos descuentos por separado.",
  "autoTip": "Según su ficha, permite combinar automáticamente descuentos de productos, pedidos y envío.",
  "listTip": "Según su ficha, genera códigos únicos e importa listas existentes.",
  "comboTip": "Un código une el descuento a una regla de envío. DealDuo también admite series de hasta 1.000 códigos.",
  "pages": {
    "bulk": {
      "slug": "codigos-shopify-en-lote",
      "title": "Generador de códigos de Shopify en lote",
      "intro": "Genera hasta 1.000 códigos distintos con un prefijo común y descarga la lista en CSV para tu campaña.",
      "tip": "Espera a que estén activos antes de imprimirlos. En DealDuo Pro defines las reglas por serie y consultas los códigos utilizados."
    },
    "combo": {
      "slug": "descuento-envio-gratis",
      "title": "Calcula el descuento y el envío gratis en Shopify",
      "intro": "Compara el total con envío estándar y urgente usando un código combinado. Aquí solo es gratis el envío estándar.",
      "tip": "El cliente ahorra el descuento y la tarifa estándar. Con envío urgente paga la tarifa completa sobre el importe rebajado."
    },
    "generator": {
      "slug": "generador-codigos",
      "title": "Generador gratuito de códigos de descuento para Shopify",
      "intro": "Crea un código con tu propio prefijo. Cópialo en tu descuento de Shopify o genera otra variante.",
      "tip": "El prefijo identifica la campaña. Limita los usos a uno en Shopify si el código solo debe funcionar una vez."
    },
    "csv": {
      "slug": "exportacion-csv",
      "title": "Prueba el CSV de códigos de descuento de Shopify",
      "intro": "Filtra una serie de ejemplo por estado y descarga las filas coincidentes para comprobar el formato antes de importar.",
      "tip": "Abre el archivo en UTF-8 con punto y coma como separador. Un código sin utilizar ya puede estar en la bandeja de entrada de alguien."
    },
    "products": {
      "slug": "descuento-productos",
      "title": "Descuento por producto en una cesta mixta de Shopify",
      "intro": "Aplica un 10 % solo a los productos seleccionados y compara dos reglas de envío al añadir artículos excluidos.",
      "tip": "La regla estricta excluye el envío gratis si hay otro producto. Con el mínimo solo cuentan los artículos válidos. En ambos casos solo se rebajan estos últimos."
    },
    "compare": {
      "slug": "comparar-apps-descuentos",
      "title": "Comparativa de apps de descuentos para Shopify",
      "intro": "Compara Shopify, DealDuo, OneCode y Bulk Discount Code Bot para cuatro tareas habituales de tu tienda.",
      "tip": "Los datos de otras apps proceden de las fichas enlazadas. No hemos probado esas apps. Consulta precios y condiciones con cada proveedor."
    },
    "shipping": {
      "slug": "calculadora-envio-gratis",
      "title": "Calculadora de envío gratis para Shopify",
      "intro": "Calcula cuánto debe gastar el cliente para que conserves el importe deseado después del descuento y el envío.",
      "tip": "Divide la suma del envío y el importe deseado entre el margen menos el descuento en proporción. Usa valores sin impuestos e incluye otros costes en el objetivo."
    },
    "plans": {
      "slug": "free-o-pro",
      "title": "DealDuo Free o Pro para tu tienda",
      "intro": "Elige una campaña y compara las tarifas previstas en la moneda de facturación de tu tienda.",
      "tip": "Free sirve para promociones consecutivas con las funciones incluidas en el plan. Si necesitas un mínimo distinto para el envío gratis o quieres elegir a los clientes, necesitas Pro incluso para un solo código. El precio depende de la moneda de facturación de Shopify, independientemente de la moneda de pago."
    },
    "newsletter": {
      "slug": "codigos-newsletter",
      "title": "Planifica códigos de Shopify para tu newsletter",
      "intro": "¿Cuántos códigos nuevos necesitas? Resta los contactos duplicados y los que ya tienen código.",
      "tip": "Cuenta las asignaciones previas después de eliminar los duplicados. Conserva el código original de cada persona en los recordatorios."
    }
  },
  "csvCode": "Código",
  "redemptions": "Usos",
  "csvUsed": "Usado",
  "csvUnused": "Sin usar",
  "contactTitle": "Contactar con el equipo de DealDuo",
  "hubTitle": "Herramientas para promociones en Shopify",
  "testsTitle": "Cinco pruebas en la pantalla de pago de Shopify",
  "reportTitles": {
    "bulk": "2503 códigos de descuento y diez archivos CSV",
    "shipping": "DHL Paket y el límite de 6,49 €",
    "stack": "Dos descuentos y un cambio de cliente",
    "limits": "¿Se puede volver a usar el mismo código?",
    "products": "¿Qué artículos cuentan para el envío gratis?"
  },
  "batches": "Lotes de hasta 1000 códigos",
  "match": "Solución sugerida"
};
