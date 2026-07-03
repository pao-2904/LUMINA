import { Request, Response, NextFunction } from 'express';

// Definición de una interfaz de error personalizada para manejar códigos de estado HTTP
export interface CustomError extends Error {
  statusCode?: number;
  status?: number;
}

// Middleware centralizado de manejo de errores en Express
export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  // 1. Imprimir la pila de llamadas del error para depuración
  console.error('[Error de Servidor]:', err);

  // 2. Determinar el código de estado HTTP adecuado (por defecto 500)
  const statusCode = err.statusCode || err.status || 500;
  
  // 3. Obtener el mensaje de error legible
  const message = err.message || 'Ocurrió un error interno en el servidor.';

  // 4. Responder al cliente de forma estructurada
  res.status(statusCode).json({
    exito: false,
    error: message,
    // Solo expone los detalles detallados en entornos locales o de desarrollo
    detalles: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
