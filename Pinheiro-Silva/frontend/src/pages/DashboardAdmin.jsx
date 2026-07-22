import React from 'react';
import './DashboardAdmin.css';

export default function DashboardAdmin() {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>PINHEIRO & SILVA</h2>
        <span className="sidebar-sub">Módulo ERP</span>
        <nav className="sidebar-nav">
          <a href="#dash" className="active">Dashboard</a>
          <a href="#kanban">Ordem de Serviço (Kanban)</a>
          <a href="#clientes">Clientes & Veículos</a>
          <a href="#orcamentos">Orçamentos</a>
          <a href="#financeiro">Financeiro</a>
          <a href="#relatorios">Relatórios</a>
        </nav>
      </aside>

      <main className="dashboard-content">
        <header className="dash-header">
          <h1>Visão Geral do Negócio</h1>
          <div className="user-profile">Operador: <strong>Administrador</strong></div>
        </header>

        <div className="metrics-grid">
          <div className="metric-card">
            <span>Solicitações Pendentes</span>
            <h3>12</h3>
          </div>
          <div className="metric-card">
            <span>Aguardando Aprovação</span>
            <h3>8</h3>
          </div>
          <div className="metric-card">
            <span>Veículos em Serviço</span>
            <h3>15</h3>
          </div>
          <div className="metric-card highlight">
            <span>Receita Mensal</span>
            <h3>R$ 148.500,00</h3>
          </div>
        </div>

        <section className="kanban-section">
          <h2>Quadro Kanban de Ordens de Serviço</h2>
          <div className="kanban-board">
            <div className="kanban-column">
              <h4>Em Análise (2)</h4>
              <div className="kanban-card">
                <span className="card-id">PS-2026-901</span>
                <strong>VW Golf GTI</strong>
                <p>Funilaria no Capô</p>
              </div>
            </div>
            <div className="kanban-column">
              <h4>Aprovado (3)</h4>
              <div className="kanban-card">
                <span className="card-id">PS-2026-885</span>
                <strong>Audi A4</strong>
                <p>Pintura Parcial</p>
              </div>
            </div>
            <div className="kanban-column">
              <h4>Em Serviço (4)</h4>
              <div className="kanban-card">
                <span className="card-id">PS-2026-821</span>
                <strong>BMW 320i</strong>
                <p>Polimento & Pintura</p>
              </div>
            </div>
            <div className="kanban-column">
              <h4>Finalizado (2)</h4>
              <div className="kanban-card">
                <span className="card-id">PS-2026-790</span>
                <strong>Porsche Macan</strong>
                <p>Martelinho de Ouro</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}