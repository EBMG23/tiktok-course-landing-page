export type PhoneContact = {
  id: string;
  display: string;
  phone: string;
};

export const CONTACTS: PhoneContact[] = [
  { id: "whatsapp-1", display: "+58 412912 6548", phone: "584129126548" },
  { id: "whatsapp-2", display: "+58 424-7418161", phone: "584247418161" },
];

export const WHATSAPP_MESSAGES = {
  enroll:
    "Hola, quiero inscribirme en TikTok Sin Límites: De 0 a 50K Seguidores y LIVEs con Miles de Espectadores en 90 Días. ¿Me compartes las modalidades y el cupo disponible?",
  offer:
    "Hola, quiero asegurar mi cupo en TikTok Sin Límites. ¿Me confirmas la modalidad y la inversión disponible?",
  lead: "Hola, quiero el checklist gratis de LIVE",
  info: "Hola, quiero información sobre TikTok Sin Límites y cómo inscribirme.",
  consult: "Hola, tengo una consulta sobre TikTok Sin Límites antes de inscribirme.",
};

export function makeWhatsAppLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export type Lesson = {
  number: string;
  title: string;
  detail: string;
};

export type QuickWin = {
  number: number;
  name: string;
  action: string;
};

export type CourseModule = {
  number: number;
  week: number;
  title: string;
  summary: string;
  lessons: Lesson[];
  quickWin: QuickWin;
};

export const MODULES: CourseModule[] = [
  {
    number: 1,
    week: 1,
    title:
      "La Máquina de Seguidores - Configura Tu Perfil para que Cada Visitante Pulse 'Seguir'",
    summary:
      "Eliminas las fugas de tu perfil y lo conviertes en un embudo que transforma visitantes en seguidores.",
    lessons: [
      {
        number: "1.1",
        title:
          "Auditoría de perfil: las 5 fugas que hacen que te visiten y no te sigan.",
        detail:
          "Revisas foto, nombre, bio, videos fijados y llamada a la acción con una lista concreta de correcciones.",
      },
      {
        number: "1.2",
        title: "Nombre y biografía: tu promesa en menos de 3 segundos.",
        detail:
          "Creas una bio que explica qué gana la persona al seguirte, sin frases vacías.",
      },
      {
        number: "1.3",
        title: "Foto y coherencia visual: confianza antes del primer video.",
        detail:
          "Ajustas tu imagen para que un desconocido entienda tu tema y tu tono de un vistazo.",
      },
      {
        number: "1.4",
        title:
          "El escaparate: los 3 videos que debes fijar para convertir visitas en follows.",
        detail:
          "Eliges y ordenas tus mejores videos como prueba de que vales la pena.",
      },
      {
        number: "1.5",
        title:
          "La llamada a la acción perfecta: cómo pedir el follow sin sonar desesperado.",
        detail:
          "Defines la frase exacta con la que cierras cada video para que el «Seguir» sea el siguiente paso lógico.",
      },
    ],
    quickWin: {
      number: 1,
      name: "El Test del Desconocido",
      action:
        "Muestra tu perfil a 5 personas que no te conozcan y pregúntales: «¿Por qué te seguirías?». Corrige todo lo que no puedan responder en 3 segundos. No pases al Módulo 2 sin completarlo.",
    },
  },
  {
    number: 2,
    week: 2,
    title:
      "Hooks y Retención - El Motor que Hace que TikTok Muestre Tu Video a Millones",
    summary:
      "Dejas de depender de la suerte: diseñas los primeros 3 segundos y sostienes la atención hasta el final.",
    lessons: [
      {
        number: "2.1",
        title:
          "Cómo decide TikTok qué mostrar: las señales que te empujan a 'Para Ti'.",
        detail:
          "Entiendes el viaje de tu video desde que lo publicas hasta que compite por audiencias más grandes.",
      },
      {
        number: "2.2",
        title: "Los 4 ganchos que funcionan en 3 segundos.",
        detail:
          "Curiosidad, tensión, beneficio y contraste: los cuatro disparadores que frenan el scroll.",
      },
      {
        number: "2.3",
        title:
          "El loop abierto: cómo evitar que se vayan antes de ver tu mensaje.",
        detail:
          "Construyes una pregunta o promesa que se resuelve al final y sostiene la retención.",
      },
      {
        number: "2.4",
        title:
          "Retención en movimiento: cortes, texto, ritmo y subtítulos que sostienen la mirada.",
        detail:
          "Ajustas el montaje para que cada segundo empuje al siguiente y verlo dos veces tenga sentido.",
      },
      {
        number: "2.5",
        title: "Guion de un video que se ve hasta el final.",
        detail:
          "Plantilla: hook, conflicto, prueba, lección y cierre, con duración y ritmo claros.",
      },
    ],
    quickWin: {
      number: 2,
      name: "Video Loop de Retención",
      action:
        "Publica un video cuyo final conecte con el inicio y deja que se repita en loop. Mide la permanencia y las reproducciones de las primeras 24 horas.",
    },
  },
  {
    number: 3,
    week: 3,
    title:
      "Contenido de Crecimiento Acelerado - Los Formatos que TikTok Empuja a 'Para Ti'",
    summary:
      "Los formatos que el algoritmo empuja y cómo adaptarlos a tu tema sin perseguir tendencias ajenas.",
    lessons: [
      {
        number: "3.1",
        title: "Los 5 formatos que TikTok empuja a 'Para Ti'.",
        detail:
          "Lista, historia, mito/verdad, error corregido y detrás de cámaras: cuándo usar cada uno.",
      },
      {
        number: "3.2",
        title:
          "El método «tendencia útil»: adapta trends a tu nicho sin verte ridículo.",
        detail:
          "Filtras tendencias por relevancia y las conectas con tu mensaje en vez de copiarlas.",
      },
      {
        number: "3.3",
        title: "La arquitectura de un video viralizable.",
        detail:
          "Promesa, tensión, prueba, remate y una razón concreta para compartir.",
      },
      {
        number: "3.4",
        title: "Frecuencia y consistencia sin quemarte.",
        detail:
          "Defines un calendario realista para publicar, grabar y medir en sesiones cortas.",
      },
      {
        number: "3.5",
        title: "Cómo leer tus métricas para saber qué repetir.",
        detail:
          "Retención, reproducciones completas, compartidos y seguidores nuevos: qué significa cada número y qué cambiar.",
      },
    ],
    quickWin: {
      number: 3,
      name: "Mini-Serie de 3 Partes",
      action:
        "Publica una mini-serie de 3 videos sobre un mismo problema. Conecta cada final con la siguiente parte y guía a tu perfil para ver el cierre.",
    },
  },
  {
    number: 4,
    week: 4,
    title:
      "TikTok SEO y Alcance Pasivo - Cómo Ganar Seguidores Mientras Duermes",
    summary:
      "Conviertes las búsquedas de TikTok en un flujo de visitas y seguidores que no depende de publicar cada día.",
    lessons: [
      {
        number: "4.1",
        title: "TikTok también es un buscador: cómo funciona el SEO dentro de la app.",
        detail:
          "Entiendes cómo TikTok indexa y muestra resultados para que tu contenido aparezca cuando buscan tu tema.",
      },
      {
        number: "4.2",
        title: "Investigación de palabras clave con huecos de contenido.",
        detail:
          "Encuentras preguntas reales que la gente escribe y que nadie está respondiendo bien en tu nicho.",
      },
      {
        number: "4.3",
        title:
          "SEO dentro del video: qué dices, qué pones en pantalla y qué escribes en la descripción.",
        detail:
          "Colocas tu palabra clave en el lugar correcto y con la intención correcta.",
      },
      {
        number: "4.4",
        title: "El video «respuesta a búsqueda»: tráfico pasivo todos los días.",
        detail:
          "Responde en pantalla la pregunta literal y muestra el resultado en los primeros segundos.",
      },
      {
        number: "4.5",
        title:
          "Embudo de búsqueda a follow: cómo convertir visitas pasivas en seguidores.",
        detail:
          "Conectas tu perfil, tus videos fijados y una serie para que quien llega por búsqueda se quede.",
      },
    ],
    quickWin: {
      number: 4,
      name: "Video Respuesta a Búsqueda",
      action:
        "Elige una pregunta real de tu nicho, ponla en pantalla y graba un video de 20 a 40 segundos que la responda con un paso concreto. Prográmalo en tu calendario.",
    },
  },
  {
    number: 5,
    week: 5,
    title:
      "TikTok LIVE desde Cero - Cómo Hacer que el Algoritmo Empuje Tu Transmisión a Miles",
    summary:
      "Dejas de transmitir a ciegas: entiendes lo que TikTok mide en tiempo real y diseñas cada LIVE para entrenar esas señales.",
    lessons: [
      {
        number: "5.1",
        title: "Anatomía de una LIVE que el algoritmo recomienda.",
        detail:
          "Qué mira TikTok en los primeros minutos y por qué la mayoría de las transmisiones no pasan la prueba.",
      },
      {
        number: "5.2",
        title: "Las 5 métricas en tiempo real que debes vigilar.",
        detail:
          "Velocidad de entrada, permanencia promedio, interacción, retención a los 30s y shares: cómo leerlas en tu panel.",
      },
      {
        number: "5.3",
        title: "Los primeros 30 segundos: el filtro que decide si te empujan.",
        detail:
          "Escribes y ensayas una apertura que frena la fuga y da razones para quedarse.",
      },
      {
        number: "5.4",
        title:
          "El guion de retención: cómo mantener a la gente dentro minuto a minuto.",
        detail:
          "Estructura de bloques de 5 minutos con preguntas, promesas y momentos de interacción.",
      },
      {
        number: "5.5",
        title: "Tu cierre perfecto: de espectador a seguidor.",
        detail:
          "El final que resume el valor, pide el follow y convierte la próxima LIVE en una cita obligada.",
      },
    ],
    quickWin: {
      number: 5,
      name: "LIVE de Prueba de 20 Minutos",
      action:
        "Haz una LIVE de 20 minutos con la apertura de 30 segundos ensayada. Al terminar, anota tus 5 métricas y una sola mejora para tu próxima transmisión.",
    },
  },
  {
    number: 6,
    week: 6,
    title:
      "LIVEs Avanzados - De 10 Espectadores a 1,000+ y Fábrica de Seguidores",
    summary:
      "Tu siguiente nivel: formatos de LIVE que atraen y retienen, colaboraciones y un plan de 90 días.",
    lessons: [
      {
        number: "6.1",
        title:
          "Colaboraciones y LIVE en conjunto: multiplica tu alcance con creadores de tu nicho.",
        detail:
          "Cómo encontrar socios, proponer el formato y preparar una colaboración que beneficie a los dos.",
      },
      {
        number: "6.2",
        title: "De 10 a 100+ espectadores: el evento LIVE.",
        detail:
          "Anuncio, preparación y estructura de una transmisión especial que da a tu comunidad una cita inolvidable.",
      },
      {
        number: "6.3",
        title: "De 100 a 1,000+: ascenso con constancia y comunidad.",
        detail:
          "Usas la recurrencia y a tus mejores seguidores para que cada LIVE sea más grande que la anterior.",
      },
      {
        number: "6.4",
        title:
          "Fábrica de seguidores: convierte cada espectador en seguidor real.",
        detail:
          "Integras llamadas a la acción naturales, recordatorios y pruebas de valor durante la transmisión.",
      },
      {
        number: "6.5",
        title:
          "Comunidad y monetización: qué activar cuando tu audiencia ya responde.",
        detail:
          "Regalos, alianzas y colaboraciones de marca: cómo prepararte sin depender de ingresos prometidos.",
      },
      {
        number: "6.6",
        title: "Plan de 90 días: tu calendario de videos y LIVEs.",
        detail:
          "Organizas los 90 días en videos, transmisiones, revisiones y celebraciones. Terminas con el plan en la mano.",
      },
    ],
    quickWin: {
      number: 6,
      name: "LIVE Bola de Nieve y Plan de 90 Días",
      action:
        "Diseña tu LIVE Bola de Nieve: reúne los 3 bloques que mejor retuvieron en tus LIVE anteriores y conéctalos en una sola transmisión. Al terminar, baja tu plan de 90 días a un calendario.",
    },
  },
];

export const TOTAL_LESSONS = MODULES.reduce(
  (total, courseModule) => total + courseModule.lessons.length,
  0
);
