import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiHeart, FiPlus } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';

export default function ProductCard({ product, index = 0 }) {
  const { toggleWishlist, wishlist, addToCart } = useShop();
  const liked = wishlist.includes(product.id);
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Card tilt — subtle
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 200,
    damping: 22
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 200,
    damping: 22
  });

  // Image parallax — more movement than card for depth
  const imgX = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), {
    stiffness: 200,
    damping: 22
  });
  const imgY = useSpring(useTransform(my, [-0.5, 0.5], [-16, 16]), {
    stiffness: 200,
    damping: 22
  });

  const onMove = e => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  const quickAdd = e => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], 1);
  };

  const altImage = product.images[1] || product.images[0];

  return (
    <motion.div
      className="p-card"
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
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
          <motion.img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="p-card__img"
            style={{
              x: imgX,
              y: imgY,
              scale: 1.12,
              opacity: hovered ? 0 : 1,
              transition: 'opacity 0.5s'
            }}
          />
          {altImage !== product.images[0] && (
            <motion.img
              src={altImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="p-card__img"
              style={{
                x: imgX,
                y: imgY,
                scale: 1.12,
                opacity: hovered ? 1 : 0,
                transition: 'opacity 0.5s'
              }}
            />
          )}

          {product.isNew && <span className="p-tag p-tag--new">New</span>}
          {product.isBestSeller && !product.isNew && (
            <span className="p-tag p-tag--best">Best Seller</span>
          )}

          <motion.button
            className={`p-wish ${liked ? 'is-liked' : ''}`}
            onClick={e => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label="Add to wishlist"
            whileTap={{ scale: 0.85 }}
            animate={liked ? { scale: [1, 1.28, 1] } : { scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <FiHeart size={16} fill={liked ? 'currentColor' : 'none'} />
          </motion.button>

          <button className="p-quickadd" onClick={quickAdd} aria-label="Quick add">
            <FiPlus size={14} /> Quick Add
          </button>
        </motion.div>

        <div className="p-card__body">
          <span className="p-card__brand">{product.brand}</span>
          <h3 className="p-card__name">{product.name}</h3>
          <div className="p-card__meta">
            <span className="p-card__price">${product.price}</span>
            <span className="p-card__sizes">
              {product.sizes.slice(0, 4).join(' · ')}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}