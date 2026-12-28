export default {
  "code": {
    "title": "¿Qué ocurre si el cliente olvida el código?",
    "text": "Si todos los pedidos a partir de 60 € tienen envío gratis, puedes combinar un descuento automático de envío con el código de la newsletter. Si solo quieres premiar a los suscriptores, la misma regla beneficiaría también a otros visitantes. Anota ambos precios antes de introducir el código. En nuestra tienda de prueba, un artículo de 60 € recibió un 10 % de descuento y solo una tarifa quedó a cero. El envío urgente mantuvo la rebaja de 6 € en el producto.",
    "q": "¿Por qué hay que pagar el precio completo del envío urgente?",
    "answer": "Al cambiar de tarifa se pierde el envío estándar gratuito. Se cobra el importe normal del servicio urgente, salvo que haya otra oferta aplicable. Indica el servicio incluido antes de que el cliente elija.",
    "focus": {
      "title": "¿Cuándo convienen más 10 € que un 10 %?",
      "body": [
        "Compara dos ofertas con el mismo envío gratuito. Una descuenta 10 € por pedido y otra un 10 % del importe de los productos. Para una compra de 60 €, el cliente paga 50 € con el importe fijo y 54 € con el porcentaje. El importe fijo le ahorra 4 € más.",
        "Con 100 € las dos ofertas son equivalentes. Con 150 €, el 10 % ya supone 15 €. Para hallar el punto de igualdad, divide el importe fijo entre el porcentaje expresado como decimal. En este caso, 10 dividido entre 0,10 da 100. El envío gratuito idéntico no cambia el resultado.",
        "Si vendes productos de precio elevado, un descuento fijo por pedido facilita el cálculo del coste. Prueba con dos unidades para confirmar que los 10 € se descuentan una sola vez. Incluye los portes en el [cálculo del pedido mínimo](guide:margin)."
      ]
    }
  },
  "help": {
    "title": "Identificar el nombre de una tarifa calculada",
    "text": "En la primera prueba no apareció ninguna tarifa de DHL. Repetimos el proceso con existencias en una sucursal de envío con dirección completa. Para un producto de 100 €, el transportista calculó 6,49 €. Con 10 € de descuento y los portes de pago, el total era de 96,49 €. Entre pruebas retiramos el código y comprobamos que el total volvía a 106,49 €.",
    "q": "¿Debo incluir el nombre del transportista que aparece sobre el servicio?",
    "answer": "Prueba primero el nombre del servicio de la configuración de envíos. En nuestro caso funcionó «DHL Paket». Al copiar el encabezado «DHL Germany DHL Paket» se siguieron cobrando los portes."
  },
  "express": {
    "title": "Comparar cuatro reglas con el mismo carrito",
    "text": "Con un 10 % de descuento sobre 80 €, los artículos cuestan 72 €. En la primera zona el envío estándar vale 4,90 € y el urgente 12,90 €. En la segunda, el estándar cuesta 6 € y un mensajero urgente local cobra 5 €. Compara qué opción queda gratis en cada caso. Un límite de precio controla el gasto. Una tarifa concreta permite cumplir una promesa sobre el plazo de entrega.",
    "q": "¿Qué pasa si dos tarifas tienen el mismo precio mínimo?",
    "answer": "Ambas cumplen el criterio de precio. Si solo quieres ofrecer una gratis, elígela por su nombre. Revisa la selección cuando el transportista cambie el nombre o el importe."
  },
  "margin": {
    "title": "Cómo cambia el mínimo con un paquete más grande",
    "text": "Repite el cálculo para el siguiente tamaño de paquete. Con un margen del 40 %, un descuento del 10 % y un objetivo de 13 € tras los gastos, quedan 30 céntimos de cada euro adicional para cubrir el envío. Un aumento de 3 € en los portes eleva el mínimo en 10 €. Redondea al alza solo al final.",
    "q": "¿Puedo usar la tarifa que aparece en la pantalla de pago?",
    "answer": "Solo si refleja tus costes reales. El cliente se ahorra la tarifa indicada. Tu tienda paga el transporte, el embalaje y los demás costes por pedido."
  },
  "welcome": {
    "title": "Simular el paso de cliente nuevo a habitual",
    "text": "Prepara un perfil sin pedidos y otro con compras previas. Comprueba qué perfil reconoce la tienda en la pantalla de pago. Cambia de perfil sin modificar el carrito y observa si desaparece el descuento. Así es más fácil detectar una condición incorrecta. La tabla muestra el resultado previsto con 80 € en productos, un 10 % de descuento y 4,90 € de envío estándar.",
    "q": "¿Un nuevo suscriptor es siempre un cliente nuevo?",
    "answer": "Un comprador habitual puede suscribirse por primera vez. Decide si premias la suscripción o el primer pedido y comprueba quién pertenece al segmento en Shopify."
  },
  "link": {
    "title": "Revisar el enlace en tres pasos",
    "text": "Comprueba que el enlace abre la página correcta. Asegúrate de que la variante elegida entra en la oferta. Por último, compara el total con el de otra sesión en la que introduces el código a mano. Si solo funciona la entrada manual, revisa la dirección después de las redirecciones de tu plataforma de correo. Comprueba el contenido que sigue al signo de interrogación.",
    "q": "¿Por qué conviene evitar un código real de un solo uso en un ejemplo público?",
    "answer": "Cualquiera puede copiar el enlace. En una campaña individual, cada enlace debe llevar el código asignado al contacto. Usa un ejemplo ficticio para las capturas públicas."
  },
  "bulk": {
    "title": "¿Qué pasa si la creación se interrumpe en el código 251?",
    "text": "Probamos cuatro lotes, dos de 1.000 códigos y otros de 251 y 252. Salimos de la aplicación durante la creación del último. Al volver, Shopify había confirmado 251 de 252. La copia y la exportación seguían bloqueadas. Tras la espera reanudamos el mismo lote. El archivo final contenía exactamente 252 códigos distintos. La tabla refleja una compra simulada en cada lote grande.",
    "q": "¿Por qué 1.000 códigos ocupan una sola fila?",
    "answer": "El lote comparte fechas, destinatarios y descuento. Abre esa fila para ver cada código. Si dos grupos necesitan importes o plazos distintos, crea promociones separadas.",
    "focus": {
      "title": "¿Cuántos códigos quedan por repartir?",
      "body": [
        "De 1.000 códigos únicos has incluido 600 en paquetes y enviado otros 150 por correo electrónico. En el resumen aparecen 120 usos y 880 códigos sin utilizar. ¿Cuántas tarjetas puedes imprimir para la próxima feria?",
        "**Como máximo, 250.** Ya has asignado 750 códigos. Entre los 880 sin utilizar hay 630 que alguien ha recibido sin canjearlos todavía. Si los imprimieras todos, dos personas podrían presentar el mismo código y solo la primera obtendría el descuento.",
        "Compara la [exportación CSV completa](guide:csv) con ambas listas de distribución usando el código entero. Aparta los envíos dudosos y reserva los códigos de la feria al entregar el archivo a la imprenta. Si alguien usa después un código recibido por correo electrónico, cambia el número de usos, pero la cantidad de tarjetas disponibles para la feria sigue igual."
      ]
    }
  },
  "csv": {
    "title": "Comprobar que no falten códigos en el archivo",
    "text": "Para cada lote grande descargamos un archivo antes del primer uso y después el lote completo y los dos filtros de estado. Los dos lotes pequeños aportaron una descarga completa cada uno. Los diez archivos de la aplicación usaban UTF-8 y punto y coma como separador. Las columnas contienen el código, el estado y los usos. La demo utiliza datos ficticios. Para un envío real, usa el archivo de la aplicación.",
    "q": "¿Por qué aparece todo en una sola columna?",
    "answer": "Elige la importación de texto delimitado. Selecciona UTF-8 y el separador que aparece en la primera línea. Configura la columna de códigos como texto y revisa una fila antes de guardar."
  },
  "products": {
    "title": "¿Qué subtotal activa el envío gratis?",
    "text": "En la prueba, el artículo incluido costaba 60 € y el accesorio excluido 24,90 €. Aunque el carrito sumaba 84,90 €, aún faltaban 20 € para alcanzar el mínimo de 80 € para el envío. Al añadir otra unidad del artículo válido, el envío pasó a ser gratuito. El código descontaba un 10 % a partir de 60 €. Estos son los totales con un servicio urgente que normalmente cuesta 9,99 €.",
    "q": "¿Qué cambia con la condición más estricta?",
    "answer": "Un solo artículo excluido impide el envío gratis, aunque el resto alcance el mínimo. En la prueba se mantuvo el descuento de los productos incluidos."
  },
  "newsletter": {
    "title": "¿Quién necesita un código nuevo?",
    "text": "De 500 registros, 20 están duplicados. Quedan 480 contactos y 30 ya tienen un código válido para esa campaña. Solo necesitas 450 códigos nuevos. Guarda el identificador interno, el código y la fecha de envío en tu plataforma de correo. El archivo de la aplicación no contiene datos de los destinatarios. Haz una prueba con dos contactos antes de enviar a toda la lista.",
    "q": "¿Qué hago si el campo está vacío?",
    "answer": "Retén ese mensaje y revisa la asignación. Un código de reserva compartido en la plantilla se podría difundir y anularía la ventaja de usar códigos individuales."
  },
  "customers": {
    "title": "Probar la selección con dos perfiles",
    "text": "En la tienda de prueba usamos dos perfiles ficticios, productos por 60 € y 4,99 € de envío. El cliente seleccionado recibía 7 € de descuento. Primero elegimos el perfil B, luego un segmento que solo incluía a A y por último volvimos a B. Los importes cambiaron con cada selección. No hizo falta completar ningún pedido.",
    "q": "¿Qué ocurre si retiro el acceso a los clientes?",
    "answer": "Durante la prueba se mantuvo la restricción guardada al finalizar la compra. El editor pidió permiso de lectura para volver a abrir la oferta restringida. Pudimos abrir una promoción para todos sin ese permiso."
  },
  "limits": {
    "title": "¿Un uso por código o por persona?",
    "text": "Dos personas comparten un código público. Con un único uso total, el primer pedido agota la promoción. Con un uso por cliente, las dos pueden comprar. En un lote, cada una recibe un código distinto. Quien tenga dos códigos válidos podrá usarlos en pedidos sucesivos. Antes de imprimir, decide si quieres limitar las tarjetas, los pedidos o los compradores.",
    "q": "¿Cómo se puede rechazar el código si el contador sigue a cero?",
    "answer": "En la compra simulada, el bloqueo se aplicó antes de actualizarse el contador. Otro código del lote seguía funcionando. Más tarde actualizamos la vista para compararla con el archivo."
  },
  "creator": {
    "title": "Comparar usos con códigos distribuidos",
    "text": "Una creadora reparte 200 códigos individuales y otro colaborador 80. La primera consigue 30 usos y el segundo 20. Ella gana en volumen, pero él alcanza un 25 % de los códigos distribuidos frente al 15 % de ella. Solo puedes calcularlo si registras cuántos códigos se entregaron. Con un código público suele faltar ese dato.",
    "q": "¿Puedo calcular la comisión directamente a partir de los usos?",
    "answer": "Revisa el acuerdo. Un uso no indica si después se canceló o devolvió el pedido. Comprueba los pedidos válidos antes de liquidar la comisión."
  },
  "schedule": {
    "title": "Encadenar dos promociones sin pausas",
    "text": "Utiliza la hora local de la tienda. Fija el final de la primera oferta antes de programar la segunda. La hora de fin es el primer momento en el que debe dejar de funcionar el código anterior. La tabla compara dos ofertas de código único que se relevan el sábado a las 10:00. Una promoción sin fecha de fin puede coincidir con otra prevista para semanas después.",
    "q": "¿Qué debo revisar al cambiar la hora?",
    "answer": "En otoño una misma hora local puede darse dos veces. Comprueba el desfase respecto a UTC. En primavera puede saltarse una hora. Elige un horario sin ambigüedades."
  },
  "debug": {
    "title": "Lo que revela el importe final",
    "text": "Crea un carrito de control con 80 € de productos incluidos, 4,90 € de envío estándar y ninguna otra promoción. El código debería descontar un 10 % y cubrir el envío estándar. El total permite deducir qué ventaja falta. Los cálculos de la tabla son para este caso concreto. Si cambian los impuestos, las tarifas u otras ofertas, vuelve a calcular los resultados previstos.",
    "q": "¿Cuándo conviene emitir otro código?",
    "answer": "Comprueba antes si el original se guardó, si ya se usó o si empieza más tarde. Cambiar el nombre no resuelve un problema de selección de clientes ni un mínimo inalcanzable.",
    "focus": {
      "title": "¿Qué revela el total del pedido?",
      "body": [
        "Con 80 € de productos y 4,90 € de envío, un total de 84,90 € indica que no se ha aplicado ninguna ventaja. A **76,90 €** ya se han restado los 8 € de descuento. Revisa el método de envío, el destino y el mínimo para conseguir el envío gratuito.",
        "Si el total es de **80 €**, en este ejemplo solo han desaparecido los portes. Retira el código. Si el envío sigue a cero, puede que la tienda ya lo ofrezca gratis. Prueba con una tarifa de pago. Incluso con 72 €, comprueba que ambas ventajas desaparezcan al retirar el código.",
        "Si necesitas ayuda, apunta la hora con la zona horaria, los importes incluidos y excluidos, el país de entrega, el servicio exacto y los totales antes y después. Oculta los datos personales y los códigos válidos en las capturas. Con varias promociones, incluye las [pruebas por separado y en conjunto](guide:stack)."
      ]
    }
  },
  "stack": {
    "title": "Distinguir un conflicto de una restricción de clientes",
    "text": "En una tienda de prueba configuramos dos descuentos compatibles sobre el pedido. Uno se reservaba a un segmento. El perfil incluido veía un total de 49,99 €. Al cambiar al perfil excluido, Shopify retiró exactamente 5 € de descuento. La promoción para todos siguió activa. Mantén el carrito y cambia solo el perfil antes de modificar las combinaciones.",
    "q": "¿Puede añadirse otro descuento de envío?",
    "answer": "Solo se aplica un descuento de envío por pedido. Para añadir un descuento en productos, comprueba que acepta todas las categorías del código combinado y que este también permite el descuento adicional."
  }
};
export const hints = {
  "ifRejected": "Si Shopify rechaza algunos códigos",
  "switchPlan": "Al pasar a Free",
  "ending": "Al finalizar la oferta",
  "clock": "Con el cambio de hora, una hora puede saltarse o repetirse. Comprueba la diferencia respecto a UTC."
};
