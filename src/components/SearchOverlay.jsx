import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSearch } from 'react-icons/fi';
import { products } from '../data/products.js';

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('');

  useEffect(() => {
    if (open) {
      setQ('');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const results = useMemo(() => {
    if (!q.trim()) return products.slice(0, 4);
    const term = q.toLowerCase();
    return products
      .filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
      )
      .slice(0, 6);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="search-overlay__close" onClick={onClose} aria-label="Close search">
            <FiX size={26} />
          </button>
          <div className="search-overlay__inner">
            <h2>Search</h2>
            <div className="search-overlay__field">
              <FiSearch size={22} />
              <input
                autoFocus
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search sneakers, brands..."
              />
            </div>
            <div className="search-results">
              {results.map(p => (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  onClick={onClose}
                  className="search-result"
                >
                  <img src={p.images[0]} alt={p.name} />
                  <div>
                    <span>{p.brand}</span>
                    <p>{p.name}</p>
                  </div>
                  <span>${p.price}</span>
                </Link>
              ))}
              {q && results.length === 0 && (
                <p className="search-empty">No results for "{q}"</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}