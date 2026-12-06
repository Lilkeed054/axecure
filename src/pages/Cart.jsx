import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';

export default function Cart() {
  const { cart, subtotal, updateQty, removeFromCart } = useShop();

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h2>YOUR BAG IS EMPTY</h2>
            <p>Time to find your next icon.</p>
            <Link to="/shop" className="btn-primary mt-3">Explore Sneakers</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">Your Selection</span>
          <h1>SHOPPING BAG</h1>
          <p>{cart.length} item{cart.length !== 1 && 's'}</p>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="cart-list">
              {cart.map(item => (
                <div key={`${item.id}-${item.size}`} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-row__info">
                    <span>{item.brand}</span>
                    <h3>{item.name}</h3>
                    <small>Size {item.size}</small>
                    <div className="qty-select qty-select--sm mt-2">
                      <button onClick={() => updateQty(item.id, item.size, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.size, item.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="cart-row__right">
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                    <button onClick={() => removeFromCart(item.id, item.size)} aria-label="Remove">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="cart-summary__row cart-summary__total">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <Link to="/checkout" className="btn-primary w-100 mt-3 text-center">
                Proceed to Checkout
              </Link>
              <Link to="/shop" className="btn-ghost w-100 mt-2 text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}