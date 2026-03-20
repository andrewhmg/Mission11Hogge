using Microsoft.AspNetCore.Mvc;
using Mission11Hogge.Data;
using Mission11Hogge.Models;

namespace Mission11Hogge.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookController : ControllerBase
    {
        private readonly BookstoreContext _context;

        public BookController(BookstoreContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetBooks(
            [FromQuery] int pageNum = 1,
            [FromQuery] int pageSize = 5,
            [FromQuery] string? sortByTitle = null)
        {
            var query = _context.Books.AsQueryable();

            // Apply sorting by title if requested
            if (!string.IsNullOrEmpty(sortByTitle))
            {
                query = sortByTitle.ToLower() == "desc"
                    ? query.OrderByDescending(b => b.Title)
                    : query.OrderBy(b => b.Title);
            }

            var totalCount = _context.Books.Count();

            var books = query
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new
            {
                books,
                totalCount
            });
        }
    }
}
