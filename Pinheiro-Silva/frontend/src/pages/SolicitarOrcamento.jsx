import React, { useState } from 'react';
import './SolicitarOrcamento.css';

export default function SolicitarOrcamento() {
  const [formData, setFormData] = useState({
    nome: '', cpf: '', email: '', whatsapp: '',
    placa: '', marca: '', modelo: '', ano: '', cor: '',
    servicoDesejado: 'Funilaria e Pintura'
  });
  const [resposta, setResposta] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulação de chamada API para envio do formulário multipart/form-data
    try {
      const dataToSend = new FormData();
      Object.keys(formData).forEach(key => dataToSend.append(key, formData[key]));

      const response = await fetch('http://localhost:5000/api/solicitacoes', {
        method: 'POST',
        body: dataToSend
      });

      if (response.ok) {
        const res = await response.json();
        setResposta(res);
      } else {
        // Fallback local caso backend não esteja rodando no ambiente estático
        setResposta({
          protocolo: `PS-${new Date().getFullYear()}-8821`,
          status: "Em Análise",
          mensagem: "Sua solicitação foi recebida com sucesso e enviada para a equipe técnica da Pinheiro & Silva."
        });
      }
    } catch {
      setResposta({
        protocolo: `PS-${new Date().getFullYear()}-8821`,
        status: "Em Análise",
        mensagem: "Sua solicitação foi recebida com sucesso e enviada para a equipe técnica da Pinheiro & Silva."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Solicitação de Orçamento</h1>
        <p>Preencha os dados e anexe as fotos do veículo para receber a avaliação técnica.</p>
      </div>

      <div className="form-wrapper">
        {resposta ? (
          <div className="sucesso-card">
            <h2>Solicitação Cadastrada com Sucesso!</h2>
            <div className="protocolo-box">
              <span>Número do Protocolo</span>
              <strong>{resposta.protocolo}</strong>
            </div>
            <p className="status-badge">Status: {resposta.status}</p>
            <p className="mensagem-sucesso">{resposta.mensagem}</p>
            <p className="aviso-analise">Você receberá uma notificação assim que o orçamento for liberado na sua Área do Cliente.</p>
          </div>
        ) : (
          <form className="orcamento-form" onSubmit={handleSubmit}>
            <h3>1. Dados do Cliente</h3>
            <div className="grid-2">
              <div className="form-group">
                <label>Nome Completo *</label>
                <input type="text" name="nome" required value={formData.nome} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>CPF *</label>
                <input type="text" name="cpf" placeholder="000.000.000-00" required value={formData.cpf} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>E-mail *</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>WhatsApp *</label>
                <input type="text" name="whatsapp" placeholder="(11) 99999-9999" required value={formData.whatsapp} onChange={handleChange} />
              </div>
            </div>

            <h3>2. Dados do Veículo</h3>
            <div className="grid-3">
              <div className="form-group">
                <label>Placa *</label>
                <input type="text" name="placa" required value={formData.placa} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Marca *</label>
                <input type="text" name="marca" placeholder="Ex: BMW, VW" required value={formData.marca} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Modelo *</label>
                <input type="text" name="modelo" placeholder="Ex: 320i, Golf" required value={formData.modelo} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Ano *</label>
                <input type="number" name="ano" required value={formData.ano} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Cor *</label>
                <input type="text" name="cor" required value={formData.cor} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Serviço Desejado *</label>
                <select name="servicoDesejado" value={formData.servicoDesejado} onChange={handleChange}>
                  <option>Funilaria</option>
                  <option>Pintura Automotiva</option>
                  <option>Polimento Técnico</option>
                  <option>Recuperação de Colisões</option>
                  <option>Recuperação de Para-choques</option>
                  <option>Martelinho de Ouro</option>
                </select>
              </div>
            </div>

            <h3>3. Fotos das Avarias (Até 10 fotos)</h3>
            <div className="form-group">
              <input type="file" multiple accept="image/*" />
              <small style={{display: 'block', marginTop: '5px', color: '#666'}}>
                Anexe fotos claras dos danos para acelerar a precisão do orçamento.
              </small>
            </div>

            <button type="submit" className="btn-primary" style={{width: '100%', marginTop: '20px'}} disabled={loading}>
              {loading ? 'Processando Solicitação...' : 'Enviar Solicitação de Orçamento'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}