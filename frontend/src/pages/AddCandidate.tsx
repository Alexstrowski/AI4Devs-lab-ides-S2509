import React from 'react';
import { useNavigate } from 'react-router-dom';
import CandidateForm from '../components/CandidateForm';

const AddCandidate: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="add-candidate-page">
      <nav className="breadcrumb">
        <button 
          className="breadcrumb-link"
          onClick={() => navigate('/')}
          aria-label="Volver al dashboard"
        >
          Dashboard
        </button>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">Añadir Candidato</span>
      </nav>

      <CandidateForm />
    </div>
  );
};

export default AddCandidate;