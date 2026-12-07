import { forwardRef, useMemo } from 'react';
import {
  PIECES,
  SHDATA,
  SLOTS,
  WRAPPER_ANGLE,
  WRAPPER_TARGET_H,
  WRAPPER_TOP_Y,
} from '../data/flavours';
import { makeArt } from '../art/svgArt';
import { computeWordMetrics } from '../utils/metrics';

const Slide = forwardRef(function Slide(
  { flavour, fi, layout, bobParams, reducedMotion, fontsTick, className, style },
  ref
) {
  const { u, isMobile, visW, fwPx, fhPx, fx, fy } = layout;

  const wordStyle = useMemo(
    () => computeWordMetrics(flavour.word, u, isMobile, visW),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flavour.word, u, isMobile, visW, fontsTick]
  );

  // Center the cropped transparent wrapper PNG in place of the center ice cream stick
  const [natW, natH] = flavour.wrapperSize;
  const wrapperDesignH = WRAPPER_TARGET_H;
  const wrapperDesignW = wrapperDesignH * (natW / natH);
  const wrapperLeft = (720 - wrapperDesignW / 2) * u;
  const wrapperTop = WRAPPER_TOP_Y * u;
  const wrapperW = wrapperDesignW * u;
  const wrapperH = wrapperDesignH * u;

  const pieces = PIECES[flavour.id];
  const fruitPieces = [];
  const cornerPieces = [];

  pieces.forEach((p, si) => {
    const slot = SLOTS[si];
    const isCorner = slot.layer === 'corner';
    const pW = p.w * u;
    const kfName = `bob_${fi}_${si}`;
    const { dur, delay } = bobParams[si];

    const svgMarkup = makeArt(flavour.id, p.item, `s${fi}_${si}_`);
    const node = (
      <div
        key={si}
        className="piece-outer"
        style={{
          left: `${slot.x * u}px`,
          top: `${slot.y * u}px`,
          width: `${pW}px`,
          height: `${pW}px`,
          transform: p.mirror ? 'scaleX(-1)' : undefined,
          filter: isCorner ? `blur(${(9 * u).toFixed(2)}px)` : undefined,
        }}
      >
        <div
          className="piece-inner"
          style={{
            width: `${pW}px`,
            height: `${pW}px`,
            animation: reducedMotion
              ? 'none'
              : `${kfName} ${dur}s ${delay}s ease-in-out infinite alternate`,
            transform: reducedMotion ? `rotate(${p.rot}deg)` : undefined,
          }}
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>
    );

    if (isCorner) cornerPieces.push(node);
    else fruitPieces.push(node);
  });

  const shadowCol = flavour.shadowDark ? 'rgba(40,15,0,.25)' : 'rgba(60,40,80,.22)';

  return (
    <section
      ref={ref}
      className={`slide ${className}`}
      id={`slide-${flavour.id}`}
      role="tabpanel"
      aria-label={flavour.name}
      aria-labelledby={`tab-${flavour.id}`}
      style={{
        background: flavour.backdrop,
        ...style,
      }}
    >
      <div
        className="frame"
        style={{
          width: `${fwPx}px`,
          height: `${fhPx}px`,
          left: `${fx}px`,
          top: `${fy}px`,
        }}
      >
        <div className="layer word-layer" aria-hidden="true">
          <div
            className="flavor-word"
            style={{
              ...wordStyle,
              color: flavour.ink,
            }}
          >
            {flavour.word}
          </div>
        </div>

        <div className="layer shadow-layer" aria-hidden="true">
          {SHDATA.map(([cx, cy, sw, sh], i) => (
            <div
              key={i}
              className="floor-shadow"
              style={{
                left: `${cx * u}px`,
                top: `${cy * u}px`,
                width: `${sw * u}px`,
                height: `${sh * u}px`,
                background: `radial-gradient(closest-side,${shadowCol},transparent)`,
                filter: `blur(${(4 * u).toFixed(2)}px)`,
              }}
            />
          ))}
        </div>

        <div
          className="layer stick-layer"
          role="img"
          aria-label={`${flavour.name} ice cream`}
        >
          <div
            className="piece-outer"
            style={{
              left: `${wrapperLeft}px`,
              top: `${wrapperTop}px`,
              width: `${wrapperW}px`,
              height: `${wrapperH}px`,
            }}
          >
            <div
              className="piece-inner"
              style={{
                width: `${wrapperW}px`,
                height: `${wrapperH}px`,
                overflow: 'visible',
                transform: `rotate(${WRAPPER_ANGLE}deg)`,
                transformOrigin: '50% 50%',
              }}
            >
              <img
                className="wrapper-img"
                src={flavour.wrapperImg}
                alt=""
                draggable={false}
              />
            </div>
          </div>
        </div>

        <div className="layer fruit-layer" aria-hidden="true">
          {fruitPieces}
        </div>

        <div className="layer corner-layer" aria-hidden="true">
          {cornerPieces}
        </div>
      </div>
    </section>
  );
});

export default Slide;
