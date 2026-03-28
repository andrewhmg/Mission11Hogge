import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './BookList';
import Cart from './Cart';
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
            </div>
          </header>
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<BookList />} />
              <Route path="/cart" element={<Cart />} />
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
