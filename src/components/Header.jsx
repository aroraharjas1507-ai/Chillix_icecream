import { useEffect, useRef } from 'react';
import { FLAVOURS } from '../data/flavours';

export default function Header({
  targetIdx,
  isMobile,
  reducedMotion,
  animateUnderline,
  scrolled,
  cartCount,
  onSelectTab,
  onOpenCart,
  onOpenRegister,
  onJumpSection,
  logoRef,
  tabsWrapRef,
  accountRef,
}) {
  const tabRefs = useRef([]);
  const underRef = useRef(null);
  const underlineReady = useRef(false);

  useEffect(() => {
    const btn = tabRefs.current[targetIdx];
    const under = underRef.current;
    if (!btn || !under) return;

    const relLeft = btn.offsetLeft;
    const width = btn.offsetWidth;
    const noAnim = !animateUnderline || !underlineReady.current || reducedMotion;

    if (noAnim) {
      under.style.transition = 'none';
      under.style.width = `${width}px`;
      under.style.transform = `translateX(${relLeft}px)`;
      under.getBoundingClientRect();
      if (!reducedMotion) {
        under.style.transition =
          'transform .6s cubic-bezier(.65,0,.35,1), width .6s cubic-bezier(.65,0,.35,1)';
      }
      underlineReady.current = true;
    } else {
      under.style.transition =
        'transform .6s cubic-bezier(.65,0,.35,1), width .6s cubic-bezier(.65,0,.35,1)';
      under.style.width = `${width}px`;
      under.style.transform = `translateX(${relLeft}px)`;
    }

    if (isMobile) {
      btn.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [targetIdx, isMobile, reducedMotion, animateUnderline, scrolled]);

  return (
    <header id="header" className={scrolled ? 'is-scrolled' : ''}>
      <a
        id="logo"
        href="#hero-stage"
        aria-label="Chillix home"
        ref={logoRef}
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }}
      >
        Chillix
      </a>

      {!scrolled ? (
        <div id="tabs-wrap" role="tablist" aria-label="Ice cream flavours" ref={tabsWrapRef}>
          <div id="tabs-container">
            {FLAVOURS.map((fl, fi) => {
              const isSelected = fi === targetIdx;
              return (
                <button
                  key={fl.id}
                  ref={(el) => { tabRefs.current[fi] = el; }}
                  className="tab-btn"
                  id={`tab-${fl.id}`}
                  role="tab"
                  aria-label={fl.name}
                  title={fl.name}
                  aria-controls={`slide-${fl.id}`}
                  aria-current={isSelected ? 'true' : 'false'}
                  aria-selected={isSelected ? 'true' : 'false'}
                  onClick={() => onSelectTab(fi)}
                >
                  {fl.tab}
                </button>
              );
            })}
            <div id="tab-underline" aria-hidden="true" ref={underRef} />
          </div>
        </div>
      ) : (
        <nav className="scrolled-nav" aria-label="Page sections">
          <button type="button" onClick={() => onJumpSection('collection')}>
            Flavours
          </button>
          <button type="button" onClick={() => onJumpSection('craft')}>
            Craft
          </button>
          <button type="button" onClick={() => onJumpSection('box-builder')}>
            Build a Box
          </button>
          <button type="button" onClick={() => onJumpSection('reviews')}>
            Reviews
          </button>
        </nav>
      )}

      <nav id="account-links" aria-label="Account" ref={accountRef}>
        <button type="button" className="nav-action-link" onClick={onOpenRegister}>
          Register
        </button>
        <span className="sep" aria-hidden="true">|</span>
        <button
          type="button"
          className="nav-bag-btn"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span>Cart</span>
          {cartCount > 0 && <span className="bag-badge">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}
