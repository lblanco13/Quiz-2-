// responses.js - Base de conocimiento del chatbot
const responses = [
  {
    keywords: ["hola", "buenos días", "buenas tardes", "buenas noches", "hey", "hi", "saludos"],
    answers: [
      "¡Hola! 👋 ¿En qué puedo ayudarte hoy?",
      "¡Hey! Me alegra que estés aquí. ¿Qué necesitas?",
      "¡Bienvenido! Soy tu asistente virtual. ¿Cómo puedo ayudarte?"
    ]
  },
  {
    keywords: ["cómo estás", "como estas", "qué tal", "que tal", "cómo te va", "como te va"],
    answers: [
      "¡Estoy genial, gracias por preguntar! 😊 ¿Y tú cómo estás?",
      "¡Todo bien por aquí! Listo para ayudarte. ¿Qué necesitas?"
    ]
  },
  {
    keywords: ["actores", "involucrados", "quienes participan", "roles", "usuarios del sistema"],
    answers: [
      "👥 Los actores del sistema son:\n• Productor\n• Propietario\n• Técnico\n• Funcionario"
    ]
  },
  {
    keywords: ["funciones del productor", "que hace el productor", "qué hace el productor", "rol del productor", "productor"],
    answers: [
      "🧑‍🌾 El productor gestiona su información personal (teléfono, correo, contraseña) y administra los lugares de producción y los lotes, pudiendo crearlos, consultarlos, modificarlos o eliminarlos según sus necesidades."
    ]
  },
  {
    keywords: ["funciones del propietario", "que hace el propietario", "qué hace el propietario", "rol del propietario", "propietario"],
    answers: [
      "🏠 El propietario gestiona su información personal (teléfono, correo, contraseña) y administra los predios, pudiendo crearlos, consultarlos, modificarlos o eliminarlos dentro del sistema."
    ]
  },
  {
    keywords: ["predio", "qué es un predio", "que es un predio", "número predial", "catastro"],
    answers: [
      "🗺️ Un predio es una unidad de terreno registrada oficialmente ante el catastro, identificada por un número predial o nombre, con ubicación geográfica definida, área en hectáreas y un propietario asociado. Debe estar previamente registrado ante el ICA para formar parte de un lugar de producción."
    ]
  },
  {
    keywords: ["lote", "qué es un lote", "que es un lote", "subdivisión", "subdivision", "cultivo"],
    answers: [
      "🌱 Un lote es una subdivisión de un lugar de producción que permite manejar de forma uniforme un cultivo específico. Se caracteriza por tener un área determinada, una especie vegetal, una fecha de siembra y una fecha de eliminación, además de información sobre su estado fitosanitario y productivo."
    ]
  },
  {
    keywords: ["lugar de producción", "lugar de produccion", "qué es un lugar de producción", "unidad agricola", "unidad agrícola"],
    answers: [
      "🏡 Un lugar de producción es la agrupación de uno o varios predios que operan como una sola unidad agrícola bajo la responsabilidad de un productor. Registra ubicación, especies cultivadas, áreas y capacidad productiva. Su registro y aprobación por el ICA mediante visita técnica es obligatorio."
    ]
  },
  {
    keywords: ["técnico", "tecnico", "funciones del técnico", "asistente técnico", "técnico ica", "tecnico ica"],
    answers: [
      "🔬 El técnico del ICA (asistente técnico) realiza visitas de verificación, evalúa el estado fitosanitario, fenológico y productivo de los cultivos, registra información detallada de los lotes, elabora informes técnicos y apoya el cumplimiento de requisitos exigidos por el ICA."
    ]
  },
  {
    keywords: ["inspección fitosanitaria", "inspeccion fitosanitaria", "inspecciones", "fitosanitaria", "plagas", "visita técnica", "visita tecnica"],
    answers: [
      "🔍 Las inspecciones fitosanitarias son visitas técnicas al lugar de producción para evaluar el estado sanitario de los cultivos, identificar plagas, medir niveles de infestación y verificar condiciones productivas. Generan informes para el control, seguimiento y toma de decisiones del ICA."
    ]
  },
  {
    keywords: ["ayuda", "help", "no sé", "no se", "no entiendo"],
    answers: [
      "🤝 Puedes preguntarme sobre:\n• Actores del sistema\n• Funciones del productor, propietario o técnico\n• Qué es un predio, lote o lugar de producción\n• Inspecciones fitosanitarias\n¿Qué necesitas saber?"
    ]
  },
  {
    keywords: ["gracias", "muchas gracias", "perfecto", "genial", "excelente"],
    answers: [
      "¡De nada! 😊 ¿Hay algo más en lo que pueda ayudarte?",
      "¡Con gusto! ¿Necesitas algo más?",
      "¡Fue un placer ayudarte! 👋"
    ]
  },
  {
    keywords: ["adiós", "adios", "chao", "hasta luego", "bye", "nos vemos"],
    answers: [
      "¡Hasta luego! 👋 Que tengas un excelente día.",
      "¡Adiós! Fue un placer atenderte. ¡Vuelve cuando quieras!"
    ]
  },
  {
    keywords: ["quién eres", "quien eres", "qué eres", "que eres", "eres un bot"],
    answers: [
      "🤖 Soy un asistente virtual del sistema ICA. Estoy aquí para responderte preguntas sobre el sistema, sus actores y conceptos clave."
    ]
  }
];

function getRandomAnswer(answers) {
  return answers[Math.floor(Math.random() * answers.length)];
}

function getResponse(message) {
  const lowerMessage = message.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  for (const item of responses) {
    const matched = item.keywords.some(keyword => {
      const normalizedKeyword = keyword.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return lowerMessage.includes(normalizedKeyword);
    });

    if (matched) {
      return getRandomAnswer(item.answers);
    }
  }

  const defaults = [
    "Hmm, no estoy seguro de entender tu pregunta. 🤔 ¿Puedes reformularla?",
    "No tengo información sobre eso aún. Puedes preguntarme sobre actores, predios, lotes, lugares de producción o inspecciones fitosanitarias.",
    "Esa pregunta está fuera de mi conocimiento actual. ¿Puedo ayudarte con algo del sistema ICA?"
  ];

  return getRandomAnswer(defaults);
}

module.exports = { getResponse };