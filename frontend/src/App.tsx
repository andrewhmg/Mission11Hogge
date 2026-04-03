import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './BookList';
import Cart from './Cart';
import AdminBooks from './AdminBooks';
import { CartProvider } from './CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App bg-light min-vh-100 d-flex flex-column">
          <header className="bg-primary text-white p-4 shadow-sm mb-4">
            <div className="container d-flex justify-content-between align-items-center">
              <div>
                <h1 className="display-5 fw-bold mb-1">Hilton Books</h1>
                <p className="lead mb-0">Hilton Online Bookstore Manager - Andrew Hogge</p>
              </div>
              <nav>
                <Link to="/" className="btn btn-outline-light me-2">Books</Link>
                <Link to="/cart" className="btn btn-outline-light me-2">Cart</Link>
                <Link to="/adminbooks" className="btn btn-outline-light">Admin</Link>
              </nav>
            </div>
          </header>
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<BookList />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/adminbooks" element={<AdminBooks />} />
            </Routes>
          </main>
          <footer className="text-center mt-auto p-4 text-muted bg-white border-top mt-5">
            <div className="container">
              <small>&copy; 2026 Andrew Hogge - Hilton Books</small>
            </div>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
