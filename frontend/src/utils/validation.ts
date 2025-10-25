export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateFile = (file: File | null): { isValid: boolean; error?: string } => {
  if (!file) {
    return { isValid: true }; // File is optional
  }

  const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: 'Solo se permiten archivos PDF o DOCX'
    };
  }

  if (file.size > maxSize) {
    return {
      isValid: false,
      error: 'El archivo no puede exceder 5MB'
    };
  }

  return { isValid: true };
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateLength = (value: string, min: number, max: number): boolean => {
  const length = value.trim().length;
  return length >= min && length <= max;
};

export const VALIDATION_MESSAGES = {
  required: 'Este campo es obligatorio',
  email: 'Ingrese un email válido',
  minLength: (min: number) => `Debe tener al menos ${min} caracteres`,
  maxLength: (max: number) => `No puede exceder ${max} caracteres`,
  fileType: 'Solo se permiten archivos PDF o DOCX',
  fileSize: 'El archivo no puede exceder 5MB',
};