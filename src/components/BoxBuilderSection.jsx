import { useState } from 'react';
import { FLAVOURS } from '../data/flavours';

const BOX_SIZE = 6;
const BOX_PRICE = 22.95;
const SINGLE_TOTAL = 27.0;

export default function BoxBuilderSection({ onAddCustomBox }) {
  // Pre-seed 2 popular sticks so the visual tray immediately demonstrates how it works
  const [slots, setSlots] = useState([FLAVOURS[0], FLAVOURS[2]]);
  const [addedFlash, setAddedFlash] = useState(false);

  const addStick = (flavour) => {
    if (slots.length >= BOX_SIZE) return;
    setSlots((prev) => [...prev, flavour]);
  };

  const removeSlot = (idx) => {
    setSlots((prev) => prev.filter((_, i) => i !== idx));
  };

  const fillVariety = () => {
    setSlots([...FLAVOURS]);
  };

  const clearBox = () => {
    setSlots([]);
  };

  const handleAddBox = () => {
    if (slots.length !== BOX_SIZE) return;
    onAddCustomBox(slots, BOX_PRICE);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
  };

  const remaining = BOX_SIZE - slots.length;

  return (
    <section id="box-builder" className="section-shell box-section" aria-labelledby="box-heading">
      <div className="container">
        <div className="box-panel reveal">
          <div className="box-left">
            <p className="eyebrow">CUSTOM 6-PACK · SAVE 15%</p>
            <h2 id="box-heading" className="section-title">
              Build your own<br />Chillix freezer box.
            </h2>
            <p className="section-lead">
              Mix any six sticks—shipped rock-solid in recyclable insulated sleeves with
              dry ice. Save ${(SINGLE_TOTAL - BOX_PRICE).toFixed(2)} on every full box.
            </p>

            <div className="box-picker-grid">
              {FLAVOURS.map((fl) => {
                const countInBox = slots.filter((s) => s.id === fl.id).length;
                return (
                  <button
                    key={fl.id}
                    type="button"
                    className="box-pick-btn"
                    disabled={slots.length >= BOX_SIZE}
                    onClick={() => addStick(fl)}
                  >
                    <span
                      className="box-pick-swatch"
                      style={{ backgroundColor: fl.backdrop }}
                    >
                      <img src={fl.wrapperImg} alt="" />
                    </span>
                    <span className="box-pick-meta">
                      <strong>{fl.tab}</strong>
                      <small>{countInBox > 0 ? `${countInBox} selected` : '+ Add stick'}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="box-presets">
              <button type="button" className="btn-outline-dark" onClick={fillVariety}>
                Fill All 6 Flavours
              </button>
              {slots.length > 0 && (
                <button type="button" className="btn-ghost-link" onClick={clearBox}>
                  Clear tray
                </button>
              )}
            </div>
          </div>

          <div className="box-right">
            <div className="box-tray-head">
              <span>YOUR BOX ({slots.length} / {BOX_SIZE})</span>
              <span className="box-price-line">
                <s>${SINGLE_TOTAL.toFixed(2)}</s> <strong>${BOX_PRICE.toFixed(2)}</strong>
              </span>
            </div>

            <div className="box-tray-grid">
              {Array.from({ length: BOX_SIZE }).map((_, idx) => {
                const item = slots[idx];
                return item ? (
                  <button
                    key={idx}
                    type="button"
                    className="tray-slot is-filled"
                    style={{ backgroundColor: item.backdrop }}
                    onClick={() => removeSlot(idx)}
                    title={`Remove ${item.name}`}
                    aria-label={`Slot ${idx + 1}: ${item.name}, click to remove`}
                  >
                    <img src={item.wrapperImg} alt={item.name} />
                    <span className="tray-remove" aria-hidden="true">×</span>
                  </button>
                ) : (
                  <div key={idx} className="tray-slot is-empty" aria-label={`Empty slot ${idx + 1}`}>
                    <span>{idx + 1}</span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="btn-primary-dark btn-full"
              disabled={remaining > 0}
              onClick={handleAddBox}
            >
              {addedFlash
                ? 'Added 6-Pack to Bag ✓'
                : remaining > 0
                  ? `Pick ${remaining} more ${remaining === 1 ? 'stick' : 'sticks'}`
                  : `Add Custom 6-Pack · $${BOX_PRICE.toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
