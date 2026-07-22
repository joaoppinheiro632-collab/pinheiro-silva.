import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="main-header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <h2>PINHEIRO & SILVA</h2>
            <span>FUNILARIA E PINTURA PREMIUM</span>
          </Link>
        </div>
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/sobre">Sobre a Empresa</Link>
          <Link to="/servicos">Serviços</Link>
          <Link to="/portfolio">Portfólio</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/area-cliente" className="nav-highlight">Área do Cliente</Link>
        </nav>
        <Link to="/solicitar-orcamento" className="btn-primary">Solicitar Orçamento</Link>
      </div>
    </header>
  );
}