import React, { useState } from 'react';
import { FiPhone, FiMapPin, FiNavigation } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { site } from '../data/site.js';

export default function StoreLocation() {
  const [failed, setFailed] = useState(false);

  return (
    <section className="store-location">
      <div className="container-fluid">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <span className="eyebrow">Visit The Store</span>
            <h2 className="display-heading mt-3" style={{ marginTop: '1rem' }}>
              HARARE
              <br />
              FLAGSHIP.
            </h2>
            <div className="store-info">
              <p>
                <FiMapPin /> {site.address.line1}
                <br />
                {site.address.line2}
              </p>
              <p className="text-muted">Landmark: {site.address.landmark}</p>
              <div className="store-actions">
                <a href={`tel:${site.phone}`} className="btn-primary">
                  <FiPhone /> Call {site.phone}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                <a
                  href={site.mapsDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  <FiNavigation /> Directions
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="store-map">
              {!failed ? (
                <iframe
                  title="Axecure Sneakers Location"
                  src={site.mapsEmbed}
                  width="100%"
                  height="460"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  onError={() => setFailed(true)}
                />
              ) : (
                <div className="store-map__fallback">
                  <p>Map unavailable.</p>
                  <a href={site.mapsDirections} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}