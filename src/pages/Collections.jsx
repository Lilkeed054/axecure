import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { collections } from '../data/collections.js';

export default function Collections() {
  return (
    <div className="page">
      <div className="container-fluid">
        <div className="page-head">
          <span className="eyebrow">Curated</span>
          <h1>COLLECTIONS</h1>
          <p>Six silhouettes. Six stories.</p>
        </div>

        <div className="row g-3">
          {collections.map((c, i) => (
            <div className={`col-md-6 ${i % 3 === 0 ? 'col-lg-8' : 'col-lg-4'}`} key={c.slug}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              >
                <Link to={`/shop?category=${c.slug}`} className="coll-card coll-card--tall" data-cursor="EXPLORE">
                  <img src={c.image} alt={c.name} loading="lazy" />
                  <div className="coll-card__overlay" />
                  <div className="coll-card__body">
                    <span>{c.tagline}</span>
                    <h3>{c.name}</h3>
                    <span className="coll-card__cta">
                      Shop Collection <FiArrowUpRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}