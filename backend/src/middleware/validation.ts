import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../types/candidate';

export const candidateValidationRules = () => {
  return [
    body('name')
      .notEmpty()
      .withMessage('Nombre es obligatorio')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Nombre debe tener entre 2 y 50 caracteres'),
    
    body('lastName')
      .notEmpty()
      .withMessage('Apellido es obligatorio')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Apellido debe tener entre 2 y 50 caracteres'),
    
    body('email')
      .isEmail()
      .withMessage('Email debe tener un formato válido')
      .normalizeEmail()
      .isLength({ max: 100 })
      .withMessage('Email no puede exceder 100 caracteres'),
    
    body('phone')
      .notEmpty()
      .withMessage('Teléfono es obligatorio')
      .trim()
      .isLength({ min: 8, max: 20 })
      .withMessage('Teléfono debe tener entre 8 y 20 caracteres'),
    
    body('address')
      .notEmpty()
      .withMessage('Dirección es obligatoria')
      .trim()
      .isLength({ min: 10, max: 200 })
      .withMessage('Dirección debe tener entre 10 y 200 caracteres'),
    
    body('education')
      .notEmpty()
      .withMessage('Educación es obligatoria')
      .trim()
      .isLength({ min: 5, max: 500 })
      .withMessage('Educación debe tener entre 5 y 500 caracteres'),
    
    body('workExperience')
      .notEmpty()
      .withMessage('Experiencia laboral es obligatoria')
      .trim()
      .isLength({ min: 5, max: 1000 })
      .withMessage('Experiencia laboral debe tener entre 5 y 1000 caracteres')
  ];
};

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const validationErrors: ValidationError[] = errors.array().map(error => ({
      field: error.type === 'field' ? error.path : 'unknown',
      message: error.msg
    }));

    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: validationErrors
    });
  }
  
  next();
};

export const validateFileUpload = (req: Request, res: Response, next: NextFunction) => {
  const file = req.file;
  
  if (file) {
    const allowedMimes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedMimes.includes(file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: [{ field: 'cv', message: 'Solo se permiten archivos PDF o DOCX' }]
      });
    }
    
    if (file.size > maxSize) {
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: [{ field: 'cv', message: 'El archivo no puede exceder 5MB' }]
      });
    }
  }
  
  next();
};