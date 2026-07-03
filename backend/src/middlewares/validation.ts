import { Request, Response, NextFunction } from 'express';

// Middleware para validar el cuerpo de la petición de generación de guiones
export const validateGeneracionInput = (req: Request, res: Response, next: NextFunction): void => {
  const { tema, tipo } = req.body;

  // 1. Validar que exista el tema y sea una cadena no vacía
  if (!tema || typeof tema !== 'string' || tema.trim() === '') {
    res.status(400).json({
      error: 'El campo "tema" es obligatorio, debe ser un texto y no puede estar vacío.'
    });
    return;
  }

  // 2. Validar que exista el tipo y sea 'diapositiva' o 'infografia'
  if (!tipo || typeof tipo !== 'string' || !['diapositiva', 'infografia'].includes(tipo)) {
    res.status(400).json({
      error: 'El campo "tipo" es obligatorio y debe ser uno de los siguientes valores: "diapositiva" o "infografia".'
    });
    return;
  }

  // Si todo es válido, continúa al siguiente controlador/middleware
  next();
};
