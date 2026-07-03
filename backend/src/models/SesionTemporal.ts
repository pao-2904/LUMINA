import { Schema, model, Document } from 'mongoose';
import { GuionIASchema, IGuionIA } from './GuionIA';

// Interfaz que representa el documento de Sesión Temporal en TypeScript
export interface ISesionTemporal extends Document {
  id_sesion: string; // Identificador único de sesión (ej: UUID)
  tema_original: string; // El tema de origen ingresado por el usuario
  guiones: IGuionIA[]; // Lista de guiones generados (diapositivas o infografía)
  guion_aprobado_id?: string; // ID del guion seleccionado y aprobado
  estado: 'pendiente' | 'en_revision' | 'aprobado' | 'error'; // Estados del ciclo de vida
  creado_en: Date;
  expira_en: Date; // Timestamp de expiración para limpieza automática
}

// Esquema de Mongoose para la sesión temporal
const SesionTemporalSchema = new Schema<ISesionTemporal>({
  id_sesion: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  tema_original: {
    type: String,
    required: true,
    trim: true
  },
  guiones: {
    type: [GuionIASchema],
    default: []
  },
  guion_aprobado_id: {
    type: String,
    default: null
  },
  estado: {
    type: String,
    enum: ['pendiente', 'en_revision', 'aprobado', 'error'],
    default: 'pendiente',
    required: true
  },
  creado_en: {
    type: Date,
    default: Date.now,
    required: true
  },
  expira_en: {
    type: Date,
    required: true
  }
}, {
  collection: 'sesiones', // Colección explícita de MongoDB
  versionKey: false
});

// Índice TTL (Time To Live): El hilo de fondo de MongoDB eliminará automáticamente el documento
// cuando la fecha y hora actual supere la fecha almacenada en el campo "expira_en".
SesionTemporalSchema.index({ expira_en: 1 }, { expireAfterSeconds: 0 });

export const SesionTemporal = model<ISesionTemporal>('SesionTemporal', SesionTemporalSchema);
