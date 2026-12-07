import { useState } from 'react';
import { FLAVOURS, REVIEWS } from '../data/flavours';

export default function SocialAndFooter({ onSelectHeroFlavour, onJumpSection, onOpenRegister }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* ── Reviews & Cold-Chain Delivery ── */}
      <section id="reviews" className="section-shell reviews-section" aria-labelledby="reviews-heading">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">CHILLIX DISPATCH</p>
              <h2 id="reviews-heading" className="section-title">
                Loved by pastry chefs<br />& midnight snackers.
              </h2>
            </div>
            <div className="delivery-badge-card">
              <span className="delivery-dot" aria-hidden="true" />
              <div>
                <strong>2-Hour Frozen Express</strong>
                <p>Dry-ice insulated delivery across 18 metro cities.</p>
              </div>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <blockquote key={r.author} className="review-card reveal">
                <span className="review-flavour-tag">{r.flavour}</span>
                <p className="review-quote">{r.quote}</p>
                <footer className="review-author">
                  <strong>{r.author}</strong>
                  <span>{r.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="site-footer" aria-label="Footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">Chillix</div>
              <p className="footer-tagline">
                Small-batch ice cream sticks crafted from whole botanicals, Alphonso mango puree,
                and 70% Belgian cacao.
              </p>
              <form className="footer-newsletter" onSubmit={handleSubmit}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email for flavour drops
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Email for seasonal drops"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">
                  {subscribed ? 'Joined ✓' : 'Join'}
                </button>
              </form>
              {subscribed && (
                <p className="footer-confirm">Welcome to the Chillix Cold List — 10% off code: CHILL10.</p>
              )}
            </div>

            <div className="footer-cols">
              <div>
                <h4>Flavours</h4>
                <ul>
                  {FLAVOURS.map((fl, i) => (
                    <li key={fl.id}>
                      <button type="button" onClick={() => onSelectHeroFlavour(i)}>
                        {fl.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4>Explore</h4>
                <ul>
                  <li><button type="button" onClick={() => onJumpSection('collection')}>The Six Signatures</button></li>
                  <li><button type="button" onClick={() => onJumpSection('craft')}>Inside Every Stick</button></li>
                  <li><button type="button" onClick={() => onJumpSection('box-builder')}>Build a 6-Pack</button></li>
                  <li><button type="button" onClick={onOpenRegister}>Chillix Club</button></li>
                </ul>
              </div>

              <div>
                <h4>Cold Chain</h4>
                <ul>
                  <li><span>2-Hr Dry-Ice Dispatch</span></li>
                  <li><span>−35 °C Blast Churned</span></li>
                  <li><span>Zero Synthetic Dyes</span></li>
                  <li><span>hello@chillixcream.com</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Chillix Creamery Co. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#collection" onClick={(e) => { e.preventDefault(); onJumpSection('collection'); }}>
                Ingredients
              </a>
              <a href="#craft" onClick={(e) => { e.preventDefault(); onJumpSection('craft'); }}>
                Nutrition
              </a>
              <a href="#box-builder" onClick={(e) => { e.preventDefault(); onJumpSection('box-builder'); }}>
                Shipping
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
