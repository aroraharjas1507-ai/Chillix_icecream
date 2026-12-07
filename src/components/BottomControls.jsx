export default function BottomControls({
  activeFlavour,
  curIdx,
  totalCount,
  onPrev,
  onNext,
  onShopNow,
  onQuickAdd,
  shopNowRef,
  prevRef,
  nextRef,
}) {
  const indexStr = String(curIdx + 1).padStart(2, '0');
  const totalStr = String(totalCount).padStart(2, '0');

  return (
    <div id="hero-bottom">
      <div className="hero-bottom-left">
        <button id="arrow-prev" aria-label="Previous flavour" onClick={onPrev} ref={prevRef}>
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <line x1="24" y1="14" x2="4" y2="14" />
            <polyline points="12,6 4,14 12,22" />
          </svg>
        </button>

        <div className="hero-meta" aria-live="polite">
          <span className="hero-counter">
            {indexStr} / {totalStr}
          </span>
          <span className="hero-tagline">{activeFlavour.tagline}</span>
        </div>
      </div>

      <div className="hero-cta-group" ref={shopNowRef}>
        <a
          id="shop-now"
          href="#collection"
          onClick={(e) => {
            e.preventDefault();
            onShopNow();
          }}
        >
          <span>SHOP NOW</span>
          <svg className="cta-chevron" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </a>
        <button
          type="button"
          className="hero-quick-add"
          onClick={() => onQuickAdd(activeFlavour)}
        >
          + Add · ${activeFlavour.price.toFixed(2)}
        </button>
      </div>

      <button id="arrow-next" aria-label="Next flavour" onClick={onNext} ref={nextRef}>
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <line x1="4" y1="14" x2="24" y2="14" />
          <polyline points="16,6 24,14 16,22" />
        </svg>
      </button>
    </div>
  );
}
