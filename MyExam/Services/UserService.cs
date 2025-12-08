using Microsoft.EntityFrameworkCore;
using MyExam.Data;
using MyExam.DTOs;
using MyExam.Models;
using System.Security.Cryptography;
using System.Text;

namespace MyExam.Services
{
    public interface IUserService
    {
        Task<User> Register(UserRegisterDto dto);
        Task<string?> Login(UserLoginDto dto);
        Task<User?> Update(int userId, UserUpdateDto dto);
        Task<bool> Delete(int userId);
    }

    public class UserService : IUserService
    {
        private readonly AppDbContext _context;
        private readonly Helpers.JwtHelper _jwtHelper;

        public UserService(AppDbContext context, Helpers.JwtHelper jwtHelper)
        {
            _context = context;
            _jwtHelper = jwtHelper;
        }

        public async Task<User> Register(UserRegisterDto dto)
        {
            var user = new User
            {
                Username = dto.Username,
                PasswordHash = HashPassword(dto.Password),
                Email = dto.Email
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return user;
        }

        public async Task<string?> Login(UserLoginDto dto)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Username == dto.Username && !u.IsDeleted);

            if (user == null || user.PasswordHash != HashPassword(dto.Password))
                return null;

            return _jwtHelper.GenerateToken(user);
        }

        public async Task<User?> Update(int userId, UserUpdateDto dto)
        {
            var user = await _context.Users.FindAsync(userId);
            if (user == null || user.IsDeleted) return null;

            if (!string.IsNullOrEmpty(dto.Password))
                user.PasswordHash = HashPassword(dto.Password);

            if (!string.IsNullOrEmpty(dto.Email))
                user.Email = dto.Email;

            await _context.SaveChangesAsync();
            return user;
        }

        public async Task<bool> Delete(int userId)
        {
            var user = await _context.Users.FindAsync(userId);
            if (user == null) return false;

            user.IsDeleted = true;
            await _context.SaveChangesAsync();
            return true;
        }

        private string HashPassword(string password)
        {
            using var sha256 = SHA256.Create();
            var bytes = Encoding.UTF8.GetBytes(password);
            var hash = sha256.ComputeHash(bytes);
            return Convert.ToBase64String(hash);
        }
    }
}
