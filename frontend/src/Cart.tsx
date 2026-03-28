import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <div className="alert alert-info border-info border-start border-5 shadow-sm text-center">
          <p className="mb-3 lead">Your cart is currently empty.</p>
          <button className="btn btn-primary btn-lg rounded-pill px-4" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow-sm mb-4 border-0">
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th className="ps-4">Book</th>
                        <th className="text-center">Quantity</th>
                        <th className="text-end pe-4">Subtotal</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cart.map((item) => (
                        <tr key={item.book.bookID}>
                          <td className="ps-4">
                            <h6 className="mb-1 fw-bold">{item.book.title}</h6>
                            <small className="text-muted d-block">{item.book.author}</small>
                            <small className="text-muted">Price: ${item.book.price.toFixed(2)}</small>
                          </td>
                          <td className="text-center" style={{ width: '150px' }}>
                            <div className="input-group input-group-sm mb-0">
                              <button 
                                className="btn btn-outline-secondary" 
                                type="button"
                                onClick={() => updateQuantity(item.book.bookID, item.quantity - 1)}
                              >-</button>
                              <input 
                                type="number" 
                                className="form-control text-center bg-white" 
                                value={item.quantity} 
                                readOnly
                              />
                              <button 
                                className="btn btn-outline-secondary" 
                                type="button"
                                onClick={() => updateQuantity(item.book.bookID, item.quantity + 1)}
                              >+</button>
                            </div>
                          </td>
                          <td className="text-end fw-semibold pe-4">
                            ${(item.book.price * item.quantity).toFixed(2)}
                          </td>
                          <td className="text-center">
                            <button 
                              className="btn btn-sm btn-outline-danger" 
                              onClick={() => removeFromCart(item.book.bookID)}
                              title="Remove item"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="d-flex justify-content-between mb-4">
              <button className="btn btn-outline-secondary rounded-pill px-4" onClick={() => navigate(-1)}>
                ← Continue Shopping
              </button>
              <button className="btn btn-outline-danger rounded-pill px-3" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>
          
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 bg-light">
              <div className="card-body p-4">
                <h4 className="card-title mb-4 fw-bold">Order Summary</h4>
                <div className="d-flex justify-content-between mb-3 text-muted">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 text-muted">
                  <span>Tax (Estimated)</span>
                  <span>${(getCartTotal() * 0.07).toFixed(2)}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fs-5 fw-bold">Total</span>
                  <span className="fs-5 fw-bold text-primary">${(getCartTotal() * 1.07).toFixed(2)}</span>
                </div>
                <button className="btn btn-primary w-100 py-2 rounded-pill fw-semibold">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
