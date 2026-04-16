import React from 'react';
import fotoperfil from '../Image/foto portfolio.jpg';

const Hero = () => {
  return (
    <section id="sobre" className="hero-section">
      <div className="hero-content">
        <h1>Olá, sou Elizabeth Teixeira!</h1>
        <p>
          Estudante de Tecnologia em Sistemas para Internet,
          apaixonada por desenvolvimento web.
        </p>
      </div>
      <div className="hero-image">
        {/* Substitua o src pela importação caso use arquivos estáticos no Vite/CRA */}
        <img src={fotoperfil} alt="Foto de perfil profissional" />
      </div>
    </section>
  );
};

export default Hero;