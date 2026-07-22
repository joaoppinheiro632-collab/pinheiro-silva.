import React from 'react';
import './Contato.css';

export default function Contato() {
  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Fale Conosco</h1>
        <p>Estamos prontos para atender você com agilidade e eficiência.</p>
      </div>

      <div className="contato-grid">
        <div className="contato-info">
          <h2>Canais de Atendimento</h2>
          <p><strong>Endereço:</strong> Av. Automotiva, 1500 - Bloco A - São Paulo, SP</p>
          <p><strong>WhatsApp:</strong> (11) 99999-8888</p>
          <p><strong>E-mail:</strong> contato@pinheiroesilva.com.br</p>
          <p><strong>Instagram:</strong> @pinheiroesilva_funilaria</p>

          <div className="mapa-placeholder">
            [ Google Maps Incorporado ]
          </div>
        </div>

        <div className="contato-form">
          <h2>Envie uma Mensagem</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Nome Completo</label>
              <input type="text" placeholder="Seu nome" required />
            </div>
            <div className="form-group">
              <label>E-mail</label>
              <input type="email" placeholder="seu@email.com" required />
            </div>
            <div className="form-group">
              <label>WhatsApp</label>
              <input type="text" placeholder="(11) 99999-9999" required />
            </div>
            <div className="form-group">
              <label>Mensagem</label>
              <textarea rows="5" placeholder="Como podemos ajudar?" required></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{width: '100%'}}>Enviar Mensagem</button>
          </form>
        </div>
      </div>
    </div>
  );
}