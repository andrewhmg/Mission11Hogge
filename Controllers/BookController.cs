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
            [FromQuery] string? sortByTitle = null,
            [FromQuery] string? category = null)
        {
            var query = _context.Books.AsQueryable();

            // Apply category filter before sorting and counting
            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(b => b.Category == category);
            }

            // Apply sorting by title if requested
            if (!string.IsNullOrEmpty(sortByTitle))
            {
                query = sortByTitle.ToLower() == "desc"
                    ? query.OrderByDescending(b => b.Title)
                    : query.OrderBy(b => b.Title);
            }

            var totalCount = query.Count();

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

        [HttpGet("categories")]
        public IActionResult GetCategories()
        {
            var categories = _context.Books
                .Select(b => b.Category)
                .Distinct()
                .OrderBy(c => c)
                .ToList();

            return Ok(categories);
        }

        [HttpPost]
        public IActionResult AddBook([FromBody] Book book)
        {
            if (book == null)
                return BadRequest("Book cannot be null");

            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.Books.Add(book);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetBooks), new { bookID = book.BookID }, book);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateBook(int id, [FromBody] Book book)
        {
            if (book == null)
                return BadRequest("Book cannot be null");

            var existingBook = _context.Books.Find(id);
            if (existingBook == null)
                return NotFound($"Book with ID {id} not found");

            existingBook.Title = book.Title;
            existingBook.Author = book.Author;
            existingBook.Publisher = book.Publisher;
            existingBook.ISBN = book.ISBN;
            existingBook.Classification = book.Classification;
            existingBook.Category = book.Category;
            existingBook.PageCount = book.PageCount;
            existingBook.Price = book.Price;

            _context.SaveChanges();

            return Ok(existingBook);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteBook(int id)
        {
            var book = _context.Books.Find(id);
            if (book == null)
                return NotFound($"Book with ID {id} not found");

            _context.Books.Remove(book);
            _context.SaveChanges();

            return NoContent();
        }
    }
}
