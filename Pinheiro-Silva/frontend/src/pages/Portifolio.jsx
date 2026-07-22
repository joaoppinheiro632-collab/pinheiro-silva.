import React, { useState } from 'react';
import './Portfolio.css';

const portfolioVeiculos = [
  { id: 1, categoria: "Pintura", modelo: "BMW 320i M Sport", servico: "Pintura completa de para-choque e capô", resultado: "Igualamento perfeito de cor e acabamento de fábrica sem diferença de tonalidade." },
  { id: 2, categoria: "Funilaria", modelo: "Mercedes-Benz C180", servico: "Funilaria de lateral traseira e alinhamento", resultado: "Restauração estrutural e alinhamento exato das frestas das portas." },
  { id: 3, categoria: "Martelinho", modelo: "Audi A4", servico: "Martelinho de ouro na tampa do porta-malas", resultado: "Remoção total do amassado mantendo 100% da pintura original." },
  { id: 4, categoria: "Polimento", modelo: "Porsche Macan", servico: "Polimento técnico e espelhamento de pintura", resultado: "Eliminação de riscos e renovação profunda do brilho do verniz." },
  { id: 5, categoria: "Colisão", modelo: "Volvo XC60", servico: "Recuperação de grande colisão dianteira", resultado: "Alinhamento de monobloco via ciborgue e troca de componentes com perfeição." },
  { id: 6, categoria: "Para-choque", modelo: "Volkswagen Golf GTI", servico: "Solda plástica e pintura do para-choque", resultado: "Restauração de fenda de 15cm sem marcas aparentes." },
  { id: 7, categoria: "Pintura", modelo: "Audi Q5", servico: "Pintura das duas portas do lado direito", resultado: "Tonalidade uniforme sem névoa ou casca de laranja." },
  { id: 8, categoria: "Martelinho", modelo: "Toyota Corolla Hybrid", servico: "Remoção de danos por chuva de granizo", resultado: "Mais de 30 pequenos amassados corrigidos na teto e capô." },
  { id: 9, categoria: "Polimento", modelo: "Chevrolet Camaro", servico: "Polimento comercial e cristalização", resultado: "Restauração do brilho espelhado da pintura preta." },
  { id: 10, categoria: "Funilaria", modelo: "Honda Civic Touring", servico: "Recuperação do paralamas dianteiro", resultado: "Vincos originais reconstruídos exatamente conforme especificações." },
  { id: 11, categoria: "Para-choque", modelo: "Jeep Compass", servico: "Recuperação e restauração de texturizado", resultado: "Para-choque renovado e fixações reforçadas." },
  { id: 12, categoria: "Pintura", modelo: "Ford Mustang GT", servico: "Pintura customizada de faixas esportivas", resultado: "Linhas simétricas perfeitas com aplicação de verniz alto sólido." },
  { id: 13, categoria: "Colisão", modelo: "Hyundai Tucson", servico: "Recuperação lateral pós-colisão", resultado: "Estrutura do veículo alinhada com padrão e teste de vedação aprovado." },
  { id: 14, categoria: "Polimento", modelo: "Land Rover Discovery", servico: "Polimento técnico corretivo", resultado: "Remoção de marcas de lavagem incorreta e micro-riscos." },
  { id: 15, categoria: "Martelinho", modelo: "BMW X5", servico: "Desamassamento em porta sem pintura", resultado: "Remoção completa da vinco sem marcar a camada de verniz." }
];

export default function Portfolio() {
  const [filtro, setFiltro] = useState("Todos");

  const filtrados = filtro === "Todos" 
    ? portfolioVeiculos 
    : portfolioVeiculos.filter(item => item.categoria === filtro);

  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Portfólio de Projetos Concluídos</h1>
        <p>Confira a qualidade dos nossos trabalhos através de casos reais de reparação.</p>
      </div>

      <div className="filtros-container">
        {["Todos", "Funilaria", "Pintura", "Martelinho", "Polimento", "Colisão", "Para-choque"].map(cat => (
          <button 
            key={cat} 
            className={`btn-filtro ${filtro === cat ? 'ativo' : ''}`}
            onClick={() => setFiltro(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {filtrados.map(v => (
          <div key={v.id} className="portfolio-card">
            <div className="portfolio-img-box">
              <div className="box-antes">[Antes]</div>
              <div className="box-depois">[Depois]</div>
            </div>
            <div className="portfolio-info">
              <span className="badge">{v.categoria}</span>
              <h3>{v.modelo}</h3>
              <p><strong>Serviço:</strong> {v.servico}</p>
              <p><strong>Resultado:</strong> {v.resultado}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}