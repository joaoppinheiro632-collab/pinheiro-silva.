import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1>Especialistas em Funilaria e Pintura Automotiva</h1>
            <p>Restauração perfeita, acabamento de alta precisão e padrão de fábrica para o seu veículo.</p>
            <div className="hero-buttons">
              <Link to="/solicitar-orcamento" className="btn-primary">Solicitar Orçamento</Link>
              <a href="https://wa.me/5511999998888" target="_blank" rel="noreferrer" className="btn-whatsapp">
                WhatsApp Direto
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container section-padding">
        <div className="section-title">
          <h2>Nossos Serviços Premium</h2>
          <p>Tecnologia avançada para cuidar da estática e estrutura do seu automóvel.</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="img-placeholder">[Imagem: Funilaria]</div>
            <h3>Funilaria de Alta Precisão</h3>
            <p>Recuperação de peças e estrutura com preservação das características originais do veículo.</p>
            <Link to="/servicos" className="card-link">Saiba Mais &rarr;</Link>
          </div>
          <div className="service-card">
            <div className="img-placeholder">[Imagem: Pintura]</div>
            <h3>Pintura Automotiva</h3>
            <p>Laboratório próprio de tintas, cabine pressurizada e espectrofotômetro para cor idêntica.</p>
            <Link to="/servicos" className="card-link">Saiba Mais &rarr;</Link>
          </div>
          <div className="service-card">
            <div className="img-placeholder">[Imagem: Martelinho]</div>
            <h3>Martelinho de Ouro</h3>
            <p>Remoção de amassados sem danificar a pintura original do seu carro.</p>
            <Link to="/servicos" className="card-link">Saiba Mais &rarr;</Link>
          </div>
        </div>
      </section>
    </div>
  );
}