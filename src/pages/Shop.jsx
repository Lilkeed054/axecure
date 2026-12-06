import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard.jsx';
import { products, brands, allSizes } from '../data/products.js';
import { collections } from '../data/collections.js';

export default function Shop() {
  const [params] = useSearchParams();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [category, setCategory] = useState('');
  const [gender, setGender] = useState('');
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const cat = params.get('category');
    const gen = params.get('gender');
    const s = params.get('sort');
    if (cat) setCategory(cat);
    if (gen) setGender(gen);
    if (s) setSort(s);
  }, [params]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search) {
      const t = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(t) || p.brand.toLowerCase().includes(t));
    }
    if (category) list = list.filter(p => p.category === category);
    if (gender) list = list.filter(p => p.gender === gender || p.gender === 'unisex');
    if (selectedBrands.length) list = list.filter(p => selectedBrands.includes(p.brand));
    if (selectedSizes.length) list = list.filter(p => p.sizes.some(s => selectedSizes.includes(s)));

    switch (sort) {
      case 'price-low': list.sort((a, b) => a.price - b.price); break;
      case 'price-high': list.sort((a, b) => b.price - a.price); break;
      case 'newest': list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'bestsellers': list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0)); break;
      default: break;
    }
    return list;
  }, [search, category, gender, selectedBrands, selectedSizes, sort]);

  const toggle = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]);

  const clearAll = () => {
    setSelectedBrands([]);
    setSelectedSizes([]);
    setCategory('');
    setGender('');
    setSearch('');
    setSort('featured');
  };

  return (
    <div className="page shop-page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">The Collection</span>
          <h1>SHOP ALL SNEAKERS</h1>
          <p>{filtered.length} products</p>
        </div>

        <div className="shop-toolbar">
          <input
            type="text"
            className="form-control shop-search"
            placeholder="Search sneakers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="shop-toolbar__right">
            <select
              className="form-select shop-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="bestsellers">Best Sellers</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <button className="btn-ghost" onClick={() => setOpen(true)}>
              <FiFilter /> Filters
            </button>
          </div>
        </div>

        <div className="active-filters">
          {selectedBrands.map(b => (
            <span key={b} className="filter-chip" onClick={() => toggle(selectedBrands, setSelectedBrands, b)}>
              {b} <FiX size={12} />
            </span>
          ))}
          {selectedSizes.map(s => (
            <span key={s} className="filter-chip" onClick={() => toggle(selectedSizes, setSelectedSizes, s)}>
              Size {s} <FiX size={12} />
            </span>
          ))}
          {category && (
            <span className="filter-chip" onClick={() => setCategory('')}>
              {collections.find(c => c.slug === category)?.name || category} <FiX size={12} />
            </span>
          )}
          {gender && (
            <span className="filter-chip" onClick={() => setGender('')}>
              {gender} <FiX size={12} />
            </span>
          )}
        </div>

        <div className="product-grid">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <h3>No products found</h3>
            <button className="btn-ghost" onClick={clearAll}>Clear Filters</button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="filter-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.4 }}
            >
              <div className="filter-drawer__head">
                <h3>Filters</h3>
                <button onClick={() => setOpen(false)} aria-label="Close">
                  <FiX size={22} />
                </button>
              </div>

              <div className="filter-group">
                <h4>Gender</h4>
                {['men', 'women', 'unisex'].map(g => (
                  <label key={g}>
                    <input
                      type="radio"
                      name="gender"
                      checked={gender === g}
                      onChange={() => setGender(gender === g ? '' : g)}
                    />
                    {g.charAt(0).toUpperCase() + g.slice(1)}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <h4>Category</h4>
                {collections.map(c => (
                  <label key={c.slug}>
                    <input
                      type="radio"
                      name="category"
                      checked={category === c.slug}
                      onChange={() => setCategory(category === c.slug ? '' : c.slug)}
                    />
                    {c.name}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <h4>Brand</h4>
                {brands.map(b => (
                  <label key={b}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => toggle(selectedBrands, setSelectedBrands, b)}
                    />
                    {b}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <h4>Size</h4>
                <div className="size-chips">
                  {allSizes.map(s => (
                    <button
                      key={s}
                      className={selectedSizes.includes(s) ? 'is-active' : ''}
                      onClick={() => toggle(selectedSizes, setSelectedSizes, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-drawer__foot">
                <button className="btn-ghost w-100" onClick={clearAll}>Clear All</button>
                <button className="btn-primary w-100 mt-2" onClick={() => setOpen(false)}>
                  Show {filtered.length} Results
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}