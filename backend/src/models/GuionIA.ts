import { Schema } from 'mongoose';

// Interfaz para representar la estructura de un Guion generado por la IA en TypeScript
export interface IGuionIA {
  id_guion: string;
  tipo: 'diapositiva' | 'infografia';
  contenido: Record<string, any>; // Estructura JSON variable según el tipo (diapositivas o infografía)
  creado_en: Date;
}

// Esquema de Mongoose para el subdocumento GuionIA
export const GuionIASchema = new Schema<IGuionIA>({
  id_guion: { 
    type: String, 
    required: true 
  },
  tipo: { 
    type: String, 
    enum: ['diapositiva', 'infografia'], 
    required: true 
  },
  contenido: { 
    type: Schema.Types.Mixed, // Permite almacenar la estructura JSON devuelta por Gemini de manera flexible
    required: true 
  },
  creado_en: { 
    type: Date, 
    default: Date.now 
  }
}, { 
  _id: false // Evita generar un campo _id adicional para cada subdocumento
});
