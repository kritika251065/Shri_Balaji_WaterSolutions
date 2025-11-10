using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using water_solution_test.Data;
using water_solution_test.Models;

namespace water_solution_test.Controllers
{
    //localjost/xxxx/api/Login
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly ApplicationDbContext dbcontext;

        public LoginController(ApplicationDbContext dbcontext)
        {
            this.dbcontext = dbcontext;
        }

        [HttpPost("signup")]
        public async Task<IActionResult> Register(User_data user)
        {
            if(dbcontext.User_datas.Any(u => u.Mail == user.Mail))
            {
                return BadRequest("Email already exists");
            }
            dbcontext.User_datas.Add(user);
            await dbcontext.SaveChangesAsync();
            return Ok();
        }

        [HttpPost("login")]
        public IActionResult Login(User_data user)
        {
            //var allUsers =  dbcontext.User_datas.ToList();
            var checkUsers = dbcontext.User_datas.Where(t => t.Mail == user.Mail && t.Password == user.Password).FirstOrDefault();
            if (checkUsers == null)
            {
                return Unauthorized("User not Found");
            }

            return Ok(new
            {
                message = "Login Successful",
                user = new { user.Id, user.Mail, user.Name }
            });
        }

        [HttpGet]
        public IActionResult CreateUsers()
        {
            var allUsers =  dbcontext.User_datas.ToList();
            return Ok(allUsers);
            
        }
    }
}
