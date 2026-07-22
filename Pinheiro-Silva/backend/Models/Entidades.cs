using System;
using System.Collections.Generic;

namespace PinheiroSilva.API.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string UsuarioLogin { get; set; } = string.Empty;
        public string SenhaHash { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = "Admin";
    }

    public class Cliente
    {
        public int Id { get; set; }
        public string Nome { get; set; } = string.Empty;
        public string CPF { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string WhatsApp { get; set; } = string.Empty;
        public DateTime DataCadastro { get; set; } = DateTime.Now;
        public List<Veiculo> Veiculos { get; set; } = new();
    }

    public class Veiculo
    {
        public int Id { get; set; }
        public int ClienteId { get; set; }
        public string Placa { get; set; } = string.Empty;
        public string Marca { get; set; } = string.Empty;
        public string Modelo { get; set; } = string.Empty;
        public int Ano { get; set; }
        public string Cor { get; set; } = string.Empty;
        public Cliente? Cliente { get; set; }
    }

    public class Solicitacao
    {
        public int Id { get; set; }
        public string Protocolo { get; set; } = string.Empty;
        public int ClienteId { get; set; }
        public int VeiculoId { get; set; }
        public string ServicoDesejado { get; set; } = string.Empty;
        public string Status { get; set; } = "Em Análise";
        public DateTime DataSolicitacao { get; set; } = DateTime.Now;
        public Cliente? Cliente { get; set; }
        public Veiculo? Veiculo { get; set; }
    }
}