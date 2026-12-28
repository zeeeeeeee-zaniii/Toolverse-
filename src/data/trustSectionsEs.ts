// Spanish body sections for the trust + guide pages (trustPages.ts).
// Hand-translated, same facts and structure as the English source:
// owner Zainab Fatima, analytics/fonts/currency/local-storage
// disclosures unchanged. Lazy-loaded by TrustPage; the prerender
// imports it statically and asserts completeness at build time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_ES: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'La versión corta',
      body: [
        'ToolKoraHub está creado y gestionado por Zainab Fatima. Las herramientas de este sitio funcionan en tu propio navegador: cuando unes un PDF, comprimes una foto o cuentas palabras, ese trabajo ocurre en tu dispositivo y el archivo o texto que introdujiste no se sube a nuestro servidor.',
        'Eso no significa que tu navegador no haga ninguna petición de red. Cargar cualquier sitio web, incluido este, contacta con servidores. Las secciones siguientes nombran a cada tercero implicado para que puedas juzgar por ti mismo en lugar de confiar en un eslogan.',
      ],
    },
    {
      heading: 'Lo que no recopilamos',
      body: [
        'No hay cuentas de usuario, así que no guardamos nombres, contraseñas ni perfiles de los visitantes. No recibimos los archivos ni el texto que procesas con las herramientas, y no vendemos datos personales a nadie.',
      ],
    },
    {
      heading: 'Analítica (Google)',
      body: [
        'Usamos Google Analytics a través de Google Tag Manager para ver el uso agregado — por ejemplo, cuántas personas visitaron el sitio y qué herramientas son populares — y así saber qué mejorar. Google puede establecer cookies y procesar tu dirección IP y la información de tu dispositivo según su propia política de privacidad. La analítica nunca recibe el contenido de tus archivos ni el texto que escribes en una herramienta.',
        'Puedes bloquearlo con los ajustes de tu navegador, un bloqueador de contenido o las herramientas de exclusión del propio Google; todas las herramientas siguen funcionando sin ello.',
      ],
    },
    {
      heading: 'Fuentes (Google Fonts)',
      body: [
        'Las fuentes de la página se cargan desde Google Fonts, lo que significa que tu navegador contacta con los servidores de fuentes de Google y Google ve tu dirección IP en esa petición. Con las peticiones de fuentes no se envía ningún dato introducido en las herramientas.',
      ],
    },
    {
      heading: 'Tipos de cambio',
      body: [
        'Las herramientas de conversión de moneda obtienen tipos de cambio públicos de open.er-api.com. Solo sale de tu dispositivo la petición de los tipos; las cantidades que conviertes se quedan en tu navegador.',
      ],
    },
    {
      heading: 'Almacenamiento en tu dispositivo',
      body: [
        'El sitio guarda pequeñas preferencias en el almacenamiento local de tu navegador: tu idioma, el tema claro/oscuro, las herramientas guardadas y usadas recientemente, y una lista de herramientas en caché para que las páginas carguen más rápido y puedan funcionar sin conexión tras la primera visita. Esto se queda en tu dispositivo, no se nos envía, y puedes borrarlo en cualquier momento en los ajustes de datos del sitio de tu navegador.',
      ],
    },
    {
      heading: 'Alojamiento',
      body: [
        'El sitio está alojado en Cloudflare Pages. Como cualquier alojamiento, Cloudflare procesa datos básicos de la petición (dirección IP, tipo de navegador, página solicitada) para servir las páginas y proteger contra abusos, según su propia política de privacidad.',
      ],
    },
    {
      heading: 'Menores',
      body: [
        'ToolKoraHub es un sitio de utilidades para público general y no está dirigido a menores. No recopilamos a sabiendas información personal de menores; sin cuentas ni subidas, no hay nada que un menor pueda enviarnos.',
      ],
    },
    {
      heading: 'Tus derechos y contacto',
      body: [
        `Zainab Fatima es la persona responsable de este sitio. Para cualquier pregunta sobre privacidad, o para preguntar qué datos existen sobre ti (en la práctica: solo analítica agregada), escribe a ${TRUST_CONTACT_EMAIL} o envía un mensaje a @buildwithzainab_ en Instagram. Si esta política cambia, la nueva versión se publicará en esta página.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Quién crea esto',
      body: [
        'ToolKoraHub está creado y mantenido por Zainab Fatima, desarrolladora de sitios web y agentes de IA. Puedes ver su trabajo y escribirle en Instagram en @buildwithzainab_.',
      ],
    },
    {
      heading: 'Por qué existe',
      body: [
        'Las tareas cotidianas con archivos — reducir una foto para un formulario en línea, unir PDF, hacer una factura, calcular el zakat — suelen implicar subir documentos personales al servidor de un desconocido, crear una cuenta o encontrarse con un muro de pago. ToolKoraHub hace esos trabajos dentro de tu navegador: gratis, sin registro, y tus archivos se quedan en tu dispositivo.',
        'Pone el urdu primero, con compatibilidad completa de derecha a izquierda, junto al inglés y otros idiomas, e incluye herramientas específicas de Pakistán como los tamaños de foto para formularios de NADRA, FPSC y PPSC, calculadoras de zakat y de la factura eléctrica, y formato de CNIC.',
      ],
    },
    {
      heading: 'Límites honestos',
      body: [
        'Este es un sitio joven, creado de forma independiente. Algunas herramientas son más sencillas que las grandes alternativas comerciales, algunas versiones en otros idiomas son traducción automática y siguen mejorando, y los resultados de las calculadoras son estimaciones: confirma siempre las cifras importantes con la fuente oficial. Cuando una herramienta no puede hacer algo bien en el navegador, preferimos dejarla fuera antes que fingirla.',
      ],
    },
    {
      heading: 'Accesibilidad',
      body: [
        'Buscamos controles utilizables con teclado, contraste legible en los temas claro y oscuro, y marcado correcto de idioma y dirección para el urdu y otros idiomas de derecha a izquierda. Si algo es difícil de usar con tecnología de asistencia, dínoslo en la página de contacto y lo trataremos como un error.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Uso gratuito',
      body: [
        'Las herramientas de ToolKoraHub son gratuitas para uso personal y comercial, sin cuenta. Los archivos y documentos que creas con las herramientas son tuyos.',
      ],
    },
    {
      heading: 'Se ofrece tal cual',
      body: [
        'Las herramientas se ofrecen «tal cual», sin garantía de ningún tipo. Trabajamos para mantenerlas precisas y disponibles, pero no podemos garantizar que cada resultado esté libre de errores ni que el sitio esté siempre accesible. Guarda tus propias copias de los archivos originales importantes antes de editarlos.',
      ],
    },
    {
      heading: 'Calculadoras y estimaciones',
      body: [
        'Los resultados de las calculadoras — incluidos impuestos, zakat, factura eléctrica, préstamos, salud y promedios de admisión — son estimaciones basadas en los valores que introduces y las reglas integradas en cada herramienta. Los tipos y las normas oficiales cambian. Para decisiones de dinero, salud, asuntos legales o admisiones, confirma la cifra con la autoridad oficial o un profesional cualificado antes de actuar.',
      ],
    },
    {
      heading: 'Tu responsabilidad',
      body: [
        'Procesa solo archivos y contenido que tengas derecho a usar. No uses las herramientas para infringir la ley, vulnerar los derechos de otra persona o intentar interrumpir el sitio o acceder sin autorización a él o a su zona de administración.',
      ],
    },
    {
      heading: 'Firmas y documentos',
      body: [
        'Editar un PDF (unir, dividir, anotar) puede invalidar las firmas digitales existentes y puede eliminar marcadores, campos de formulario o adjuntos. Comprueba el resultado antes de enviarlo a cualquier sitio oficial.',
      ],
    },
    {
      heading: 'Cambios',
      body: [
        'Las herramientas y estas condiciones pueden cambiar a medida que el sitio mejora. La versión vigente es la de esta página.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Ponte en contacto',
      body: [
        `ToolKoraHub está gestionado por Zainab Fatima. Correo: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Los informes de errores son más útiles con el nombre de la herramienta, tu dispositivo/navegador y lo que esperabas frente a lo que ocurrió. Por favor, nunca envíes por correo contraseñas, códigos OTP, números de CNIC ni documentos privados: nunca los necesitamos para arreglar una herramienta.',
      ],
    },
    {
      heading: 'Peticiones de herramientas',
      body: [
        'Si falta una herramienta que necesitas, di qué trabajo debería hacer. Las peticiones que ayudan a muchas personas, especialmente tareas en urdu y relacionadas con formularios de Pakistán, pasan al frente de la cola.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'No se aloja ninguna subida de usuarios',
      body: [
        'Las herramientas de ToolKoraHub procesan los archivos dentro del navegador del visitante. No alojamos, almacenamos ni publicamos archivos subidos por los usuarios, así que no hay contenido de usuarios en nuestros servidores que retirar.',
      ],
    },
    {
      heading: 'Informar de un problema',
      body: [
        `Si crees que el material de este sitio en sí (texto, imágenes o código) infringe tus derechos de autor, escribe a ${TRUST_CONTACT_EMAIL} con: tu nombre y contacto, identificación de la obra, la URL exacta de la página y una declaración de que crees de buena fe que el uso no está autorizado. Lo revisaremos y responderemos, y retiraremos o corregiremos el material cuando la reclamación sea válida.`,
        'El nombre ToolKoraHub, el logotipo y el contenido del sitio pertenecen a Zainab Fatima salvo que se indique lo contrario. Las bibliotecas de código abierto usadas por el sitio permanecen bajo sus propias licencias.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'La comprobación de 1 minuto',
      body: [
        'Abre cualquier herramienta de archivos, por ejemplo el unidor de PDF o el compresor de imágenes. Pulsa F12 (o clic derecho, Inspeccionar) y abre la pestaña Red. Límpiala, luego elige un archivo y ejecuta la herramienta.',
        'Verás la página, las fuentes y las peticiones de analítica que cargaron el sitio, pero ninguna petición que lleve tu archivo. El resultado se crea en la página y se descarga desde tu propio navegador.',
        'Comprobación más fuerte: carga la herramienta una vez, activa el modo avión y ejecútala de nuevo. Las herramientas que no necesitan datos en vivo siguen funcionando porque el trabajo es local. Las herramientas de moneda son la excepción: obtienen tipos de cambio públicos, nunca tus cantidades.',
      ],
    },
    {
      heading: 'Lo que sí sale de tu dispositivo',
      body: [
        'Lista honesta: Google Analytics (visitas agregadas), Google Fonts, peticiones de tipos de cambio y los datos normales de petición del alojamiento. Todo ello está nombrado en la Política de privacidad. El contenido de tus archivos y el texto de las herramientas no forman parte de nada de eso.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Requisitos comunes',
      body: [
        'Los formularios en línea en Pakistán suelen pedir una foto JPG pequeña. Límites típicos que se encuentran: solicitudes PPSC por debajo de unos 25KB, FPSC por debajo de unos 30KB, fotos de pasaporte/DGIP de unos 35x45mm y por debajo de unos 20KB, fotos de identificación tipo NADRA de unos 350x467 píxeles, y firmas de unos 10-20KB.',
        'Estos límites cambian y cada portal es la autoridad final. Lee siempre el tamaño escrito en el formulario que estás rellenando y luego crea la foto con esos KB exactos.',
      ],
    },
    {
      heading: 'Hazla en un minuto',
      body: [
        'Abre el centro de fotos para formularios, elige la herramienta de KB exactos para tu límite (20KB, 50KB, 100KB), selecciona tu foto y descarga el resultado. La foto se procesa en tu navegador y no se sube, lo cual importa para las fotos de CNIC y pasaporte.',
        'Consejos: usa un fondo liso, mira de frente a la cámara, evita sombras y filtros, y comprueba el tamaño del archivo descargado antes de enviarlo. Si el portal lo rechaza, prueba el siguiente tamaño en KB más bajo.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Empieza aquí',
      body: [
        'Para redacciones y tareas, el contador de palabras cuenta las palabras y caracteres en urdu mientras escribes. El conversor de urdu romanizado a urdu convierte texto en urdu romanizado a escritura urdu. El teclado en urdu ofrece un teclado en pantalla cuando tu dispositivo no tiene ninguno.',
        'Para formularios y cheques, la herramienta de rupias en palabras (urdu) escribe una cantidad en palabras en urdu. El conversor de calendario hiyrí cambia entre fechas hiyríes y gregorianas. Las calculadoras de zakat, factura eléctrica e impuesto móvil PTA cubren cálculos comunes de Pakistán.',
        'Todo es gratis, no necesita registro y tu texto se queda en tu navegador. Cambia el idioma del sitio a urdu para una interfaz completa de derecha a izquierda.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Tramos: el precio sube por escalones',
      body: [
        'La electricidad residencial en Pakistán se cobra por tramos: el primer bloque de unidades (por ejemplo hasta 100) tiene un precio por unidad, el siguiente bloque (101-200) uno más alto, luego 201-300, 301-400 y más arriba aún más alto. Como las unidades posteriores cuestan más, duplicar tus unidades más que duplica el cargo por energía.',
        'Sobre el cargo por energía vienen cargos fijos, ajuste por precio del combustible, ajuste trimestral de tarifa, impuesto sobre la electricidad, GST y otros gravámenes. Estos cambian según el mes y la compañía (LESCO, K-Electric, IESCO, MEPCO y otras), por lo que dos hogares con las mismas unidades pueden recibir facturas diferentes.',
      ],
    },
    {
      heading: 'Protegido o no protegido: la línea de las 200 unidades',
      body: [
        'Los consumidores que se mantienen en 200 unidades o menos durante varios meses seguidos se consideran protegidos y pagan tarifas más bajas. Supera las 200 y puedes perder esa condición, de modo que la siguiente factura se cobra a tarifas no protegidas: ese es el salto que la gente nota cuando 201 unidades cuestan mucho más que 199.',
        'El ahorro práctico se sigue de la estructura: mantén el uso mensual por debajo del límite de tramo que tengas cerca, desplaza las cargas pesadas (plancha, bomba de agua, aire acondicionado) fuera del mismo periodo de facturación cuando sea posible, y lee tu contador cerca de la fecha de lectura para que una lectura estimada no te empuje sobre un límite.',
      ],
    },
    {
      heading: 'Estima antes de que llegue la factura',
      body: [
        'Usa la calculadora de factura eléctrica de Pakistán en ToolKoraHub: introduce tus unidades para ver la estimación por tramos y entender en qué tramo caes. Es una estimación para planificar: la calculadora usa la tarifa doméstica S.R.O. 279(I)/2026 (12 feb 2026, verificada por última vez el 2026-12-27), las tarifas las revisan NEPRA y el gobierno, y el importe a pagar es siempre el impreso en tu factura oficial.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Las tres preguntas',
      body: [
        'El cálculo del zakat responde a tres preguntas: (1) ¿Cuál es mi riqueza sujeta a zakat? (2) ¿Alcanza el nisab? (3) ¿Ha pasado un año lunar manteniéndose en el nisab o por encima? Si la respuesta a todo es sí, el zakat es el 2,5 % de la cantidad neta.',
        'La riqueza sujeta a zakat normalmente incluye efectivo, saldos bancarios, oro, plata, mercancías/existencias comerciales para la venta y dinero que te deben y esperas recuperar. Tu casa, coche y pertenencias personales no se incluyen. Las deudas vencidas se restan.',
      ],
    },
    {
      heading: 'Nisab: medida en oro o en plata',
      body: [
        'El umbral del nisab se mide comúnmente como el valor de 87,48 gramos de oro o 612,36 gramos de plata. Como la plata es más barata, el nisab en plata es mucho más bajo, y muchos eruditos aconsejan usarlo para que se purifique más riqueza y llegue más a quienes lo necesitan; otros usan la medida en oro. Esta elección cambia si el zakat es debido o no para cantidades menores, así que sigue la orientación en la que confíes.',
        'Valora el oro y la plata al precio de mercado de hoy en tu fecha de zakat. Para las joyas, la práctica difiere entre escuelas de pensamiento, especialmente para piezas de uso personal habitual.',
      ],
    },
    {
      heading: 'Ejemplo resuelto y herramienta',
      body: [
        'Ejemplo: efectivo y banco Rs 400.000, oro por valor de Rs 600.000, mercancías comerciales Rs 200.000, deudas vencidas Rs 100.000. Neto = Rs 1.100.000. Si eso está por encima de tu nisab, zakat = 2,5 % de 1.100.000 = Rs 27.500.',
        'La calculadora de zakat de Pakistán en ToolKoraHub hace esta aritmética por ti en tu navegador. Es una calculadora, no una fatwa: para pensiones, valoración de existencias comerciales o riqueza familiar conjunta, confírmalo con un erudito cualificado.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Primero el orden, después el tamaño',
      body: [
        'Los portales suelen pedir un solo PDF con varios documentos. Ponlos en el orden en que los enumera el anuncio (normalmente CNIC, página de foto, certificados de estudios, experiencia), únelos y solo entonces comprime. Comprimir cada archivo por separado primero desperdicia calidad y hace impredecible el tamaño final.',
        'Usa el unidor de PDF en ToolKoraHub y luego abre el archivo unido y comprueba que cada página está presente, derecha y legible antes de reducirlo.',
      ],
    },
    {
      heading: 'Límites exactos en KB',
      body: [
        'Si el portal dice menos de 500KB, apunta un poco por debajo del límite, no exactamente en él, porque los portales miden los kilobytes de forma ligeramente distinta. Las herramientas de tamaño exacto (comprimir PDF a 100KB, 200KB, 500KB, 1MB) buscan la calidad automáticamente. Las páginas escaneadas se comprimen mucho menos que los PDF de texto; un escaneo borroso forzado a 100KB puede volverse ilegible y hacer que rechacen la solicitud, así que vuelve a escanear con buena luz en lugar de aplastar un mal escaneo.',
        'La compresión a tamaño exacto puede rasterizar las páginas, lo que elimina el texto seleccionable y la validez de la firma digital. Guarda tu PDF unido original; envía solo la copia comprimida.',
      ],
    },
    {
      heading: 'Comprobación final antes de enviar',
      body: [
        'Abre el archivo exacto que vas a subir. Comprueba la primera y la última página, amplía al 100 % el texto más pequeño, confirma que el nombre del archivo es sencillo (tu nombre y el documento, sin caracteres especiales) y guarda una copia de lo que enviaste con la fecha.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Las relaciones fijas',
      body: [
        'Las relaciones entre las unidades no cambian: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, y 1 murabba (cuadrado) = 25 acres en la mayor parte de Punjab. Así, 10 marla es medio kanal, y 2 kanal es un cuarto de acre.',
      ],
    },
    {
      heading: '¿Qué marla? 272,25 o 225 pies cuadrados',
      body: [
        'El marla estándar usado en los registros de ingresos es de 272,25 pies cuadrados (30,25 yardas cuadradas), lo que hace 1 kanal = 5.445 pies cuadrados y 1 acre = 43.560 pies cuadrados. Algunas sociedades de vivienda y parcelas urbanas antiguas usan un marla de 225 pies cuadrados (25 yardas cuadradas), haciendo su kanal de 4.500 pies cuadrados. La diferencia es de alrededor del 17 %, suficiente para cambiar una negociación de precio, así que pregunta siempre qué marla están usando el vendedor y el registro, y confírmalo con el documento fard/registro.',
      ],
    },
    {
      heading: 'Ejemplos resueltos',
      body: [
        'Una parcela de 5 marla con el marla estándar es 5 x 272,25 = 1.361,25 pies cuadrados. Una parcela de 1 kanal es 20 marla = 5.445 pies cuadrados. Un terreno de 3 kanal 10 marla es 70 marla, que es 70/160 = 0,4375 acres.',
        'El conversor de marla, kanal y acre en ToolKoraHub hace esta aritmética al instante. Convierte unidades; no verifica la propiedad, los límites ni el estándar de marla en un registro concreto.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Los tramos se aplican al salario anual',
      body: [
        'El impuesto sobre el salario se calcula sobre el salario anual imponible total, no mes a mes. Cada tramo grava solo los ingresos dentro de él: el primer tramo puede gravarse al 0 %, el siguiente a un porcentaje pequeño y los tramos superiores a tipos más altos. Tu tipo efectivo es, por tanto, menor que el tipo del tramo superior que se aplica a tu última rupia.',
        'Los empleadores estiman tu salario anual, calculan el impuesto anual y retienen aproximadamente una doceava parte cada mes. Una bonificación, atrasos, un aumento a mitad de año o incorporarse/salir a mitad de año cambia la estimación, de modo que un mes puede mostrar una deducción mayor que salda la diferencia.',
      ],
    },
    {
      heading: 'Qué cuenta, qué reduce el impuesto',
      body: [
        'El salario base y la mayoría de las asignaciones en efectivo son imponibles. Algunas asignaciones y beneficios tienen exenciones específicas o tratamiento reducido según la Ordenanza del Impuesto sobre la Renta, y el fondo de previsión aprobado, la pensión y ciertos créditos por inversión/donaciones pueden reducir la obligación final cuando se reclaman correctamente en la declaración. La condición de declarante frente a no declarante afecta principalmente a los tipos de retención en muchas otras transacciones; para el salario, el cálculo por tramos es el núcleo.',
      ],
    },
    {
      heading: 'Estima y luego verifica',
      body: [
        'La calculadora de impuesto salarial de Pakistán en ToolKoraHub estima la retención mensual a partir de tu salario mensual usando los tramos salariales del año fiscal 2026-27 (Ley de Finanzas 2026, verificada por última vez el 2026-12-27). Los tramos se revisan en los presupuestos, así que trata el resultado como una estimación de planificación y verifícalo con tu nómina y la tabla de tramos de la FBR para el año fiscal correspondiente. Esta guía es información general, no asesoramiento fiscal para tu caso concreto.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Las cinco cosas que necesita cada factura',
      body: [
        'Una factura profesional contiene: tu nombre o nombre comercial y contacto, el nombre del cliente, un número de factura único, la fecha de emisión y la fecha de vencimiento del pago, y una lista detallada del trabajo con cantidad, tarifa e importe por línea. Añade el total, cualquier impuesto o descuento en su propia línea, e instrucciones de pago claras (banco, monedero o enlace de pago). La falta de instrucciones de pago es la razón más común por la que un trabajo terminado se paga tarde.',
        'Numera las facturas en secuencia (por ejemplo INV-001, INV-002) y nunca reutilices un número, ni siquiera para una factura cancelada. Los números secuenciales hacen que tus registros, tu declaración fiscal y el seguimiento con clientes sean fáciles de auditar.',
      ],
    },
    {
      heading: 'Fechas de vencimiento, anticipos y pago tardío',
      body: [
        'Indica la fecha de vencimiento como fecha de calendario, no solo «Net 30», para que no haya discusión sobre cuándo empezó a contar el plazo. Para clientes nuevos, un anticipo del 50 % antes de empezar el trabajo es práctica normal para autónomos en Pakistán y protege a ambas partes. Si el pago se retrasa, envía un recordatorio amable con la factura adjunta de nuevo; la mayoría de los pagos tardíos son olvido, no negativa.',
      ],
    },
    {
      heading: 'Hazla gratis en tu navegador',
      body: [
        'El centro generador de facturas en ToolKoraHub reúne herramientas de factura, recibo y presupuesto que funcionan en tu navegador sin registro ni subidas, de modo que los nombres de clientes e importes se quedan en tu dispositivo. Comprueba el total, la línea de impuestos y los datos bancarios una vez antes de enviar, y guarda una copia de cada factura que emitas. Esta guía es información general, no asesoramiento fiscal ni legal; confirma el tratamiento fiscal de tus ingresos con la orientación de la FBR o un contable.',
      ],
    },
  ],
};
