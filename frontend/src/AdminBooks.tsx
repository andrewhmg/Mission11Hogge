import { useState, useEffect } from 'react';
import type { Book } from './types';
import { Toast, ToastContainer, Modal, Button, Form } from 'react-bootstrap';
import { API_BASE_URL } from './apiConfig';

const AdminBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState<'success' | 'danger'>('success');

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    isbn: '',
    classification: '',
    category: '',
    pageCount: 0,
    price: 0
  });

  // Delete confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  const API_BASE = `${API_BASE_URL}/api/book`;

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const fetchAllBooks = async () => {
    setLoading(true);
    try {
      // Fetch all books (use large pageSize to get all)
      const response = await fetch(`${API_BASE}?pageNum=1&pageSize=1000`);
      if (response.ok) {
        const data = await response.json();
        setBooks(data.books || []);
      } else {
        showToastMessage('Failed to fetch books', 'danger');
      }
    } catch (error) {
      console.error('Error fetching books:', error);
      showToastMessage('Error connecting to server', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const showToastMessage = (message: string, variant: 'success' | 'danger' = 'success') => {
    setToastMessage(message);
    setToastVariant(variant);
    setShowToast(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'pageCount' || name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      publisher: '',
      isbn: '',
      classification: '',
      category: '',
      pageCount: 0,
      price: 0
    });
    setEditingBook(null);
  };

  const handleOpenAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const handleOpenEditForm = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      isbn: book.isbn,
      classification: book.classification,
      category: book.category,
      pageCount: book.pageCount,
      price: book.price
    });
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingBook) {
        // Update existing book
        const response = await fetch(`${API_BASE}/${editingBook.bookID}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bookID: editingBook.bookID,
            ...formData
          })
        });

        if (response.ok) {
          showToastMessage('Book updated successfully!', 'success');
          fetchAllBooks();
          handleCloseForm();
        } else {
          showToastMessage('Failed to update book', 'danger');
        }
      } else {
        // Add new book
        const response = await fetch(API_BASE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          showToastMessage('Book added successfully!', 'success');
          fetchAllBooks();
          handleCloseForm();
        } else {
          const errorText = await response.text();
          showToastMessage(`Failed to add book: ${errorText}`, 'danger');
        }
      }
    } catch (error) {
      console.error('Error saving book:', error);
      showToastMessage('Error connecting to server', 'danger');
    }
  };

  const handleDeleteClick = (book: Book) => {
    setBookToDelete(book);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    if (!bookToDelete) return;

    try {
      const response = await fetch(`${API_BASE}/${bookToDelete.bookID}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToastMessage('Book deleted successfully!', 'success');
        fetchAllBooks();
      } else {
        showToastMessage('Failed to delete book', 'danger');
      }
    } catch (error) {
      console.error('Error deleting book:', error);
      showToastMessage('Error connecting to server', 'danger');
    } finally {
      setShowDeleteConfirm(false);
      setBookToDelete(null);
    }
  };

  return (
    <div className="container mt-4 mb-5">
      {/* Toast Notifications */}
      <ToastContainer position="top-end" className="p-3 position-fixed" style={{ zIndex: 1050 }}>
        <Toast bg={toastVariant} onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide>
          <Toast.Header>
            <strong className="me-auto">{toastVariant === 'success' ? 'Success' : 'Error'}</strong>
          </Toast.Header>
          <Toast.Body className="text-white">{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Admin: Manage Books</h2>
        <button className="btn btn-primary" onClick={handleOpenAddForm}>
          + Add New Book
        </button>
      </div>

      {/* Books Table */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted lead">No books in the database.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover shadow-sm">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book.bookID}>
                  <td>{book.bookID}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>${book.price.toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleOpenEditForm(book)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteClick(book)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal show={showForm} onHide={handleCloseForm}>
        <Modal.Header closeButton>
          <Modal.Title>{editingBook ? 'Edit Book' : 'Add New Book'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Publisher</Form.Label>
              <Form.Control
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>ISBN</Form.Label>
              <Form.Control
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Classification</Form.Label>
              <Form.Control
                type="text"
                name="classification"
                value={formData.classification}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Page Count</Form.Label>
              <Form.Control
                type="number"
                name="pageCount"
                value={formData.pageCount}
                onChange={handleInputChange}
                required
                min="0"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price ($)</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseForm}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingBook ? 'Update Book' : 'Add Book'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteConfirm} onHide={() => setShowDeleteConfirm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{bookToDelete?.title}</strong>? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminBooks;