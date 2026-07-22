import React from 'react';
import { Link } from 'react-router-dom';
import './Servicos.css';

const servicosData = [
  {
    titulo: "Funilaria",
    desc: "Alinhamento de monobloco por ciborgue hidráulico e reparação estrutural mantendo as especificações originais.",
    beneficios: ["Preservação da segurança estrutural", "Recuperação exata do vinco do veículo", "Solda Ponto com padrão de fábrica"]
  },
  {
    titulo: "Pintura Automotiva",
    desc: "Aplicação em cabine de pintura italiana com filtragem de ar e secagem por infravermelho.",
    beneficios: ["Tinta à base de água ecologicamente correta", "Ajuste de cor via computadorizado", "Lacre de proteção e brilho intenso"]
  },
  {
    titulo: "Polimento Técnico",
    desc: "Processo em múltiplas etapas para correção de verniz, remoção de riscos superficiais e espelhamento.",
    beneficios: ["Proteção da pintura por até 12 meses", "Remoção de holofotes e marcas de boina", "Proteção contra raios UV e névoa ácida"]
  },
  {
    titulo: "Recuperação de Colisões",
    desc: "Atendimento especializado para veículos com danos de grande porte estrutural e mecânico.",
    beneficios: ["Alinhamento a laser de chassi", "Substituição com peças originais", "Inspeção completa de sistemas de segurança"]
  },
  {
    titulo: "Recuperação de Para-choques",
    desc: "Solda plástica especializada para para-choques trincados ou quebrados com restauração total.",
    beneficios: ["Custo reduzido em relação à troca da peça", "Acabamento sem emendas perceptíveis", "Resistência mecânica igual à peça nova"]
  },
  {
    titulo: "Martelinho de Ouro",
    desc: "Técnica artesanal de desamassamento sem necessidade de pintura, mantendo a originalidade de fábrica.",
    beneficios: ["Preserva a pintura original do veículo", "Execução rápida e limpa", "Sem perda de valor de revenda do automóvel"]
  }
];

export default function Servicos() {
  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Nossos Serviços Especializados</h1>
        <p>Soluções completas para todos os níveis de reparação e estética automotiva.</p>
      </div>

      <div className="servicos-lista">
        {servicosData.map((item, index) => (
          <div key={index} className="servico-item-card">
            <div className="servico-img">[Foto Representativa: {item.titulo}]</div>
            <div className="servico-detalhes">
              <h2>{item.titulo}</h2>
              <p className="servico-desc">{item.desc}</p>
              <h4>Principais Benefícios:</h4>
              <ul>
                {item.beneficios.map((b, idx) => (
                  <li key={idx}>✓ {b}</li>
                ))}
              </ul>
              <Link to="/solicitar-orcamento" className="btn-primary" style={{marginTop: '20px'}}>
                Solicitar Orçamento
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}