import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { CandidateInput, CandidateResponse, FileInfo } from '../types/candidate';

const prisma = new PrismaClient();

export const createCandidate = async (req: Request, res: Response): Promise<void> => {
  try {
    const candidateData: CandidateInput = req.body;
    const file = req.file as Express.Multer.File | undefined;

    const candidate = await prisma.candidate.create({
      data: {
        name: candidateData.name,
        lastName: candidateData.lastName,
        email: candidateData.email,
        phone: candidateData.phone,
        address: candidateData.address,
        education: candidateData.education,
        workExperience: candidateData.workExperience,
        ...(file && {
          cvFileName: file.originalname,
          cvFilePath: file.path,
          cvFileSize: file.size,
          cvMimeType: file.mimetype
        })
      },
      select: {
        id: true,
        name: true,
        lastName: true,
        email: true,
        createdAt: true
      }
    });

    const response: CandidateResponse = {
      success: true,
      message: 'Candidato añadido exitosamente',
      data: candidate
    };

    res.status(201).json(response);

  } catch (error: any) {
    // Handle unique email constraint violation
    if (error.code === 'P2002' && error.meta?.target?.includes('email')) {
      const response: CandidateResponse = {
        success: false,
        message: 'Error de validación',
        errors: [
          {
            field: 'email',
            message: 'Este email ya está registrado en el sistema'
          }
        ]
      };
      res.status(400).json(response);
      return;
    }

    // Handle other database errors
    console.error('Error creating candidate:', error);
    const response: CandidateResponse = {
      success: false,
      message: 'Error interno del servidor. Por favor, inténtelo de nuevo.'
    };
    res.status(500).json(response);
  }
};