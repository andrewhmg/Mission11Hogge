import 'bootstrap/dist/css/bootstrap.min.css';
import BookList from './BookList';

function App() {
  return (
    <div className="App bg-light min-vh-100">
      <header className="bg-primary text-white p-4 shadow-sm mb-4">
        <div className="container">
          <h1 className="display-5 fw-bold mb-1">Mission 11</h1>
          <p className="lead mb-0">Hilton Online Bookstore Manager - Andrew Hogge</p>
        </div>
      </header>
      <main>
        <BookList />
      </main>
      <footer className="text-center mt-5 p-4 text-muted bg-white border-top">
        <div className="container">
          <small>&copy; 2026 Andrew Hogge - IS 413: Mission 11</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
