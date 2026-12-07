import { COV } from '../data/flavours';

export function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function easeOutQuad(x) {
  return 1 - (1 - x) * (1 - x);
}

export function clamp(x, lo, hi) {
  return Math.max(lo, Math.min(hi, x));
}

export function coverage(t) {
  for (let i = 1; i < COV.length; i++) {
    if (t <= COV[i][0]) {
      const k = smoothstep(COV[i - 1][0], COV[i][0], t);
      return COV[i - 1][1] + (COV[i][1] - COV[i - 1][1]) * k;
    }
  }
  return 1;
}

const _cv = typeof document !== 'undefined' ? document.createElement('canvas') : null;
const _cx = _cv ? _cv.getContext('2d') : null;

export function inkWidth(word, size, tight) {
  if (!_cx) return word.length * size * 0.6;
  _cx.font = `700 ${size}px Poppins,system-ui,sans-serif`;
  if ('letterSpacing' in _cx) {
    _cx.letterSpacing = tight ? `${(-0.035 * size).toFixed(2)}px` : '0px';
  }
  const m = _cx.measureText(word);
  if ('letterSpacing' in _cx) _cx.letterSpacing = '0px';
  return (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || m.width);
}

export function computeWordMetrics(word, u, isMobile, visW) {
  const CAP = 0.698;
  const capLine = 403.5;
  let F = 445;
  let ls = '0.005em';
  const thresh = isMobile ? visW * 0.92 : 1330;
  const targetMax = isMobile ? visW * 0.92 : 1400;

  if (inkWidth(word, 445, false) > thresh) {
    ls = '-0.035em';
    const iW = inkWidth(word, 100, true);
    F = Math.min(445, targetMax / (iW / 100));
  }

  const baseline = capLine + (CAP * F) / 2;
  return {
    fontSize: `${F * u}px`,
    letterSpacing: ls,
    top: `${(baseline - 0.85 * F) * u}px`,
  };
}
