import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { SesionTemporal } from '../models/SesionTemporal';
import { IGuionIA } from '../models/GuionIA';
import { generarContenidoEstructurado } from '../services/geminiService';
import {
  PROMPT_DIAPOSITIVA_TEMPLATE,
  PROMPT_INFOGRAFIA_TEMPLATE,
  SCHEMA_DIAPOSITIVA,
  SCHEMA_INFOGRAFIA
} from '../services/pedagogicalPrompts';

/**
 * Controlador para la generación de guiones pedagógicos asistidos por IA.
 * Se encarga de:
 * 1. Inicializar el registro de la sesión en base de datos.
 * 2. Combinar el tema del usuario con los prompts pedagógicos preestablecidos.
 * 3. Ejecutar la llamada a la API de Gemini.
 * 4. Actualizar el estado de la sesión de base de datos según el resultado (éxito/error).
 */
export const generarGuion = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  let sesionDocument: any = null;

  try {
    const { tema, tipo } = req.body;

    // 1. Generar identificadores únicos y establecer expiración de la sesión (24 horas)
    const idSesion = crypto.randomUUID();
    const expiraEn = new Date(Date.now() + 24 * 60 * 60 * 1000); // Expiración en 24h

    // 2. Registrar de manera temprana la sesión en MongoDB con estado "pendiente"
    sesionDocument = await SesionTemporal.create({
      id_sesion: idSesion,
      tema_original: tema,
      guiones: [],
      estado: 'pendiente',
      expira_en: expiraEn
    });

    console.log(`[Controller] Registro inicial creado en la colección "sesiones" para ID: ${idSesion}`);

    // 3. Selección de la plantilla de directrices y esquema correspondiente
    let promptPlantilla = '';
    let esquemaRespuesta: Record<string, any> = {};

    if (tipo === 'diapositiva') {
      promptPlantilla = PROMPT_DIAPOSITIVA_TEMPLATE;
      esquemaRespuesta = SCHEMA_DIAPOSITIVA;
    } else {
      promptPlantilla = PROMPT_INFOGRAFIA_TEMPLATE;
      esquemaRespuesta = SCHEMA_INFOGRAFIA;
    }

    // Inyectar el tema provisto por el usuario dentro de las directrices del prompt
    const promptFinal = promptPlantilla.replace('{TEMA}', tema);

    // 4. Consultar al servicio de Gemini (con lógica interna de timeouts y reintentos)
    const contenidoGenerado = await generarContenidoEstructurado(promptFinal, esquemaRespuesta);

    // 5. Estructurar el nuevo subdocumento GuionIA
    const nuevoGuion: IGuionIA = {
      id_guion: crypto.randomUUID(),
      tipo: tipo as 'diapositiva' | 'infografia',
      contenido: contenidoGenerado,
      creado_en: new Date()
    };

    // 6. Actualizar el documento de sesión con el guion recibido y cambiar el estado a "en_revision"
    sesionDocument.guiones.push(nuevoGuion);
    sesionDocument.estado = 'en_revision';
    await sesionDocument.save();

    console.log(`[Controller] Sesión ${idSesion} completada y actualizada a estado "en_revision".`);

    // 7. Retornar respuesta exitosa al frontend con el documento completo
    res.status(200).json({
      exito: true,
      mensaje: 'Guion pedagógico generado con éxito y guardado para revisión.',
      datos: sesionDocument
    });

  } catch (error: any) {
    console.error('[Controller] Error crítico en el flujo de generación:', error);

    // Si el registro de la sesión ya existía en base de datos, lo marcamos en estado de error
    if (sesionDocument) {
      try {
        sesionDocument.estado = 'error';
        await sesionDocument.save();
        console.log(`[Controller] Sesión ${sesionDocument.id_sesion} actualizada con estado "error".`);
      } catch (dbError) {
        console.error('[Controller] No se pudo guardar el estado de error en la base de datos:', dbError);
      }
    }

    // Propagar el error al middleware centralizado
    next(error);
  }
};
