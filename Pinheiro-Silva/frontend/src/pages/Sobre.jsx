import React from 'react';
import './Sobre.css';

export default function Sobre() {
  return (
    <div className="container page-padding">
      <div className="sobre-header">
        <h1>Sobre a Pinheiro & Silva</h1>
        <p>Mais de duas décadas de liderança e excelência técnica na reparação automotiva.</p>
      </div>

      <div className="sobre-content">
        <section className="sobre-block">
          <h2>Nossa História</h2>
          <p>A Pinheiro & Silva nasceu da união da paixão por automóveis e a busca incessante pelo acabamento perfeito. Fundada com o propósito de redefinir o mercado de funilaria e pintura, a empresa evoluiu de uma oficina artesanal para um centro de reparação automotiva referência no segmento premium, investindo constantemente em equipamentos de última geração e capacitação técnica.</p>
        </section>

        <div className="grid-3">
          <div className="info-card">
            <h3>Missão</h3>
            <p>Proporcionar serviços de funilaria, pintura e restauração automotiva de altíssima qualidade, garantindo a segurança estrutural, perfeição estética e a total satisfação de nossos clientes com absoluta transparência.</p>
          </div>
          <div className="info-card">
            <h3>Visão</h3>
            <p>Ser reconhecida como a melhor e mais moderna empresa de reparação automotiva do país, sendo referência em inovação tecnológica, processos sustentáveis e padrões de atendimento ao cliente.</p>
          </div>
          <div className="info-card">
            <h3>Valores</h3>
            <p>Integridade intransigente, precisão técnica, respeito ao cliente, pontualidade nas entregas, segurança operacional e compromisso com o meio ambiente através do descarte responsável de insumos.</p>
          </div>
        </div>

        <section className="garantia-block">
          <h2>Compromisso com a Qualidade & Garantia</h2>
          <p>Todos os serviços executados na Pinheiro & Silva contam com garantia formal de qualidade. Nossas pinturas possuem garantia contra descascamento e alteração de tonalidade, pois utilizamos tintas de padrão original e estufas de secagem pressurizadas. Nossos reparos estruturais passam por rígida inspeção de segurança antes da entrega.</p>
        </section>
      </div>
    </div>
  );
}