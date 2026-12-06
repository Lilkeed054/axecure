import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

export default function Wishlist() {
  const { wishlist } = useShop();
  const items = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">Saved For Later</span>
          <h1>YOUR WISHLIST</h1>
          <p>{items.length} item{items.length !== 1 && 's'}</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <h3>Your wishlist is empty</h3>
            <p>Save your favourite sneakers to view them later.</p>
            <Link to="/shop" className="btn-primary mt-3">Explore Sneakers</Link>
          </div>
        ) : (
          <div className="product-grid">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}