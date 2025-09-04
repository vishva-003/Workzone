using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Workzoneapk.Server.Data;
using Workzoneapk.Server.Modul;

namespace Workzoneapk.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChatsController : Controller
    {
        private readonly WorkzoneapkServerContext _context;

        public ChatsController(WorkzoneapkServerContext context)
        {
            _context = context;
        }
        [HttpOptions]
        public IActionResult Preflight()
        {
            return Ok();
        }


        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data = await _context.Chats.ToListAsync();
            return Ok(data);
        }

        [HttpPost("Message")]
        public async Task<IActionResult> Message([FromBody] Chats Msg)
        {
         
            if (Msg != null)
            {
                _context.Chats.Add(Msg);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Message send  successful",
                    redirectUrl = $"/Viewmsg"

                });
            }

            else
            {
                return Ok(new
                {
                    message = "failld",
                    
                });
            }
            

        }

    }
}

