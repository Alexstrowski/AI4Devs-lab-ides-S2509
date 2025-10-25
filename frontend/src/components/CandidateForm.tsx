import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { CandidateFormData, ValidationError } from '../types/candidate';
import { useCandidates } from '../hooks/useCandidates';
import { validateEmail, validateFile, validateRequired, validateLength, VALIDATION_MESSAGES } from '../utils/validation';
import FileUpload from './FileUpload';
import MessageAlert from './MessageAlert';

const CandidateForm: React.FC = () => {
  const navigate = useNavigate();
  const { createCandidate, isLoading, isSuccess, error, resetState } = useCandidates();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<CandidateFormData>();

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    setFileError('');
    
    if (file) {
      const validation = validateFile(file);
      if (!validation.isValid && validation.error) {
        setFileError(validation.error);
        setSelectedFile(null);
      }
    }
  };

  const onSubmit = async (data: CandidateFormData) => {
    // Clear any previous errors
    resetState();
    setFileError('');

    // Validate file if selected
    if (selectedFile) {
      const fileValidation = validateFile(selectedFile);
      if (!fileValidation.isValid && fileValidation.error) {
        setFileError(fileValidation.error);
        return;
      }
    }

    // Add file to form data
    const formData: CandidateFormData = {
      ...data,
      cv: selectedFile || undefined
    };

    await createCandidate(formData);
  };

  const handleCancel = () => {
    reset();
    setSelectedFile(null);
    setFileError('');
    resetState();
    navigate('/');
  };

  const handleSuccessClose = () => {
    resetState();
    navigate('/');
  };

  const getFieldError = (fieldName: string): string | undefined => {
    if (error?.errors) {
      const fieldError = error.errors.find((err: ValidationError) => err.field === fieldName);
      return fieldError?.message;
    }
    return undefined;
  };

  return (
    <div className="candidate-form-container">
      <div className="candidate-form">
        <header className="form-header">
          <h2>Añadir Nuevo Candidato</h2>
          <p>Complete la información del candidato para añadirlo al sistema ATS</p>
        </header>

        {isSuccess && (
          <MessageAlert
            type="success"
            message="Candidato añadido exitosamente"
            onClose={handleSuccessClose}
          />
        )}

        {error && !error.errors && (
          <MessageAlert
            type="error"
            message={error.message}
            autoHide={false}
            onClose={resetState}
          />
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="candidate-form-fields">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Nombre *
              </label>
              <input
                id="name"
                type="text"
                className={`form-input ${errors.name || getFieldError('name') ? 'error' : ''}`}
                disabled={isLoading}
                {...register('name', {
                  required: VALIDATION_MESSAGES.required,
                  validate: (value) => 
                    validateRequired(value) || VALIDATION_MESSAGES.required,
                  minLength: {
                    value: 2,
                    message: VALIDATION_MESSAGES.minLength(2)
                  },
                  maxLength: {
                    value: 50,
                    message: VALIDATION_MESSAGES.maxLength(50)
                  }
                })}
              />
              {(errors.name || getFieldError('name')) && (
                <span className="form-error">
                  {errors.name?.message || getFieldError('name')}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName" className="form-label">
                Apellido *
              </label>
              <input
                id="lastName"
                type="text"
                className={`form-input ${errors.lastName || getFieldError('lastName') ? 'error' : ''}`}
                disabled={isLoading}
                {...register('lastName', {
                  required: VALIDATION_MESSAGES.required,
                  validate: (value) => 
                    validateRequired(value) || VALIDATION_MESSAGES.required,
                  minLength: {
                    value: 2,
                    message: VALIDATION_MESSAGES.minLength(2)
                  },
                  maxLength: {
                    value: 50,
                    message: VALIDATION_MESSAGES.maxLength(50)
                  }
                })}
              />
              {(errors.lastName || getFieldError('lastName')) && (
                <span className="form-error">
                  {errors.lastName?.message || getFieldError('lastName')}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Correo Electrónico *
              </label>
              <input
                id="email"
                type="email"
                className={`form-input ${errors.email || getFieldError('email') ? 'error' : ''}`}
                disabled={isLoading}
                {...register('email', {
                  required: VALIDATION_MESSAGES.required,
                  validate: (value) => 
                    validateEmail(value) || VALIDATION_MESSAGES.email
                })}
              />
              {(errors.email || getFieldError('email')) && (
                <span className="form-error">
                  {errors.email?.message || getFieldError('email')}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Teléfono *
              </label>
              <input
                id="phone"
                type="tel"
                className={`form-input ${errors.phone || getFieldError('phone') ? 'error' : ''}`}
                disabled={isLoading}
                {...register('phone', {
                  required: VALIDATION_MESSAGES.required,
                  validate: (value) => 
                    validateLength(value, 8, 20) || 'Teléfono debe tener entre 8 y 20 caracteres'
                })}
              />
              {(errors.phone || getFieldError('phone')) && (
                <span className="form-error">
                  {errors.phone?.message || getFieldError('phone')}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address" className="form-label">
              Dirección *
            </label>
            <textarea
              id="address"
              rows={3}
              className={`form-textarea ${errors.address || getFieldError('address') ? 'error' : ''}`}
              disabled={isLoading}
              {...register('address', {
                required: VALIDATION_MESSAGES.required,
                validate: (value) => 
                  validateLength(value, 10, 200) || 'Dirección debe tener entre 10 y 200 caracteres'
              })}
            />
            {(errors.address || getFieldError('address')) && (
              <span className="form-error">
                {errors.address?.message || getFieldError('address')}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="education" className="form-label">
              Educación *
            </label>
            <textarea
              id="education"
              rows={4}
              placeholder="Ej: Licenciatura en Ingeniería de Sistemas - Universidad Nacional (2015-2019)"
              className={`form-textarea ${errors.education || getFieldError('education') ? 'error' : ''}`}
              disabled={isLoading}
              {...register('education', {
                required: VALIDATION_MESSAGES.required,
                validate: (value) => 
                  validateLength(value, 5, 500) || 'Educación debe tener entre 5 y 500 caracteres'
              })}
            />
            {(errors.education || getFieldError('education')) && (
              <span className="form-error">
                {errors.education?.message || getFieldError('education')}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="workExperience" className="form-label">
              Experiencia Laboral *
            </label>
            <textarea
              id="workExperience"
              rows={5}
              placeholder="Describa la experiencia laboral relevante del candidato..."
              className={`form-textarea ${errors.workExperience || getFieldError('workExperience') ? 'error' : ''}`}
              disabled={isLoading}
              {...register('workExperience', {
                required: VALIDATION_MESSAGES.required,
                validate: (value) => 
                  validateLength(value, 5, 1000) || 'Experiencia laboral debe tener entre 5 y 1000 caracteres'
              })}
            />
            {(errors.workExperience || getFieldError('workExperience')) && (
              <span className="form-error">
                {errors.workExperience?.message || getFieldError('workExperience')}
              </span>
            )}
          </div>

          <FileUpload 
            onFileSelect={handleFileSelect}
            error={fileError || getFieldError('cv')}
            disabled={isLoading}
          />

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? 'Guardando...' : 'Añadir Candidato'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CandidateForm;