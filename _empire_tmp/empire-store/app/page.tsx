"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const categories = [
  { id: 1, name: "Fashion", label: "APPAREL & ACCESSORIES", description: "Curated pieces from the world's most coveted labels.", tag: "New Season", icon: "👗" },
  { id: 2, name: "Electronics", label: "TECH & DEVICES", description: "Precision engineering for those who demand the best.", tag: "Latest Drops", icon: "💻" },
  { id: 3, name: "Home & Living", label: "DÉCOR & FURNITURE", description: "Transform every room into a statement of refinement.", tag: "Editor's Pick", icon: "🏠" },
  { id: 4, name: "Beauty", label: "SKINCARE & FRAGRANCE", description: "Rare formulations and signature scents.", tag: "Exclusive", icon: "✨" },
  { id: 5, name: "Watches", label: "LUXURY TIMEPIECES", description: "Heirloom-grade horology, worn on the wrist.", tag: "Limited", icon: "⌚" },
  { id: 6, name: "Art & Collectibles", label: "FINE ART", description: "Originals and editions from global artists.", tag: "Gallery", icon: "🖼️" },
  { id: 7, name: "Sports & Fitness", label: "ACTIVEWEAR & GEAR", description: "Performance meets luxury for the active lifestyle.", tag: "New", icon: "🏋️" },
  { id: 8, name: "Travel", label: "LUGGAGE & ACCESSORIES", description: "Travel in style to every corner of the globe.", tag: "Bestseller", icon: "✈️" },
];

const featuredProducts = [
  { id: 1, name: "Obsidian Tote", category: "Fashion", price: "$340", badge: "New", icon: "👜" },
  { id: 2, name: "Arc Chronograph", category: "Watches", price: "$1,200", badge: "Limited", icon: "⌚" },
  { id: 3, name: "Noir Serum Set", category: "Beauty", price: "$180", badge: "Bestseller", icon: "🧴" },
  { id: 4, name: "Carbon Earbuds Pro", category: "Electronics", price: "$260", badge: "Hot", icon: "🎧" },
  { id: 5, name: "Linen Empire Throw", category: "Home", price: "$95", badge: "New", icon: "🛋️" },
  { id: 6, name: "Marble Chess Set", category: "Art", price: "$420", badge: "Exclusive", icon: "♟️" },
  { id: 7, name: "Altitude Duffel", category: "Travel", price: "$310", badge: "Popular", icon: "🧳" },
  { id: 8, name: "Empire Sneaker", category: "Fashion", price: "$220", badge: "Drop", icon: "👟" },
];

const faqs = [
  { q: "Where does Empire Store ship to?", a: "We ship to over 190 countries worldwide. Born in Nigeria, built for the globe — every order is handled with care and dispatched within 24–48 hours of confirmation." },
  { q: "How do I track my order?", a: "Once your order is shipped, you'll receive a tracking link via email and SMS. You can also log in to your account dashboard for real-time updates on your delivery." },
  { q: "What is your return policy?", a: "We offer a 30-day no-questions-asked return policy on all items. Simply initiate a return from your dashboard, and we'll arrange a free pickup if you're in a supported region." },
  { q: "Are the products authentic and verified?", a: "Every product on Empire Store goes through a rigorous verification process. We only partner with certified brands and suppliers. Authenticity is guaranteed or your money back." },
  { q: "Do you offer concierge or personal shopping?", a: "Yes — Empire Concierge is available to all customers. Our team can help you source exclusive items, arrange gift wrapping, or coordinate bulk orders for corporate clients." },
  { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, PayPal, Apple Pay, Google Pay, and bank transfers. Customers in Nigeria can also pay via Paystack and Flutterwave." },
  { q: "Is my personal data safe?", a: "Absolutely. Empire Store uses bank-level SSL encryption across all transactions. We never sell your data and comply fully with GDPR and NDPR (Nigeria Data Protection Regulation)." },
  { q: "Can I sell on Empire Store?", a: "Yes! Empire Store welcomes verified sellers from across Africa and the world. Apply through our Seller Program and our team will review your application within 72 hours." },
];

const stats = [
  { value: "200+", label: "Luxury Brands" },
  { value: "50K+", label: "Products" },
  { value: "190", label: "Countries Served" },
  { value: "24/7", label: "Concierge" },
];

const trustBadges = [
  { icon: "🔒", title: "Secure Payments", desc: "Bank-level SSL encryption on every transaction." },
  { icon: "🚚", title: "Global Shipping", desc: "Fast delivery to 190+ countries, tracked end-to-end." },
  { icon: "↩️", title: "30-Day Returns", desc: "No-questions-asked returns within 30 days." },
  { icon: "✅", title: "100% Authentic", desc: "Every product verified before it reaches you." },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Fashion", "Electronics", "Home", "Beauty", "Watches"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = activeTab === "All"
    ? featuredProducts
    : featuredProducts.filter(p => p.category.toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <main className={styles.main}>
      {/* ANNOUNCEMENT BAR */}
      <div className={styles.announcementBar}>
        <span>🇳🇬 Proudly made in Nigeria &nbsp;·&nbsp; Free shipping on orders over $200 &nbsp;·&nbsp; New drops every Friday</span>
      </div>

      {/* NAV */}
      <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
        <div className={styles.navInner}>
          <span className={styles.navLogo}>EMPIRE</span>
          <ul className={styles.navLinks}>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className={styles.navRight}>
            <button className={styles.navIcon} aria-label="Search">🔍</button>
            <button className={styles.navIcon} aria-label="Cart">🛒</button>
            <button className={styles.navCta}>Enter Store</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Est. MMXXIV &nbsp;·&nbsp; Global Luxury Marketplace &nbsp;·&nbsp; 🇳🇬 Made in Nigeria</p>
          <h1 className={styles.heroTitle}>
            <span className={`${styles.heroTitleMain} shimmer-text`}>EMPIRE</span>
            <span className={styles.heroTitleSub}>STORE</span>
          </h1>
          <p className={styles.heroTagline}>
            Reign over every category.<br />
            One destination for the world's finest.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.btnPrimary}>Shop Now</button>
            <button className={styles.btnGhost}>Explore All →</button>
          </div>
        </div>
        <div className={styles.heroScroll}><span /></div>
      </section>

      {/* TRUST BADGES */}
      <section className={styles.trustBadges}>
        {trustBadges.map((b) => (
          <div key={b.title} className={styles.trustBadge}>
            <span className={styles.trustIcon}>{b.icon}</span>
            <div>
              <strong>{b.title}</strong>
              <p>{b.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* STATS */}
      <section className={styles.stats}>
        <div className={styles.statsDivider} />
        <div className={styles.statsGrid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
        <div className={styles.statsDivider} />
      </section>

      {/* CATEGORIES */}
      <section className={styles.categories} id="categories">
        <div className={styles.sectionHeader}>
          <p className={styles.sectionEyebrow}>THE EMPIRE</p>
          <h2 className={styles.sectionTitle}>Every category,<br />masterfully sourced.</h2>
        </div>
        <div className={styles.categoryGrid}>
          {categories.map((cat) => (
            <div key={cat.id} className={styles.categoryCard}>
              <div className={styles.cardInner}>
                <div className={styles.cardIcon}>{cat.icon}</div>
                <span className={styles.cardTag}>{cat.tag}</span>
                <p className={styles.cardLabel}>{cat.label}</p>
                <h3 className={styles.cardName}>{cat.name}</h3>
                <p className={styles.cardDesc}>{cat.description}</p>
                <button className={styles.cardCta}>Explore <span>→</span></button>
              </div>
              <div className={styles.cardGlow} />
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className={styles.products} id="products">
        <div className={styles.productsInner}>
          <div className={styles.sectionHeader} style={{marginBottom: "2rem"}}>
            <p className={styles.sectionEyebrow}>HAND-PICKED</p>
            <h2 className={styles.sectionTitle}>Featured Products</h2>
          </div>
          <div className={styles.productTabs}>
            {tabs.map(tab => (
              <button
                key={tab}
                className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ""}`}
                onClick={() => setActiveTab(tab)}
              >{tab}</button>
            ))}
          </div>
          <div className={styles.productGrid}>
            {(filteredProducts.length > 0 ? filteredProducts : featuredProducts).map((p) => (
              <div key={p.id} className={styles.productCard}>
                <div className={styles.productImg}>
                  <span className={styles.productEmoji}>{p.icon}</span>
                  <span className={styles.productBadge}>{p.badge}</span>
                </div>
                <div className={styles.productInfo}>
                  <p className={styles.productCategory}>{p.category}</p>
                  <h3 className={styles.productName}>{p.name}</h3>
                  <div className={styles.productFooter}>
                    <span className={styles.productPrice}>{p.price}</span>
                    <button className={styles.addToCart}>+ Add</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center", marginTop:"3rem"}}>
            <button className={styles.btnGhost}>View All Products →</button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className={styles.about} id="about">
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p className={styles.sectionEyebrow}>OUR STANDARD</p>
            <h2 className={styles.aboutTitle}>
              Not everything deserves<br />
              <em>the Empire mark.</em>
            </h2>
            <p className={styles.aboutBody}>
              Every product that carries our name has been evaluated against a rigorous standard of craft, provenance, and longevity. We do not chase trends. We identify the things worth owning — and bring them to you, wherever you are in the world.
            </p>
            <p className={styles.aboutBody}>
              Empire Store is the result of a simple conviction: luxury should be accessible without being compromised. Sourced globally, delivered with care, and backed by our lifetime concierge.
            </p>
            <button className={styles.btnPrimary} style={{ marginTop: "2rem" }}>Our Story</button>
          </div>
          <div className={styles.aboutVisual}>
            <div className={styles.aboutQuote}>
              <span className={styles.quoteMarks}>"</span>
              <p>Acquire less.<br />Acquire better.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className={styles.marqueeWrapper}>
        <div className={styles.marquee}>
          {Array(3).fill(null).map((_, i) => (
            <span key={i} className={styles.marqueeInner}>
              FASHION &nbsp;·&nbsp; ELECTRONICS &nbsp;·&nbsp; HOME &nbsp;·&nbsp; BEAUTY &nbsp;·&nbsp; WATCHES &nbsp;·&nbsp; ART &nbsp;·&nbsp; TRAVEL &nbsp;·&nbsp; WELLNESS &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <section className={styles.faqSection} id="faq">
        <div className={styles.faqInner}>
          <div className={styles.sectionHeader} style={{marginBottom:"0"}}>
            <p className={styles.sectionEyebrow}>GOT QUESTIONS?</p>
            <h2 className={styles.sectionTitle}>Frequently Asked<br />Questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <div key={i} className={`${styles.faqItem} ${openFaq === i ? styles.open : ""}`}>
                <button className={styles.faqQuestion} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <span className={styles.faqIcon}>+</span>
                </button>
                <div className={styles.faqAnswer}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NIGERIA BADGE */}
      <section className={styles.nigeriaBadge}>
        <div className={styles.nigeriaBadgeInner}>
          <span>🇳🇬</span>
          <div>
            <strong>Proudly Made in Nigeria</strong>
            <p>Built by Nigerians. Trusted by the world. This platform was designed, developed, and launched from Lagos — proof that world-class products come from everywhere.</p>
          </div>
        </div>
      </section>

      {/* CTA / NEWSLETTER */}
      <section className={styles.ctaBanner} id="contact">
        <div className={styles.ctaContent}>
          <p className={styles.sectionEyebrow}>JOIN THE EMPIRE</p>
          <h2 className={styles.ctaTitle}>Your reign starts here.</h2>
          <p className={styles.ctaSubtitle}>Sign up for early access, exclusive drops, and concierge privileges.</p>
          <div className={styles.ctaForm}>
            <input type="email" placeholder="Your email address" className={styles.ctaInput} />
            <button className={styles.btnPrimary}>Join Waitlist</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <span className={styles.footerLogo}>EMPIRE STORE</span>
            <p className={styles.footerTagline}>Reign over every category.</p>
            <p className={styles.footerMade}>🇳🇬 Proudly made by Nigerians, for the world.</p>
          </div>
          <div className={styles.footerColumns}>
            <div className={styles.footerCol}>
              <h4>Shop</h4>
              <a href="#">Fashion</a>
              <a href="#">Electronics</a>
              <a href="#">Home & Living</a>
              <a href="#">Beauty</a>
              <a href="#">Watches</a>
            </div>
            <div className={styles.footerCol}>
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Press</a>
              <a href="#">Seller Program</a>
            </div>
            <div className={styles.footerCol}>
              <h4>Support</h4>
              <a href="#">FAQ</a>
              <a href="#">Contact</a>
              <a href="#">Returns</a>
              <a href="#">Track Order</a>
            </div>
            <div className={styles.footerCol}>
              <h4>Legal</h4>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} Empire Store. All rights reserved. &nbsp;·&nbsp; 🇳🇬 Made in Nigeria</p>
        </div>
      </footer>
    </main>
  );
}
