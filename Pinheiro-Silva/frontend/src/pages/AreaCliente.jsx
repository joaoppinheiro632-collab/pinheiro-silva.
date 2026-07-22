import React, { useState } from 'react';
import './AreaCliente.css';

export default function AreaCliente() {
  const [cpf, setCpf] = useState('');
  const [autenticado, setAutenticado] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (cpf.length >= 11) {
      setAutenticado(true);
    }
  };

  return (
    <div className="container page-padding">
      {!autenticado ? (
        <div className="login-cliente-box">
          <h2>Área do Cliente</h2>
          <p>Digite seu CPF para acompanhar suas solicitações e ordens de serviço.</p>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>CPF do Proprietário</label>
              <input 
                type="text" 
                placeholder="000.000.000-00" 
                value={cpf} 
                onChange={(e) => setCpf(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="btn-primary" style={{width: '100%'}}>Acessar Painel</button>
          </form>
        </div>
      ) : (
        <div className="cliente-dashboard">
          <div className="cliente-header">
            <h2>Bem-vindo, Carlos Eduardo Silva</h2>
            <button className="btn-secondary" onClick={() => setAutenticado(false)}>Sair</button>
          </div>

          <div className="card-solicitacao">
            <div className="solicitacao-top">
              <div>
                <h3>Protocolo: PS-2026-8821</h3>
                <p>Veículo: BMW 320i M Sport - Placa: ABC-1234</p>
              </div>
              <span className="badge-status aprovado">Aprovado</span>
            </div>

            <div className="progresso-container">
              <h4>Etapa Atual do Serviço</h4>
              <div className="kanban-step-bar">
                <div className="step completed">Aprovado</div>
                <div className="step active">Em Serviço</div>
                <div className="step">Finalizado</div>
                <div className="step">Entregue</div>
              </div>
            </div>

            <div className="orcamento-detalhes-box">
              <h4>Detalhamento do Orçamento #ORC-9941</h4>
              <ul>
                <li><span>Funilaria de Porta Dianteira</span> <strong>R$ 850,00</strong></li>
                <li><span>Pintura Automotiva com Verniz Especial</span> <strong>R$ 1.200,00</strong></li>
                <li><span>Polimento Técnico de Acabamento</span> <strong>R$ 450,00</strong></li>
              </ul>
              <div className="orcamento-total">
                <span>Valor Total:</span>
                <strong>R$ 2.500,00</strong>
              </div>
              <div className="orcamento-acoes">
                <button className="btn-primary">Aprovar Orçamento</button>
                <button className="btn-danger">Recusar Orçamento</button>
                <button className="btn-secondary">Baixar Orçamento em PDF</button>
              </div>
            </div>

            <div className="fotos-acompanhamento">
              <h4>Fotos do Acompanhamento do Serviço</h4>
              <div className="galeria-fotos">
                <div className="foto-item">[Foto: Veículo na Estufa]</div>
                <div className="foto-item">[Foto: Processo de Polimento]</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}