using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace PinheiroSilva.API.DTOs
{
    public class CriarSolicitacaoDTO
    {
        [Required] public string Nome { get; set; } = string.Empty;
        [Required] public string CPF { get; set; } = string.Empty;
        [Required] public string Email { get; set; } = string.Empty;
        [Required] public string WhatsApp { get; set; } = string.Empty;
        [Required] public string Placa { get; set; } = string.Empty;
        [Required] public string Marca { get; set; } = string.Empty;
        [Required] public string Modelo { get; set; } = string.Empty;
        [Required] public int Ano { get; set; }
        [Required] public string Cor { get; set; } = string.Empty;
        [Required] public string ServicoDesejado { get; set; } = string.Empty;
        public List<IFormFile>? Fotos { get; set; }
    }

    public class ResponseSolicitacaoDTO
    {
        public string Protocolo { get; set; } = string.Empty;
        public string Mensagem { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
    }
}