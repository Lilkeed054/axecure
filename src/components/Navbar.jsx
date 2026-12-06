import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';
import Magnetic from './Magnetic.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const MEGA = [
  { label: 'Men', path: '/shop?gender=men' },
  { label: 'Women', path: '/shop?gender=women' },
  { label: 'Kids', path: '/shop?gender=unisex' },
  { label: 'New Arrivals', path: '/shop?sort=newest' },
  { label: 'Best Sellers', path: '/shop?sort=bestsellers' }
];

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Contact', to: '/contact' }
];

export default function Navbar({ onOpenSearch, onOpenCart }) {
  const { cartCount, wishlist } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const { pathname, search } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMega(false);
  }, [pathname]);

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
        <div className="container-fluid nav__inner">
          <button
            className="nav__burger d-lg-none"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu size={22} />
          </button>

          <Link to="/" className="nav__logo" data-cursor="HOME">
            AXE<span>CURE</span>
          </Link>

          <nav className="nav__links d-none d-lg-flex">
            {NAV_LINKS.slice(0, 2).map(l => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    {isActive && (
                      <motion.span
                        className="nav__link-indicator"
                        layoutId="nav-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <button
              className="nav__dropdown"
              onMouseEnter={() => setMega(true)}
              onMouseLeave={() => setMega(false)}
              onClick={() => setMega(v => !v)}
            >
              Categories <FiChevronDown size={13} />
            </button>
            {NAV_LINKS.slice(2).map(l => (
              <NavLink key={l.to} to={l.to}>
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    {isActive && (
                      <motion.span
                        className="nav__link-indicator"
                        layoutId="nav-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <ThemeToggle />
            <button onClick={onOpenSearch} aria-label="Search" data-cursor="SEARCH">
              <FiSearch size={19} />
            </button>
            <Link to="/wishlist" aria-label="Wishlist" data-cursor="WISH">
              <FiHeart size={19} />
              {wishlist.length > 0 && <span className="badge-dot">{wishlist.length}</span>}
            </Link>
            <button onClick={onOpenCart} aria-label="Cart" data-cursor="CART">
              <FiShoppingBag size={19} />
              {cartCount > 0 && <span className="badge-dot">{cartCount}</span>}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mega && (
            <motion.div
              className="mega d-none d-lg-block"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              onMouseEnter={() => setMega(true)}
              onMouseLeave={() => setMega(false)}
            >
              <div className="container-fluid mega__inner">
                <div className="mega__col">
                  <p className="mega__label">Shop By</p>
                  {MEGA.map(l => (
                    <Magnetic key={l.label} strength={0.2}>
                      <Link to={l.path} className="mega__link">{l.label}</Link>
                    </Magnetic>
                  ))}
                </div>
                <div className="mega__col">
                  <p className="mega__label">Featured</p>
                  <Link className="mega__link" to="/collections">Air Jordan Legacy</Link>
                  <Link className="mega__link" to="/collections">Nike Air Force</Link>
                  <Link className="mega__link" to="/collections">Adidas Originals</Link>
                </div>
                <div className="mega__col mega__col--image">
                  <img
                    src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=700&q=80"
                    alt="Featured"
                  />
                  <span>SS '25 — The Drop</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          >
            <button
              className="mobile-menu__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <FiX size={26} />
            </button>
            <div className="mobile-menu__body">
              {[
                ['Home', '/'],
                ['Shop', '/shop'],
                ['Men', '/shop?gender=men'],
                ['Women', '/shop?gender=women'],
                ['Kids', '/shop?gender=unisex'],
                ['New Arrivals', '/shop?sort=newest'],
                ['Collections', '/collections'],
                ['Contact', '/contact']
              ].map(([label, path], i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link to={path} onClick={() => setMenuOpen(false)}>{label}</Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}