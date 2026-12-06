import React from 'react';
import { FiPhone, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import StoreLocation from './StoreLocation.jsx';
import { site } from '../data/site.js';

export default function Contact() {
  return (
    <div className="page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">Get In Touch</span>
          <h1>CONTACT AXECURE</h1>
          <p>We'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <a href={`tel:${site.phone}`} className="contact-card" data-cursor="CALL">
            <FiPhone size={26} />
            <h3>Call Us</h3>
            <p>{site.phone}</p>
            <p className="muted">Intl: {site.phoneIntl}</p>
          </a>
          <a href={site.whatsapp} target="_blank" rel="noreferrer" className="contact-card" data-cursor="CHAT">
            <FaWhatsapp size={26} />
            <h3>WhatsApp</h3>
            <p>Fastest response</p>
            <p className="muted">Business hours</p>
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="contact-card" data-cursor="FOLLOW">
            <FiInstagram size={26} />
            <h3>Instagram</h3>
            <p>@axecure_sneakers</p>
          </a>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="contact-card" data-cursor="FOLLOW">
            <FiFacebook size={26} />
            <h3>Facebook</h3>
            <p>AxeCure Sneakers</p>
          </a>
        </div>

        <div className="contact-address">
          <FiMapPin size={22} />
          <div>
            <h3>Flagship Store</h3>
            <p>{site.address.line1}, {site.address.line2}</p>
            <p className="muted">{site.address.landmark}</p>
          </div>
        </div>
      </div>

      <StoreLocation />
    </div>
  );
}