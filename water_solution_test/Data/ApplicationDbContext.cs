using Microsoft.EntityFrameworkCore;
using water_solution_test.Models;

namespace water_solution_test.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {

        }
        public DbSet<User_data> User_datas { get; set; }
    }
}
