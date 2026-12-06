import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiHeart, FiPlus } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';

export default function ProductCard({ product, index = 0 }) {
  const { toggleWishlist, wishlist, addToCart } = useShop();
  const liked = wishlist.includes(product.id);
  const ref = useRef(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const quickAdd = e => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], 1);
  };

  return (
    <motion.div
      className="p-card"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <Link to={`/product/${product.id}`} className="p-card__link" data-cursor="VIEW">
        <motion.div
          className="p-card__image"
          style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        >
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.isNew && <span className="p-tag p-tag--new">New</span>}
          {product.isBestSeller && !product.isNew && (
            <span className="p-tag p-tag--best">Best Seller</span>
          )}
          <button
            className={`p-wish ${liked ? 'is-liked' : ''}`}
            onClick={e => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label="Add to wishlist"
          >
            <FiHeart size={16} />
          </button>
          <button className="p-quickadd" onClick={quickAdd} aria-label="Quick add">
            <FiPlus size={14} /> Quick Add
          </button>
        </motion.div>
        <div className="p-card__body">
          <span className="p-card__brand">{product.brand}</span>
          <h3 className="p-card__name">{product.name}</h3>
          <div className="p-card__meta">
            <span className="p-card__price">${product.price}</span>
            <span className="p-card__sizes">{product.sizes.slice(0, 4).join(' · ')}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}