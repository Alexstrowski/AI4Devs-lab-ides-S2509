import { useState } from 'react';
import { apiClient } from '../config/api';
import { CandidateFormData, CandidateResponse, CandidateState, ApiError } from '../types/candidate';

export const useCandidates = () => {
  const [state, setState] = useState<CandidateState>({
    isLoading: false,
    isSuccess: false,
    error: null,
  });

  const createCandidate = async (candidateData: CandidateFormData): Promise<void> => {
    setState({
      isLoading: true,
      isSuccess: false,
      error: null,
    });

    try {
      // Create FormData for multipart/form-data request
      const formData = new FormData();
      
      // Add text fields
      formData.append('name', candidateData.name);
      formData.append('lastName', candidateData.lastName);
      formData.append('email', candidateData.email);
      formData.append('phone', candidateData.phone);
      formData.append('address', candidateData.address);
      formData.append('education', candidateData.education);
      formData.append('workExperience', candidateData.workExperience);
      
      // Add CV file if provided
      if (candidateData.cv) {
        formData.append('cv', candidateData.cv);
      }

      const response = await apiClient.post<CandidateResponse>('/api/candidates', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setState({
          isLoading: false,
          isSuccess: true,
          error: null,
        });
      } else {
        setState({
          isLoading: false,
          isSuccess: false,
          error: {
            message: response.data.message,
            errors: response.data.errors,
          },
        });
      }
    } catch (error) {
      const apiError = error as ApiError;
      setState({
        isLoading: false,
        isSuccess: false,
        error: apiError,
      });
    }
  };

  const resetState = () => {
    setState({
      isLoading: false,
      isSuccess: false,
      error: null,
    });
  };

  return {
    ...state,
    createCandidate,
    resetState,
  };
};