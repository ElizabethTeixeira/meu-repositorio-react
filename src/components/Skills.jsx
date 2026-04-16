import React from 'react';

const Skills = () => {
  const skills = ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub'];

  return (
    <section id="habilidades" className="skills-section">
      <h2>Minhas Habilidades</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;