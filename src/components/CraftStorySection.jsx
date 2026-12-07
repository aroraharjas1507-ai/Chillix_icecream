import { useState } from 'react';
import { CRAFT_PILLARS, FLAVOURS } from '../data/flavours';

export default function CraftStorySection({ activeIdx, onSelectFlavour }) {
  const [pillarIdx, setPillarIdx] = useState(0);
  const fl = FLAVOURS[activeIdx];

  return (
    <section id="craft" className="section-shell craft-section" aria-labelledby="craft-heading">
      <div className="container craft-grid">
        <div className="craft-copy reveal">
          <p className="eyebrow">INSIDE EVERY STICK</p>
          <h2 id="craft-heading" className="section-title">
            Real cream. Real crunch.<br />Zero shortcuts.
          </h2>
          <p className="section-lead">
            Most novelty bars pump air and palm oil into a mould. Chillix starts with
            pasture-raised cream, raw botanicals, and tempered couverture—frozen fast at −35 °C
            for microscopic ice crystals.
          </p>

          <div className="craft-pillars" role="tablist" aria-label="Craftsmanship layers">
            {CRAFT_PILLARS.map((p, idx) => {
              const open = idx === pillarIdx;
              return (
                <button
                  key={p.num}
                  type="button"
                  role="tab"
                  aria-selected={open}
                  className={`craft-pillar-btn ${open ? 'is-open' : ''}`}
                  onClick={() => setPillarIdx(idx)}
                >
                  <div className="craft-pillar-head">
                    <span className="craft-num">{p.num}</span>
                    <span className="craft-title">{p.title}</span>
                    <span className="craft-indicator" aria-hidden="true">
                      {open ? '−' : '+'}
                    </span>
                  </div>
                  {open && <p className="craft-desc">{p.desc}</p>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="craft-showcase reveal">
          <div
            className="craft-stage-card"
            style={{ backgroundColor: fl.backdrop, color: fl.ink }}
          >
            <div className="craft-stage-top">
              <span className="craft-stage-label">ANATOMY · {fl.name.toUpperCase()}</span>
              <span className="craft-stage-kcal">{fl.calories} kcal / bar</span>
            </div>

            <div className="craft-stage-visual">
              <div className="craft-stage-word" aria-hidden="true">
                {fl.word}
              </div>
              <img
                className="craft-stage-img"
                src={fl.wrapperImg}
                alt={`${fl.name} wrapper`}
              />
            </div>

            <div className="craft-anatomy-list">
              <div className="anatomy-row">
                <span className="anatomy-key">Source</span>
                <span className="anatomy-val">{fl.anatomy.origin}</span>
              </div>
              <div className="anatomy-row">
                <span className="anatomy-key">Finish</span>
                <span className="anatomy-val">{fl.anatomy.crunch}</span>
              </div>
              <div className="anatomy-row">
                <span className="anatomy-key">Core</span>
                <span className="anatomy-val">{fl.anatomy.texture}</span>
              </div>
            </div>
          </div>

          <div className="craft-switcher" role="group" aria-label="Switch anatomy flavour">
            {FLAVOURS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`craft-swatch ${i === activeIdx ? 'is-active' : ''}`}
                style={{ '--swatch': item.backdrop }}
                aria-label={`Inspect ${item.name}`}
                title={item.name}
                onClick={() => onSelectFlavour(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
