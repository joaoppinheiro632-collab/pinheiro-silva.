import React from 'react';
import './FAQ.css';

const faqs = [
  {
    q: "Como funciona o processo de orçamento?",
    a: "Você preenche o formulário em nosso site com as informações do veículo e envia até 10 fotos dos danos. Nossa equipe técnica analisa detalhadamente o caso e disponibiliza um orçamento formal em sua Área do Cliente em até 24 horas úteis."
  },
  {
    q: "A Pinheiro & Silva oferece garantia dos serviços?",
    a: "Sim. Todos os serviços de funilaria e pintura contam com garantia formal por escrito de 1 ano contra defeitos de aplicação, amarelamento ou descascamento."
  },
  {
    q: "A oficina atende seguradoras?",
    a: "Sim. Trabalhamos no modelo de livre escolha do segurado com as principais companhias de seguros do país, auxiliando você em todo o trâmite de vistoria e aprovação."
  },
  {
    q: "Quanto tempo leva para análise do meu orçamento?",
    a: "A análise e emissão do orçamento são concluídas no prazo médio de 2 a 24 horas úteis após a recepção do formulário com fotos."
  },
  {
    q: "Como posso acompanhar o andamento do meu veículo?",
    a: "Através da nossa Área do Cliente. Basta informar o seu CPF para visualizar o status em tempo real no quadro Kanban, ver fotos atualizadas das etapas e aprovar orçamentos."
  }
];

export default function FAQ() {
  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Perguntas Frequentes (FAQ)</h1>
        <p>Tire suas dúvidas de forma rápida sobre nossos procedimentos e prazos.</p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, idx) => (
          <div key={idx} className="faq-card">
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}