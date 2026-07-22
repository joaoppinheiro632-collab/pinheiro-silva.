using Microsoft.EntityFrameworkCore;
using PinheiroSilva.API.Data;
using PinheiroSilva.API.DTOs;
using PinheiroSilva.API.Models;
using System;
using System.Threading.Tasks;

namespace PinheiroSilva.API.Services
{
    public interface ISolicitacaoService
    {
        Task<ResponseSolicitacaoDTO> ProcessarSolicitacaoAsync(CriarSolicitacaoDTO dto);
    }

    public class SolicitacaoService : ISolicitacaoService
    {
        private readonly AppDbContext _context;

        public SolicitacaoService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ResponseSolicitacaoDTO> ProcessarSolicitacaoAsync(CriarSolicitacaoDTO dto)
        {
            // 1. Verificar ou Criar Cliente
            var cliente = await _context.Clientes.FirstOrDefaultAsync(c => c.CPF == dto.CPF);
            if (cliente == null)
            {
                cliente = new Cliente
                {
                    Nome = dto.Nome,
                    CPF = dto.CPF,
                    Email = dto.Email,
                    WhatsApp = dto.WhatsApp
                };
                _context.Clientes.Add(cliente);
                await _context.SaveChangesAsync();
            }

            // 2. Verificar ou Criar Veículo
            var veiculo = await _context.Veiculos.FirstOrDefaultAsync(v => v.Placa == dto.Placa);
            if (veiculo == null)
            {
                veiculo = new Veiculo
                {
                    ClienteId = cliente.Id,
                    Placa = dto.Placa.ToUpper(),
                    Marca = dto.Marca,
                    Modelo = dto.Modelo,
                    Ano = dto.Ano,
                    Cor = dto.Cor
                };
                _context.Veiculos.Add(veiculo);
                await _context.SaveChangesAsync();
            }

            // 3. Criar Solicitação
            string protocolo = $"PS-{DateTime.Now:yyyyMMdd}-{new Random().Next(1000, 9999)}";
            var solicitacao = new Solicitacao
            {
                Protocolo = protocolo,
                ClienteId = cliente.Id,
                VeiculoId = veiculo.Id,
                ServicoDesejado = dto.ServicoDesejado,
                Status = "Em Análise"
            };

            _context.Solicitacoes.Add(solicitacao);
            await _context.SaveChangesAsync();

            return new ResponseSolicitacaoDTO
            {
                Protocolo = protocolo,
                Status = "Em Análise",
                Mensagem = "Sua solicitação foi recebida com sucesso e está aguardando análise técnica da equipe Pinheiro & Silva."
            };
        }
    }
}