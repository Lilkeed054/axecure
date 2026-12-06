import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SplitText from '../components/SplitText.jsx';
import Magnetic from '../components/Magnetic.jsx';
import ProductCard from '../components/ProductCard.jsx';
import StoreLocation from './StoreLocation.jsx';
import Marquee from '../components/Marquee.jsx';
import Counter from '../components/Counter.jsx';
import { products } from '../data/products.js';
import { collections } from '../data/collections.js';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroTitleY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Mouse parallax on hero image
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew);

  // Pinned horizontal
  const horizontalRef = useRef(null);
  useEffect(() => {
    const el = horizontalRef.current;
    if (!el) return;
    const track = el.querySelector('.horizontal-track');
    if (!track) return;
    const ctx = gsap.context(() => {
      const totalScroll = track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Collection preview follows cursor
  const [preview, setPreview] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = e => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Editorial image parallax
  const editorialRef = useRef(null);
  const { scrollYProgress: edProgress } = useScroll({
    target: editorialRef,
    offset: ['start end', 'end start']
  });
  const edImg1Y = useTransform(edProgress, [0, 1], [60, -60]);
  const edImg2Y = useTransform(edProgress, [0, 1], [100, -100]);

  return (
    <>
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero__bg">
          <div className="hero__blob hero__blob--red" />
          <div className="hero__blob hero__blob--sky" />
          <div className="hero__grid">
            <motion.span initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }} />
            <motion.span initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.4, delay: 0.15, ease: [0.77, 0, 0.175, 1] }} />
            <motion.span initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.4, delay: 0.3, ease: [0.77, 0, 0.175, 1] }} />
          </div>
        </div>

        <div className="hero__left">
          <motion.div
            className="hero__meta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <span className="red">● 01 — SS'25</span>
            <span>HARARE · ZIMBABWE</span>
          </motion.div>

          <motion.h1 className="hero__title" style={{ y: heroTitleY }} aria-label="Step into your next icon">
            <motion.span
              className="hero__title-sm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              STEP INTO
            </motion.span>
            <span className="hero__title-line">
              <SplitText
                as="span"
                text="YOUR NEXT"
                className="hero__title-lg"
                chars
                stagger={0.025}
                delay={0.55}
              />
            </span>
            <span className="hero__title-line">
              <span className="hero__title-lg red">
                <SplitText
                  as="span"
                  text="ICON."
                  className="hero__title-lg red"
                  chars
                  stagger={0.03}
                  delay={1}
                />
              </span>
            </span>
          </motion.h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            Discover the sneakers that define your style. Curated Air Jordan, Nike,
            Adidas and more — straight from the heart of Harare.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.45, duration: 0.8 }}
          >
            <Magnetic rotate={4}>
              <Link to="/shop" className="btn-primary" data-cursor="SHOP">
                Shop Now <FiArrowRight />
              </Link>
            </Magnetic>
            <Magnetic rotate={4}>
              <Link to="/collections" className="btn-ghost" data-cursor="EXPLORE">
                Explore Collection
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.65, duration: 0.8 }}
          >
            <div>
              <Counter to={120} suffix="+" />
              <small>Silhouettes</small>
            </div>
            <div>
              <span>SS'25</span>
              <small>New Drops</small>
            </div>
            <div>
              <span>ZW</span>
              <small>Local Pickup</small>
            </div>
          </motion.div>
        </div>

        <div className="hero__right">
          <div className="hero__accent-sky" />
          <div className="hero__accent-red" />
          <motion.div
            className="hero__frame"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.77, 0, 0.175, 1] }}
            style={{ y: heroImageY }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1200&q=85&auto=format&fit=crop"
              alt="Featured sneaker"
              style={{
                x: mouse.x * 12,
                y: mouse.y * 12,
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            />
          </motion.div>
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, rotate: 4 }}
            transition={{ delay: 1.3, duration: 0.5, type: 'spring' }}
          >
            NEW SEASON
          </motion.div>
          <motion.div
            className="hero__floating"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            $220 · AIR JORDAN 1
          </motion.div>
        </div>

        <motion.div className="hero__scroll" style={{ opacity: heroOpacity }}>
          SCROLL <span />
        </motion.div>
      </section>

      {/* VELOCITY TICKER */}
      <Marquee className="ticker" baseSpeed={80}>
        <span className="ticker__item">
          AIR JORDAN · NIKE DUNK · AIR FORCE · ADIDAS · NEW BALANCE
        </span>
        <span className="ticker__item">
          AIR JORDAN · NIKE DUNK · AIR FORCE · ADIDAS · NEW BALANCE
        </span>
      </Marquee>

      {/* FEATURED COLLECTIONS */}
      <section style={{ background: 'var(--bg)' }}>
        <div className="container-fluid">
          <div className="section-head">
            <div>
              <span className="eyebrow">Curated Lines</span>
              <SplitText as="h2" className="display-heading" text="FEATURED COLLECTIONS" />
            </div>
            <Link to="/collections" className="link-arrow" data-cursor="ALL">
              View All <FiArrowUpRight />
            </Link>
          </div>

          <div className="coll-list">
            {collections.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              >
                <Link
                  to={`/shop?category=${c.slug}`}
                  className="coll-item"
                  onMouseEnter={() => setPreview(c.image)}
                  onMouseLeave={() => setPreview(null)}
                  data-cursor="EXPLORE"
                >
                  <span className="coll-item__num">0{i + 1}</span>
                  <span className="coll-item__name">{c.name}</span>
                  <span className="coll-item__tag">{c.tagline}</span>
                  <span className="coll-item__arrow"><FiArrowUpRight size={18} /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
        <div
          className={`coll-preview ${preview ? 'is-visible' : ''}`}
          style={{ left: mousePos.x, top: mousePos.y }}
        >
          {preview && <img src={preview} alt="" />}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section style={{ background: 'var(--bg-alt)' }}>
        <div className="container-fluid">
          <div className="section-head">
            <div>
              <span className="eyebrow">Most Wanted</span>
              <SplitText as="h2" className="display-heading" text="BEST SELLERS" />
            </div>
            <Link to="/shop?sort=bestsellers" className="link-arrow" data-cursor="SHOP">
              Shop All <FiArrowUpRight />
            </Link>
          </div>
          <div className="product-grid">
            {bestSellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HORIZONTAL NEW ARRIVALS */}
      <section className="horizontal-section" ref={horizontalRef}>
        <div className="horizontal-track">
          <div className="horizontal-intro">
            <span className="eyebrow">Just Landed</span>
            <h2 className="display-heading" style={{ marginTop: '1rem' }}>
              NEW<br /><span style={{ color: 'var(--primary)' }}>ARRIVALS.</span>
            </h2>
            <p>Fresh drops added weekly. Scroll to explore the season's newest silhouettes.</p>
          </div>
          {newArrivals.concat(products.slice(0, 5)).map((p, i) => (
            <Link
              to={`/product/${p.id}`}
              key={p.id + i}
              className="horizontal-card"
              data-cursor="VIEW"
            >
              <img src={p.images[0]} alt={p.name} loading="lazy" />
              <div className="horizontal-card__body">
                <span>{p.brand}</span>
                <h3>{p.name}</h3>
                <p>${p.price} USD</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* EDITORIAL with parallax */}
      <section className="editorial2" ref={editorialRef}>
        <div className="container-fluid">
          <div className="editorial2__inner">
            <div className="editorial2__copy">
              <span className="eyebrow">The Campaign</span>
              <SplitText as="h2" text="MORE THAN JUST SNEAKERS." stagger={0.08} />
              <p>
                Every pair tells a story. From the streets of Harare to the global stage —
                this is footwear for those who move different.
              </p>
              <Magnetic rotate={4}>
                <Link to="/shop" className="btn-primary" data-cursor="SHOP">
                  Shop The Drop <FiArrowRight />
                </Link>
              </Magnetic>
            </div>
            <div className="editorial2__images">
              <motion.div
                className="img1"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
                style={{ y: edImg1Y }}
              >
                <img
                  src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=900&q=80"
                  alt="Campaign"
                />
              </motion.div>
              <motion.div
                className="img2"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 }}
                style={{ y: edImg2Y }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=900&q=80"
                  alt="Campaign"
                />
              </motion.div>
              <div className="sticker">SS'25 DROP</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ background: 'var(--bg)', padding: '4rem 0' }}>
        <div className="container-fluid">
          <div className="section-head">
            <div>
              <span className="eyebrow">Shop By Category</span>
              <SplitText as="h2" className="display-heading" text="MEN · WOMEN · KIDS" />
            </div>
          </div>
          <div className="cats">
            {[
              { name: 'MEN', img: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=900&q=80', path: '/shop?gender=men' },
              { name: 'WOMEN', img: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=900&q=80', path: '/shop?gender=women' },
              { name: 'KIDS', img: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=900&q=80', path: '/shop?gender=unisex' }
            ].map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <Link to={c.path} className="cat" data-cursor="EXPLORE">
                  <img src={c.img} alt={c.name} loading="lazy" />
                  <div className="cat__content">
                    <span className="cat__label">Category</span>
                    <h3 className="cat__title">{c.name}</h3>
                    <span className="cat__cta">Shop Now <FiArrowUpRight size={14} /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO */}
      <section className="promo">
        <div className="container-fluid">
          <div className="promo__inner">
            <div className="promo__copy">
              <span className="eyebrow">New Season. Fresh Fits.</span>
              <h2 className="promo__title">
                THE DROP IS <span className="red">NOW.</span>
              </h2>
              <p className="promo__sub">
                Limited quantities. Iconic silhouettes. Grab the season's most
                anticipated pairs before they disappear.
              </p>
              <Magnetic rotate={4}>
                <Link to="/shop?sort=newest" className="btn-primary" data-cursor="SHOP">
                  Shop New Arrivals <FiArrowRight />
                </Link>
              </Magnetic>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontFamily: 'var(--display)', fontSize: '8rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>'</span>
              <span style={{ fontFamily: 'var(--display)', fontSize: '8rem', fontWeight: 700, color: 'var(--sky)', lineHeight: 1 }}>25</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="statement2">
        <div className="container">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Built For The Culture</span>
          <SplitText as="h2" text="INDIVIDUALITY. STYLE. SNEAKER CULTURE." stagger={0.08} />
          <p>
            Axecure Sneakers exists for those who treat footwear as identity. We curate
            the silhouettes that shape conversations — and the movements that define
            generations.
          </p>
          <div className="statement2__tags">
            <span>CURATED</span>
            <span>AUTHENTIC</span>
            <span>LOCAL</span>
            <span>ICONIC</span>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <StoreLocation />
    </>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const submit = e => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 4000);
  };
  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter__inner">
          <span className="eyebrow">Newsletter</span>
          <SplitText as="h2" text="GET THE DROP FIRST." className="newsletter__title" />
          <p style={{ color: '#0b1b3a', maxWidth: '50ch', margin: '0 auto' }}>
            Early access to new releases, editorials and members-only drops.
          </p>
          <form onSubmit={submit} className="newsletter__form">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              {done ? 'Subscribed ✓' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}