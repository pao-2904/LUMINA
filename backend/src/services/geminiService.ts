import { GoogleGenAI } from '@google/genai';

/**
 * Servicio encargado de la comunicación con la API de Google Gemini.
 * Realiza llamadas robustas configurando esquemas estructurados de JSON,
 * controlando tiempos de espera (timeouts) y manejando reintentos.
 */

// Validador rápido de la variable de entorno al cargar el servicio
if (!process.env.GEMINI_API_KEY) {
  console.warn('ADVERTENCIA: La variable de entorno GEMINI_API_KEY no está configurada.');
}

/**
 * Genera contenido estructurado usando Gemini 2.0 Flash y lo valida contra un esquema OpenAPI.
 * Incorpora un sistema de reintentos automático ante errores temporales de red o cuotas.
 * 
 * @param prompt Mensaje de instrucciones combinando la plantilla pedagógica y el tema del usuario.
 * @param schema Esquema OpenAPI con el formato JSON esperado.
 * @param retries Cantidad de reintentos permitidos (por defecto 3).
 * @returns Promesa con el objeto JSON parseado y validado.
 */
export const generarContenidoEstructurado = async (
  prompt: string,
  schema: Record<string, any>,
  retries: number = 3
): Promise<Record<string, any>> => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('No se puede generar contenido porque la variable GEMINI_API_KEY no está configurada en las variables de entorno.');
  }

  // Inicialización del SDK oficial @google/genai
  // Se establece un timeout global de 30 segundos en httpOptions para evitar cuelgues indefinidos
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      timeout: 30000 // 30 segundos de tiempo límite por petición
    }
  });

  let ultimoError: any = null;

  for (let intento = 1; intento <= retries; intento++) {
    try {
      console.log(`[Gemini Service] Enviando petición al modelo gemini-2.0-flash (Intento ${intento}/${retries})...`);

      const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
          // Obliga al modelo a responder estrictamente en formato JSON
          responseMimeType: 'application/json',
          // Establece el esquema OpenAPI estructurado que debe cumplir la respuesta
          responseSchema: schema
        }
      });

      const responseText = response.text;

      if (!responseText) {
        throw new Error('El modelo de Gemini no devolvió ningún texto.');
      }

      // Validar y parsear el JSON
      const jsonParseado = JSON.parse(responseText);

      console.log('[Gemini Service] Respuesta recibida y parseada con éxito.');
      return jsonParseado;

    } catch (error: any) {
      ultimoError = error;
      console.error(`[Gemini Service] Error en intento ${intento}/${retries}:`, error.message || error);

      // Si aún quedan reintentos, esperamos un lapso exponencial antes de reintentar
      if (intento < retries) {
        const tiempoEspera = intento * 2000; // 2s, luego 4s...
        console.log(`[Gemini Service] Esperando ${tiempoEspera / 1000} segundos antes de reintentar...`);
        await new Promise(resolve => setTimeout(resolve, tiempoEspera));
      }
    }
  }

  // Excepción controlada si fallan todos los reintentos
  throw new Error(`La generación de contenido a través de la API de Gemini ha fallado tras ${retries} intentos. Detalle: ${ultimoError?.message || ultimoError}`);
};
