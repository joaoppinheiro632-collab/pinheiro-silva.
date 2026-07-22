using Microsoft.AspNetCore.Mvc;
using PinheiroSilva.API.DTOs;
using PinheiroSilva.API.Services;
using System.Threading.Tasks;

namespace PinheiroSilva.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SolicitacoesController : ControllerBase
    {
        private readonly ISolicitacaoService _solicitacaoService;

        public SolicitacoesController(ISolicitacaoService solicitacaoService)
        {
            _solicitacaoService = solicitacaoService;
        }

        [HttpPost]
        public async Task<IActionResult> Criar([FromForm] CriarSolicitacaoDTO dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            var resultado = await _solicitacaoService.ProcessarSolicitacaoAsync(dto);
            return Ok(resultado);
        }
    }
}