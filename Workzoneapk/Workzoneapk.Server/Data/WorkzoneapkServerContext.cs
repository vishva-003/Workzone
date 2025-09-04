using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Workzoneapk.Server.Modul;

namespace Workzoneapk.Server.Data
{
    public class WorkzoneapkServerContext : DbContext
    {
        public WorkzoneapkServerContext (DbContextOptions<WorkzoneapkServerContext> options)
            : base(options)
        {
        }

        public DbSet<Workzoneapk.Server.Modul.Workzone> Workzone { get; set; } = default!;
     
        public DbSet<Workzoneapk.Server.Modul.Workzone> LoginModel { get; set; } = default!;
        public DbSet<Workzoneapk.Server.Modul.Chats> Chats { get; set; } = default!;


    }
}
