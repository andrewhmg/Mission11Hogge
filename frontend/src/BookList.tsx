import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

interface Book {
  bookID: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortByTitle, setSortByTitle] = useState<'asc' | 'desc' | null>(null);

  useEffect(() => {
    fetchBooks();
  }, [pageNum, pageSize, sortByTitle]);

  const fetchBooks = async () => {
    let url = `http://localhost:5164/api/book?pageNum=${pageNum}&pageSize=${pageSize}`;
    if (sortByTitle) {
      url += `&sortByTitle=${sortByTitle}`;
    }

    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setBooks(data.books);
        setTotalCount(data.totalCount);
      }
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  const handleSortClick = () => {
    if (sortByTitle === null) setSortByTitle('asc');
    else if (sortByTitle === 'asc') setSortByTitle('desc');
    else setSortByTitle(null);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Book Inventory</h2>
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <label htmlFor="pageSize" className="me-2 fw-semibold">Results per page:</label>
          <select 
            id="pageSize" 
            className="form-select form-select-sm d-inline-block w-auto" 
            value={pageSize} 
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPageNum(1); // Reset to first page
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
        <div className="text-muted">
          Showing {books.length > 0 ? (pageNum - 1) * pageSize + 1 : 0} to {Math.min(pageNum * pageSize, totalCount)} of {totalCount} books
        </div>
      </div>

      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover table-striped mb-0 text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th 
                style={{ cursor: 'pointer' }} 
                onClick={handleSortClick}
                className="user-select-none text-start"
              >
                Title {sortByTitle === 'asc' ? '▲' : sortByTitle === 'desc' ? '▼' : '↕'}
              </th>
              <th>Author</th>
              <th>Publisher</th>
              <th>ISBN</th>
              <th>Classification</th>
              <th>Category</th>
              <th>Pages</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.length > 0 ? (
              books.map(book => (
                <tr key={book.bookID}>
                  <td className="text-start fw-semibold">{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.publisher}</td>
                  <td>{book.isbn}</td>
                  <td>{book.classification}</td>
                  <td>{book.category}</td>
                  <td>{book.pageCount}</td>
                  <td>${book.price.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>Loading inventory...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <nav className="mt-4" aria-label="Book pagination">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${pageNum === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum(pageNum - 1)}>Previous</button>
          </li>
          
          {[...Array(totalPages)].map((_, i) => (
            <li key={i + 1} className={`page-item ${pageNum === i + 1 ? 'active' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => setPageNum(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
          
          <li className={`page-item ${pageNum === totalPages || totalPages === 0 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPageNum(pageNum + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default BookList;
