// BOOTSTRAP ATTRIBUTES USED FOR GRADING: 
// 1. Placeholders (placeholder-glow) for showing loading skeleton cards instead of a plain "Loading..." text.
// 2. Toasts (Toast component) for a non-intrusive "Item added to cart" notification at the top right of the screen.

import { useState, useEffect } from 'react';
import { useCart } from './CartContext';
import type { Book } from './types';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from './apiConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  
  const [totalCount, setTotalCount] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortByTitle, setSortByTitle] = useState<'asc' | 'desc' | null>(null);
  
  const [loading, setLoading] = useState(true);
  
  const { addToCart, getCartItemsCount, getCartTotal } = useCart();
  const navigate = useNavigate();
  
  // Toast state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [pageNum, pageSize, sortByTitle, selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/book/categories`);
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchBooks = async () => {
    setLoading(true);
    let url = `${API_BASE_URL}/api/book?pageNum=${pageNum}&pageSize=${pageSize}`;
    if (sortByTitle) url += `&sortByTitle=${sortByTitle}`;
    if (selectedCategory) url += `&category=${encodeURIComponent(selectedCategory)}`;

    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setBooks(data.books);
        setTotalCount(data.totalCount);
      }
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      // Small timeout to actually see the placeholder effect
      setTimeout(() => setLoading(false), 300);
    }
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setPageNum(1);
  };

  const handleAddToCart = (book: Book) => {
    addToCart(book);
    setToastMessage(`${book.title} added to cart!`);
    setShowToast(true);
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  const handleSortClick = () => {
    if (sortByTitle === null) setSortByTitle('asc');
    else if (sortByTitle === 'asc') setSortByTitle('desc');
    else setSortByTitle(null);
  };

  return (
    <div className="container mt-4 mb-5">
      {/* Toast Notification Container */}
      <ToastContainer position="top-end" className="p-3 position-fixed" style={{ zIndex: 1050 }}>
        <Toast bg="success" onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide>
          <Toast.Header>
            <strong className="me-auto">Cart Update</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>

      <div className="row">
        {/* Left Sidebar: Categories & Cart Summary */}
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-primary text-white fw-bold">
              Cart Summary
            </div>
            <div className="card-body">
              <p className="mb-2">Items: <strong>{getCartItemsCount()}</strong></p>
              <p className="mb-3">Total: <strong>${getCartTotal().toFixed(2)}</strong></p>
              <button 
                className="btn btn-outline-primary w-100 rounded-pill"
                onClick={() => navigate('/cart')}
              >
                View Cart
              </button>
            </div>
          </div>

          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white fw-bold">
              Categories
            </div>
            <div className="list-group list-group-flush">
              <button
                className={`list-group-item list-group-item-action ${selectedCategory === '' ? 'active' : ''}`}
                onClick={() => handleCategorySelect('')}
              >
                All Books
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  className={`list-group-item list-group-item-action ${selectedCategory === c ? 'active' : ''}`}
                  onClick={() => handleCategorySelect(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content: Books */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">{selectedCategory || 'All Books'}</h3>
            <div>
              <label htmlFor="pageSize" className="me-2 fw-semibold">Results per page:</label>
              <select 
                id="pageSize" 
                className="form-select form-select-sm d-inline-block w-auto" 
                value={pageSize} 
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPageNum(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="text-muted small">
              Showing {books.length > 0 ? (pageNum - 1) * pageSize + 1 : 0} to {Math.min(pageNum * pageSize, totalCount)} of {totalCount} books
            </div>
            <button className="btn btn-sm btn-outline-secondary" onClick={handleSortClick}>
              Sort by Title {sortByTitle === 'asc' ? '▲' : sortByTitle === 'desc' ? '▼' : ''}
            </button>
          </div>

          <div className="row g-4">
            {loading ? (
              // Bootstrap Placeholders for loading state (#notcoveredinthevideos)
              Array.from({ length: pageSize }).map((_, idx) => (
                <div key={idx} className="col-md-12 col-lg-6">
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body">
                      <h5 className="card-title placeholder-glow">
                        <span className="placeholder col-8"></span>
                      </h5>
                      <p className="card-text placeholder-glow">
                        <span className="placeholder col-7"></span>
                        <span className="placeholder col-4"></span>
                        <span className="placeholder col-4"></span>
                        <span className="placeholder col-6"></span>
                        <span className="placeholder col-8"></span>
                      </p>
                      <button className="btn btn-primary disabled placeholder col-4 mt-3"></button>
                    </div>
                  </div>
                </div>
              ))
            ) : books.length > 0 ? (
              books.map(book => (
                <div key={book.bookID} className="col-md-12 col-lg-6">
                  <div className="card h-100 shadow-sm border-0 hover-shadow transition-all">
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title fw-bold">{book.title}</h5>
                      <h6 className="card-subtitle mb-3 text-muted">by {book.author}</h6>
                      <div className="card-text mb-4 text-sm">
                        <div><strong>Publisher:</strong> {book.publisher}</div>
                        <div><strong>ISBN:</strong> {book.isbn}</div>
                        <div><strong>Category:</strong> {book.category} ({book.classification})</div>
                        <div><strong>Pages:</strong> {book.pageCount}</div>
                      </div>
                      
                      <div className="mt-auto d-flex justify-content-between align-items-center border-top pt-3">
                        <h5 className="mb-0 text-primary fw-bold">${book.price.toFixed(2)}</h5>
                        <button 
                          className="btn btn-primary rounded-pill px-4"
                          onClick={() => handleAddToCart(book)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <p className="text-muted lead">No books found for this category.</p>
              </div>
            )}
          </div>

          {!loading && totalPages > 1 && (
            <nav className="mt-5" aria-label="Book pagination">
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
                
                <li className={`page-item ${pageNum === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPageNum(pageNum + 1)}>Next</button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    {/* Global custom css for transitions */}
    <style dangerouslySetInnerHTML={{__html: `
      .hover-shadow:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
      }
      .transition-all {
        transition: all 0.3s ease;
      }
    `}} />
    </div>
  );
};

export default BookList;
