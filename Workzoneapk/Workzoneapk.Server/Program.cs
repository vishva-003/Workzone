using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Workzoneapk.Server.Data;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<WorkzoneapkServerContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("WorkzoneapkServerContext") ?? throw new InvalidOperationException("Connection string 'WorkzoneapkServerContext' not found.")));



builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        builder => builder.WithOrigins("https://localhost:50037") // Replace with your actual frontend URL
                          .AllowAnyHeader()
                          .AllowAnyMethod());
});

builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    options.SuppressModelStateInvalidFilter = false;
});


// Add services to the container.
builder.Services.AddSession(); // Enables Session
builder.Services.AddSingleton<ITempDataProvider, CookieTempDataProvider>(); // TempData via Cookies
builder.Services.AddControllersWithViews();
builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
app.UseRouting();            // Required before session
app.UseSession();            // Must be before MVC middleware
app.UseAuthorization();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapControllers();


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");

app.UseRouting();
app.UseSession();          // ? Add this here
app.UseAuthorization();


app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();



