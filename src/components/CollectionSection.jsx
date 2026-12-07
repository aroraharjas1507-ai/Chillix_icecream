import { useState } from 'react';
import { FLAVOURS } from '../data/flavours';

export default function CollectionSection({
  activeIdx,
  cartMap,
  onAddToCart,
  onUpdateQty,
  onSelectHeroFlavour,
}) {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? FLAVOURS
      : filter === 'fruit'
        ? FLAVOURS.filter((f) => ['mango', 'strawberry', 'mint'].includes(f.id))
        : FLAVOURS.filter((f) => ['cookies', 'vanilla', 'chocolate'].includes(f.id));

  return (
    <>
      {/* ── Editorial Marquee Strip ── */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group">
              <span>100% Real Fruit Puree</span>
              <span className="marquee-dot">•</span>
              <span>Madagascar Bourbon Vanilla</span>
              <span className="marquee-dot">•</span>
              <span>70% Belgian Dark Cacao</span>
              <span className="marquee-dot">•</span>
              <span>Zero Artificial Dyes</span>
              <span className="marquee-dot">•</span>
              <span>Small-Batch Slow Churned</span>
              <span className="marquee-dot">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── The Six Signatures ── */}
      <section id="collection" className="section-shell collection-section" aria-labelledby="collection-heading">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">THE SIX SIGNATURES</p>
              <h2 id="collection-heading" className="section-title">
                Crafted on birchwood.<br />Churned for pure flavour.
              </h2>
            </div>

            <div className="collection-head-right">
              <p className="section-lead">
                Six distinct recipes built from whole vanilla pods, Alphonso mango puree,
                garden peppermint, and Belgian cacao.
              </p>
              <div className="filter-pills" role="group" aria-label="Filter flavours">
                {[
                  { id: 'all', label: 'All Six' },
                  { id: 'fruit', label: 'Fruit & Mint' },
                  { id: 'rich', label: 'Cream & Cacao' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`filter-pill ${filter === tab.id ? 'is-active' : ''}`}
                    onClick={() => setFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flavour-grid">
            {filtered.map((fl) => {
              const originalIdx = FLAVOURS.findIndex((item) => item.id === fl.id);
              const qty = cartMap[fl.id] || 0;
              const isHeroActive = originalIdx === activeIdx;

              return (
                <article
                  key={fl.id}
                  className={`flavour-card reveal ${isHeroActive ? 'is-spotlight' : ''}`}
                >
                  <div
                    className="flavour-card-stage"
                    style={{ backgroundColor: fl.backdrop, color: fl.ink }}
                  >
                    <span className="flavour-card-badge">{fl.badge}</span>
                    <span className="flavour-card-kcal">{fl.calories} kcal</span>
                    <div className="flavour-card-word" aria-hidden="true">
                      {fl.word}
                    </div>
                    <img
                      className="flavour-card-img"
                      src={fl.wrapperImg}
                      alt={fl.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="flavour-card-body">
                    <div className="flavour-card-top">
                      <div>
                        <h3 className="flavour-card-title">{fl.name}</h3>
                        <p className="flavour-card-desc">{fl.tagline}</p>
                      </div>
                      <span className="flavour-card-price">${fl.price.toFixed(2)}</span>
                    </div>

                    <div className="flavour-notes">
                      {fl.notes.map((n) => (
                        <span key={n} className="note-chip">
                          {n}
                        </span>
                      ))}
                    </div>

                    <div className="flavour-card-actions">
                      {qty === 0 ? (
                        <button
                          type="button"
                          className="btn-primary-dark"
                          onClick={() => onAddToCart(fl)}
                        >
                          Add to Bag
                        </button>
                      ) : (
                        <div className="qty-stepper" aria-label={`${fl.name} quantity`}>
                          <button type="button" onClick={() => onUpdateQty(fl.id, -1)} aria-label="Decrease quantity">
                            −
                          </button>
                          <span>{qty} in bag</span>
                          <button type="button" onClick={() => onUpdateQty(fl.id, 1)} aria-label="Increase quantity">
                            +
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        className="btn-ghost-link"
                        onClick={() => onSelectHeroFlavour(originalIdx)}
                      >
                        View in Hero ↑
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
