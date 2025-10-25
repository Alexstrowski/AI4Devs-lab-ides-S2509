export interface CandidateFormData {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
  cv?: File;
}

export interface CandidateResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    name: string;
    lastName: string;
    email: string;
    createdAt: string;
  };
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  errors?: ValidationError[];
}

export interface CandidateState {
  isLoading: boolean;
  isSuccess: boolean;
  error: ApiError | null;
}