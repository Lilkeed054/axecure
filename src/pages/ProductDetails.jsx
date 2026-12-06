import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiArrowLeft, FiChevronRight } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';
import { products } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import Magnetic from '../components/Magnetic.jsx';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const product = products.find(p => p.id === id);
  const [imageIdx, setImageIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="page container text-center py-5">
        <h2>Product not found</h2>
        <button className="btn-ghost mt-3" onClick={() => navigate('/shop')}>Back to Shop</button>
      </div>
    );
  }

  const liked = wishlist.includes(product.id);
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    addToCart(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="page product-page">
      <div className="container-fluid">
        <Link to="/shop" className="back-link" data-cursor="BACK">
          <FiArrowLeft /> Back to Shop
        </Link>

        <div className="row g-4 mt-2">
          <div className="col-lg-7">
            <div className="product-gallery">
              <motion.div
                className="product-gallery__main"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
              >
                <img src={product.images[imageIdx]} alt={product.name} />
              </motion.div>
              <div className="product-gallery__thumbs">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    className={i === imageIdx ? 'is-active' : ''}
                    onClick={() => setImageIdx(i)}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <motion.div
              className="product-info"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="eyebrow">{product.brand}</span>
              <h1 className="product-info__title" style={{ marginTop: '1rem' }}>{product.name}</h1>
              <p className="product-info__price">${product.price} USD</p>
              <p className="product-info__desc">{product.description}</p>

              <div className="product-info__section">
                <div className="product-info__label">
                  <span>Select Size</span>
                  <button
                    className={`p-wish ${liked ? 'is-liked' : ''}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Wishlist"
                    style={{ position: 'static', width: 'auto', height: 'auto', background: 'transparent', border: 'none', color: liked ? 'var(--red)' : 'var(--dark)' }}
                  >
                    <FiHeart size={18} />
                  </button>
                </div>
                <div className="size-select">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      className={size === s ? 'is-active' : ''}
                      onClick={() => { setSize(s); setError(false); }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {error && <p className="form-error">Please select a size.</p>}
              </div>

              <div className="product-info__section">
                <span className="product-info__label">Quantity</span>
                <div className="qty-select">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)}>+</button>
                </div>
              </div>

              <Magnetic strength={0.2}>
                <button className="btn-primary w-100" onClick={onAdd} data-cursor="ADD">
                  {added ? '✓ Added to Bag' : 'Add to Bag'}
                </button>
              </Magnetic>

              <div className="product-info__meta">
                <p>Free in-store pickup at Harare flagship</p>
                <p>Delivery available within Zimbabwe</p>
              </div>
            </motion.div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related-section">
            <div className="section-head">
              <h2 className="display-heading">YOU MAY ALSO LIKE</h2>
              <Link to="/shop" className="link-arrow">View All <FiChevronRight /></Link>
            </div>
            <div className="product-grid">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}