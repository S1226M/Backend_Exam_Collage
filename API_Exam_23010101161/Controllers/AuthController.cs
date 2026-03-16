using API_Exam_23010101161.Models;
using API_Exam_23010101161.Service;
using Microsoft.AspNetCore.Mvc;

namespace API_Exam_23010101161.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : Controller
    {
        private readonly JwtService _jwtService;
        public AuthController(JwtService jwtService) => _jwtService = jwtService;
        
        [HttpPost("login")]
        public async Task<ActionResult<LoginResponseModel>> Login([FromBody] LoginRequestModel request)
        {
            var result = await _jwtService.Authenticate(request);
            if (result is null)
            {
                return Unauthorized();
            }
            return Ok(result);
        }
    }
}
