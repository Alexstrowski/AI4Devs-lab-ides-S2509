import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleAddCandidate = () => {
    navigate('/add-candidate');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Sistema ATS - Gestión de Candidatos</h1>
        <p>Bienvenido al sistema de seguimiento de candidatos</p>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-actions">
          <button 
            className="add-candidate-btn"
            onClick={handleAddCandidate}
            aria-label="Añadir nuevo candidato al sistema"
          >
            <span className="btn-icon">+</span>
            <span className="btn-text">Añadir Candidato</span>
          </button>
        </div>

        <div className="dashboard-info">
          <div className="info-card">
            <h3>Gestión de Candidatos</h3>
            <p>
              Utilice el botón "Añadir Candidato" para registrar nuevos candidatos 
              en el sistema ATS. Podrá incluir información personal, educación, 
              experiencia laboral y cargar su CV.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;