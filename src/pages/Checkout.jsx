import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { FiCheckCircle } from 'react-icons/fi';

export default function Checkout() {
  const { cart, subtotal, clearCart } = useShop();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: 'Harare', notes: ''
  });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const deliveryFee = 5;
  const total = subtotal + deliveryFee;

  const onSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="page">
        <div className="container text-center py-5">
          <FiCheckCircle size={64} className="success-icon" />
          <h1 className="display-heading mt-4">ORDER RECEIVED</h1>
          <p className="mt-3" style={{ color: 'var(--muted)', maxWidth: '55ch', margin: '1rem auto' }}>
            This is a demonstration. No actual order has been processed and no payment
            has been taken. Contact us on WhatsApp to place a real order.
          </p>
          <div className="d-flex gap-3 justify-content-center mt-4 flex-wrap">
            <Link to="/shop" className="btn-primary">Continue Shopping</Link>
            <a href="https://wa.me/263774631333" target="_blank" rel="noreferrer" className="btn-ghost">
              Contact via WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <Link to="/shop" className="btn-primary mt-3">Go to Shop</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">Final Step</span>
          <h1>CHECKOUT</h1>
          <p className="demo-notice">
            ⚠️ Demonstration only — no payment will be processed.
          </p>
        </div>

        <form onSubmit={onSubmit} className="row g-4">
          <div className="col-lg-7">
            <div className="checkout-form">
              <h3>Contact</h3>
              <div className="row g-3">
                <div className="col-md-6">
                  <label>First Name</label>
                  <input name="firstName" value={form.firstName} onChange={onChange} required className="form-control" />
                </div>
                <div className="col-md-6">
                  <label>Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={onChange} required className="form-control" />
                </div>
                <div className="col-md-6">
                  <label>Email</label>
                  <input name="email" type="email" value={form.email} onChange={onChange} required className="form-control" />
                </div>
                <div className="col-md-6">
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={onChange} required placeholder="+263 77 ..." className="form-control" />
                </div>
              </div>

              <h3 className="mt-4">Delivery</h3>
              <div className="row g-3">
                <div className="col-12">
                  <label>Address</label>
                  <input name="address" value={form.address} onChange={onChange} required className="form-control" />
                </div>
                <div className="col-md-6">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={onChange} required className="form-control" />
                </div>
                <div className="col-md-6">
                  <label>Country</label>
                  <input value="Zimbabwe" disabled className="form-control" />
                </div>
                <div className="col-12">
                  <label>Delivery Notes (optional)</label>
                  <textarea name="notes" value={form.notes} onChange={onChange} rows={3} className="form-control" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="cart-summary">
              <h3>Order Summary</h3>
              {cart.map(item => (
                <div key={`${item.id}-${item.size}`} className="checkout-line">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <small>Size {item.size} × {item.qty}</small>
                  </div>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="cart-summary__row mt-3">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Delivery (est.)</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="cart-summary__row cart-summary__total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button type="submit" className="btn-primary w-100 mt-3">
                Place Order (Demo)
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}