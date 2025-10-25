export interface CandidateInput {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  workExperience: string;
}

export interface CandidateResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    name: string;
    lastName: string;
    email: string;
    createdAt: Date;
  };
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface FileInfo {
  filename: string;
  originalname: string;
  mimetype: string;
  size: number;
  path: string;
}