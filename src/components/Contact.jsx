import React from 'react';

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault(); // Impede o recarregamento
    alert("Obrigada pelo contato! Sua mensagem foi enviada com sucesso.");
    event.target.reset(); // Limpa o formulário
  };

  return (
    <section id="contato" className="contact-section">
      <h2>Vamos conversar?</h2>
      <form id="contact-form" className="form-container" onSubmit={handleSubmit}>
        <input type="text" id="nome" placeholder="Seu Nome" required />
        <input type="email" id="email" placeholder="Seu E-mail" required />
        <textarea
          id="mensagem"
          rows="5"
          placeholder="Sua Mensagem"
          required
        ></textarea>
        <button type="submit" className="btn-submit">Enviar Mensagem</button>
      </form>
    </section>
  );
};

export default Contact;