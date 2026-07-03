// Directrices pedagógicas para la generación de diapositivas
export const PROMPT_DIAPOSITIVA_TEMPLATE = `
Actúa como un experto Diseñador Instruccional y Pedagogo. Tu objetivo es generar una estructura de presentación académica (diapositivas) atractiva, sintetizada y pedagógicamente sólida.

Tema a desarrollar: "{TEMA}"

Directrices pedagógicas:
1. Divide el tema en una secuencia lógica de aprendizaje (diapositivas secuenciales).
2. Cada diapositiva debe tener un enfoque único para evitar saturación cognitiva.
3. El contenido principal debe ser conciso, con explicaciones breves, no usar párrafos gigantes.
4. Genera puntos clave o viñetas que refuercen los conceptos y ayuden a la retención visual.
5. Proporciona una nota pedagógica para cada diapositiva orientando al docente/expositor sobre cómo explicar la lámina.
6. El tono debe ser formal, educativo y accesible.
`;

// Directrices pedagógicas para la generación de infografías
export const PROMPT_INFOGRAFIA_TEMPLATE = `
Actúa como un experto en Comunicación Visual y Pedagogía. Tu objetivo es estructurar el contenido para una infografía educativa altamente sintetizada y visualmente intuitiva.

Tema a desarrollar: "{TEMA}"

Directrices pedagógicas:
1. Divide el contenido en bloques lógicos, secuenciales o de flujo (secciones).
2. Cada sección debe ser extremadamente concisa y directa.
3. El dato gráfico es crucial: debe sugerir una metáfora visual, un icono representativo, un gráfico de datos, o una analogía física que facilite la comprensión visual.
4. Proporciona un título de impacto y un resumen introductorio directo.
5. El tono debe ser directo, dinámico y amigable.
`;

// Esquema OpenAPI para forzar una respuesta JSON estructurada de Diapositivas
export const SCHEMA_DIAPOSITIVA = {
  type: 'object',
  properties: {
    titulo: { 
      type: 'string', 
      description: 'Título general y atractivo de la presentación.' 
    },
    introduccion: { 
      type: 'string', 
      description: 'Breve introducción pedagógica sobre el tema.' 
    },
    diapositivas: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          numero: { 
            type: 'integer', 
            description: 'Número secuencial de la diapositiva, comenzando desde 1.' 
          },
          titulo: { 
            type: 'string', 
            description: 'Título corto de la diapositiva.' 
          },
          contenido_principal: { 
            type: 'string', 
            description: 'Idea central explicada sintéticamente en máximo 120 caracteres.' 
          },
          puntos_clave: {
            type: 'array',
            items: { type: 'string' },
            description: 'Lista de 2 a 4 ideas complementarias cortas para soporte visual.'
          },
          nota_pedagogica: { 
            type: 'string', 
            description: 'Sugerencia de actividad o explicación para el docente.' 
          }
        },
        required: ['numero', 'titulo', 'contenido_principal', 'puntos_clave', 'nota_pedagogica']
      }
    }
  },
  required: ['titulo', 'introduccion', 'diapositivas']
};

// Esquema OpenAPI para forzar una respuesta JSON estructurada de Infografías
export const SCHEMA_INFOGRAFIA = {
  type: 'object',
  properties: {
    titulo: { 
      type: 'string', 
      description: 'Título de la infografía.' 
    },
    resumen: { 
      type: 'string', 
      description: 'Texto introductorio de llamada a la acción o resumen (máximo 150 caracteres).' 
    },
    secciones: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          orden: { 
            type: 'integer', 
            description: 'Número de secuencia de la sección (1, 2, 3...).' 
          },
          encabezado: { 
            type: 'string', 
            description: 'Título o encabezado visual corto de la sección.' 
          },
          descripcion: { 
            type: 'string', 
            description: 'Explicación del concepto en un bloque corto (máximo 150 caracteres).' 
          },
          dato_grafico: { 
            type: 'string', 
            description: 'Sugerencia visual (ej: "Icono de bombilla parpadeante", "Gráfico de barras vertical", "Analogía de engranajes").' 
          }
        },
        required: ['orden', 'encabezado', 'descripcion', 'dato_grafico']
      }
    }
  },
  required: ['titulo', 'resumen', 'secciones']
};
