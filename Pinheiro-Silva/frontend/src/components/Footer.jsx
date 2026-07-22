import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        <div>
          <h3>Pinheiro & Silva</h3>
          <p>Excelência e precisão em funilaria e pintura automotiva de alto padrão.</p>
        </div>
        <div>
          <h4>Contato</h4>
          <p>WhatsApp: (11) 99999-8888</p>
          <p>Email: contato@pinheiroesilva.com.br</p>
          <p>Endereço: Av. Automotiva, 1500 - São Paulo, SP</p>
        </div>
        <div>
          <h4>Horário de Atendimento</h4>
          <p>Segunda a Sexta: 08:00 - 18:00</p>
          <p>Sábado: 08:00 - 12:00</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Pinheiro & Silva. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}