import React from 'react';
import { projetosData } from '../data/projetosData';

const Projects = () => {
  return (
    <section id="projetos" className="projects-section">
      <h2>Meus Projetos</h2>
      <div id="projects-grid" className="grid-container">
        {projetosData.map((projeto) => (
          <div key={projeto.id} className="card">
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noopener noreferrer">
              Ver Projeto &rarr;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;