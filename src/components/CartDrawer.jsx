import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';

export default function CartDrawer({ open, onClose }) {
  const { cart, subtotal, updateQty, removeFromCart } = useShop();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          >
            <div className="cart-drawer__head">
              <h3>Your Bag ({cart.length})</h3>
              <button onClick={onClose} aria-label="Close cart"><FiX size={22} /></button>
            </div>

            <div className="cart-drawer__list">
              {cart.length === 0 && (
                <div className="cart-empty">
                  <p>Your bag is empty.</p>
                  <Link to="/shop" onClick={onClose} className="btn-ghost">Shop Now</Link>
                </div>
              )}
              {cart.map(item => (
                <div key={`${item.id}-${item.size}`} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item__info">
                    <span>{item.brand}</span>
                    <p>{item.name}</p>
                    <small>Size {item.size}</small>
                    <div className="cart-item__qty">
                      <button onClick={() => updateQty(item.id, item.size, item.qty - 1)}><FiMinus size={12} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.size, item.qty + 1)}><FiPlus size={12} /></button>
                    </div>
                  </div>
                  <div className="cart-item__right">
                    <span>${(item.price * item.qty).toFixed(0)}</span>
                    <button onClick={() => removeFromCart(item.id, item.size)} aria-label="Remove">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="cart-drawer__foot">
                <div className="cart-subtotal">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <Link to="/checkout" onClick={onClose} className="btn-primary w-100 text-center">
                  Checkout
                </Link>
                <Link to="/cart" onClick={onClose} className="btn-ghost w-100 text-center mt-2">
                  View Bag
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}