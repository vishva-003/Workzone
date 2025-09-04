using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Drawing;

namespace Workzoneapk.Server.Modul
{
    public class Workzone
    {
        [Required]
        public int Id { get; set; }

        [Required]
        public string? Name { get; set; }

        [Required]
        public string? Username { get; set; }

        [Required]
        public string? MobileNo { get; set; }

        [Required]
        public string? Email { get; set; }

        [Required]
        public string? Password { get; set; }

        [Required]
        public string? Address { get; set; }
        [Required]
        public DateTime Birth { get; set; }

        public string? Role { get; set; }

        public string? professional {get;set;}

        public string? Experience { get; set; }

       
        public byte[] Profile { get; set; }

    }

    public class WorkzoneDto
    {
        [Required]
        public int Id { get; set; }

        [Required]
        public string? Name { get; set; }

        [Required]
        public string? Username { get; set; }

        [Required]
        public string? MobileNo { get; set; }

        [Required]
        public string? Email { get; set; }

        [Required]
        public string? Password { get; set; }

        [Required]
        public string? Address { get; set; }
        [Required]
        public DateTime Birth { get; set; }

        public string? Role { get; set; }

        public string? professional { get; set; }

        public string? Experience { get; set; }

        public IFormFile Profile { get; set; } // <-- for upload
    }
    public class LoginModel
    {
        [Required]
        public string? Username { get; set; }
        [Required]
        public string? Password { get; set; }
    }

    public class Chats
    {
        [Key]
        public int chatId { get; set; }
        public int Id { get; set; }

        public string? Fromuser { get; set; }

        public string? Touser { get; set; }


        public string? Message { get; set; }
    }

}
