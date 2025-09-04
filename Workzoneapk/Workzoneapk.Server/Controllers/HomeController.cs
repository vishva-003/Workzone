using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.SqlServer.Server;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Threading.Tasks;
using Workzoneapk.Server;
using Workzoneapk.Server.Data;
using Workzoneapk.Server.Modul;
using static System.Runtime.InteropServices.JavaScript.JSType;




namespace Workzoneapk.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WorkzoneController : Controller
    {
        private readonly WorkzoneapkServerContext _context;

        public WorkzoneController(WorkzoneapkServerContext context)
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
            var data = await _context.Workzone.ToListAsync();
            return Ok(data);
        }


        [HttpPost("Register")]
        public async Task<IActionResult> Register([FromBody] Workzone model)
        {
            _context.Workzone.Add(model);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Registration successful",
                redirectUrl = "/Signin"
            });

        }
        //[HttpPost("Register")]
        //public async Task<IActionResult> Register([FromForm] WorkzoneDto model)
        //{
        //    byte[] imageBytes = null;

        //    if (model.Profile != null && model.Profile.Length > 0)
        //    {
        //        using (var ms = new MemoryStream())
        //        {
        //            await model.Profile.CopyToAsync(ms);
        //            imageBytes = ms.ToArray();
        //        }
        //    }

        //    var workzone = new Workzone
        //    {
        //        Name = model.Name,
        //        Email = model.Email,
        //        Password = model.Password,
        //        Username=model.Username,
        //        MobileNo = model.MobileNo,
        //        Address = model.Address,
        //        Birth=model.Birth,
        //        Role=model.Role,
        //        professional=model.professional,
        //        Experience=model.Experience,
        //        Profile = imageBytes
        //    };

        //    _context.Workzone.Add(workzone);
        //    await _context.SaveChangesAsync();

        //    return Ok(new
        //    {
        //        message = "Registration successful",
        //        redirectUrl = "/Signin"
        //    });
        //}


        [HttpPost("Login")]

        public async Task<IActionResult> login([FromBody] LoginModel check)
        {
            
            var test = _context.Workzone.FirstOrDefault(t => t.Username == check.Username && t.Password == check.Password);
           
            if (test != null)
            {
                

                if (test.Role=="User" || test.Role == "Admin" ||test.Role== "professional")
                {

                    return Ok(new
                    {
                        message = "Login Successful Welcome ",
                        name = test.Name,
                        username = test.Username,
                        role = test.Role,
                        id=test.Id,
                        redirectUrl = $"https://localhost:50037/Home",
                    });
                }
                return Ok(new
                {
                    message = "User not define ",

                });
            }
            else
            {
                return Ok(new
                {
                    message = "User not define ",
                   
                });

            }

        }


    }

}
