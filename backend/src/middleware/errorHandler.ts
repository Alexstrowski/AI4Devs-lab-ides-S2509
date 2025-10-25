import { Request, Response, NextFunction } from 'express';
import { CandidateResponse } from '../types/candidate';

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error stack:', error.stack);

  // Multer file upload errors
  if (error instanceof Error && error.message.includes('LIMIT_FILE_SIZE')) {
    const response: CandidateResponse = {
      success: false,
      message: 'Error de validación',
      errors: [
        {
          field: 'cv',
          message: 'El archivo excede el tamaño máximo permitido (5MB)'
        }
      ]
    };
    res.status(400).json(response);
    return;
  }

  if (error instanceof Error && error.message.includes('LIMIT_UNEXPECTED_FILE')) {
    const response: CandidateResponse = {
      success: false,
      message: 'Error de validación',
      errors: [
        {
          field: 'cv',
          message: 'Tipo de archivo no permitido'
        }
      ]
    };
    res.status(400).json(response);
    return;
  }

  // Default server error
  const response: CandidateResponse = {
    success: false,
    message: 'Error interno del servidor. Por favor, inténtelo de nuevo.'
  };

  res.status(500).json(response);
};