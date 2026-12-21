/*
  CONFIGURACIÓN DEL FUNNEL
  ------------------------
  Este es el único archivo de texto que necesitas cambiar para adaptar la página
  a tu negocio. Los colores y la tipografía están en estilos.css (arriba del todo).
*/
window.FUNNEL = {
  // Nombre corto del lead magnet. Se guarda en cada registro de tu hoja.
  lead_magnet: "clase-patrimonio",

  marca: {
    nombre: "Patrimonio",
    // Ruta o URL de tu logo (opcional). Ejemplo: "logo.png". Vacío = solo texto.
    logo: "logo.png"
  },

  // Textos de la primera pantalla
  textos: {
    antetitulo: "Clase gratuita para mujeres que quieren su propio patrimonio",
    titulo: "Cómo convertir lo que ganas en un patrimonio propio, en automático y sin depender de tu fuerza de voluntad",
    bajada: "Responde 3 preguntas y te envío la clase por WhatsApp. Toma menos de un minuto.",
    incluye_titulo: "En la clase vas a ver",
    incluye: [
      "Por qué ganar bien y ahorrar «lo que sobra» casi nunca se convierte en patrimonio",
      "Los 4 pilares de Mi Fondo Mi Voz para que una parte de tu ingreso se quede contigo cada mes, en automático",
      "Cómo calcular cuánto necesitas para el día en que quieras bajar el ritmo"
    ],
    // Línea legal al pie del formulario (no la quites: es parte de tu aviso de privacidad)
    aviso_parcial: "Lo que escribas aquí se guarda aunque no termines, para poder ayudarte si se corta la conexión.",
    boton_final: "Quiero la clase",
    // Video opcional debajo del cuestionario. URL de YouTube tipo "https://www.youtube.com/embed/ID" o vacío.
    video_embed: ""
  },

  /*
    PREGUNTAS DE CALIFICACIÓN
    Una pregunta por pantalla, en este orden. La primera aparece en cuanto carga la página.
    - Las opciones con  descalifica: true  son las "puertas": si la persona elige una,
      queda como NO calificada (igual recibe el contenido, pero a Meta no se le avisa).
    - Una pregunta sin ninguna opción que descalifique sirve para conocer a la persona.
  */
  preguntas: [
    {
      id: "situacion",
      texto: "¿Hoy tienes un ingreso propio?",
      opciones: [
        { texto: "Sí, trabajo en una empresa", valor: "empleada" },
        { texto: "Sí, soy independiente o tengo mi negocio", valor: "independiente" },
        { texto: "Por ahora no tengo ingreso propio", valor: "sin_ingreso", descalifica: true }
      ]
    },
    {
      id: "capacidad",
      texto: "¿Cuánto ganas al mes, más o menos?",
      opciones: [
        { texto: "Menos de $40,000", valor: "menos_40k", descalifica: true },
        { texto: "Entre $40,000 y $100,000", valor: "40k_100k" },
        { texto: "Más de $100,000", valor: "mas_100k" }
      ]
    },
    {
      id: "freno",
      texto: "¿Qué te frena más para empezar a construir tu patrimonio?",
      opciones: [
        { texto: "No sé si podría sostener un ahorro cada mes", valor: "sostener" },
        { texto: "Siempre lo dejo para después", valor: "postergar" },
        { texto: "No sé en quién confiar mi dinero", valor: "confianza" }
      ]
    }
  ],

  // Datos de contacto (última pantalla)
  contacto: {
    pedir_correo: true,
    lada_por_defecto: "52",
    ladas: [
      ["52", "México"], ["1", "Estados Unidos"]
    ]
  },

  // Tu aviso de privacidad (página privacidad.html de esta misma carpeta)
  privacidad_url: "privacidad.html",
  privacidad: {
    responsable: "Ana Montanaro",
    correo_contacto: "asegurate@anamontanaro.mx",
    finalidad: "enviarte la clase que pediste y contactarte por WhatsApp o correo para ofrecerte una llamada sobre nuestros servicios de planeación patrimonial"
  },

  // Meta: el ID de tu pixel (conjunto de datos). Se llena en el módulo 06.
  meta: {
    pixel_id: "1982997116008613"
  },

  // URL de la aplicación web de Google Apps Script (termina en /exec). Se llena en el módulo 05.
  apps_script_url: "https://script.google.com/macros/s/AKfycbwTKZApfHttComp9dMKuqWpQt1hky6ECNRUVRWjiIf6avPMDwSHsLeYDYuzskvgqY2o/exec",

  // WhatsApp donde la persona te escribe para pedir el contenido
  whatsapp: {
    numero: "525535942654",
    // {nombre} y {correo} se reemplazan solos. Deja el correo: te sirve para ligar el chat con tu hoja.
    mensaje: "Hola Ana, soy {nombre}. Me registré con el correo {correo} y quiero recibir la clase para construir mi patrimonio.",
    numero_visible: "+52 55 3594 2654"
  },

  // Página de entrega (gracias.html)
  entrega: {
    titulo: "Listo, {nombre}. Tu clase te llega por WhatsApp.",
    texto: "Te la envío por WhatsApp para poder resolver tus dudas en la misma conversación.",
    pasos: [
      "Toca el botón de abajo.",
      "Envía el mensaje que ya va escrito.",
      "Te respondo con el enlace de la clase."
    ],
    boton: "Pedir mi clase por WhatsApp",
    respaldo: "¿No se abrió WhatsApp? Escríbeme a este número:"
  }
};
