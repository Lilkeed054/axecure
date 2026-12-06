import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiPhone, FiMapPin } from 'react-icons/fi';
import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-fluid">
        <div className="footer__top">
          <div className="footer__brand">
            <h2>AXE<span>CURE</span></h2>
            <p>Premium sneakers. Harare, Zimbabwe.</p>
          </div>
          <div className="footer__grid">
            <div>
              <h4>Shop</h4>
              <Link to="/shop">All Sneakers</Link>
              <Link to="/shop?gender=men">Men</Link>
              <Link to="/shop?gender=women">Women</Link>
              <Link to="/shop?gender=unisex">Kids</Link>
              <Link to="/collections">Collections</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/contact">Contact</Link>
              <Link to="/wishlist">Wishlist</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/checkout">Checkout</Link>
            </div>
            <div>
              <h4>Visit</h4>
              <p className="footer__text">
                <FiMapPin /> {site.address.line1}
                <br />
                {site.address.line2}
              </p>
              <p className="footer__text">{site.address.landmark}</p>
              <a href={`tel:${site.phone}`} className="footer__text">
                <FiPhone /> {site.phone}
              </a>
            </div>
            <div>
              <h4>Follow</h4>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                <FiInstagram /> Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noreferrer">
                <FiFacebook /> Facebook
              </a>
              {site.tiktok && (
                <a href={site.tiktok} target="_blank" rel="noreferrer">TikTok</a>
              )}
              <a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Axecure Sneakers. All rights reserved.</span>
          <span>Built for the culture. Harare, ZW.</span>
        </div>
      </div>
    </footer>
  );
}