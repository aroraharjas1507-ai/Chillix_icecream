import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DUR, FACTORS, FLAVOURS, LKEYS, PIECES } from './data/flavours';
import { clamp, coverage, easeOutQuad } from './utils/metrics';
import Header from './components/Header';
import BottomControls from './components/BottomControls';
import Slide from './components/Slide';
import CollectionSection from './components/CollectionSection';
import CraftStorySection from './components/CraftStorySection';
import BoxBuilderSection from './components/BoxBuilderSection';
import SocialAndFooter from './components/SocialAndFooter';
import { CartDrawer, RegisterModal } from './components/Overlays';

function computeViewportLayout() {
  const vw = window.innerWidth;
  const vh = Math.max(window.innerHeight, 580);
  const isMobile = vw <= 820 || vh > vw;
  const u = Math.max(
    isMobile ? Math.min(vw / 640, (vh - 200) / 620) : Math.min(vw / 1440, vh / 900),
    0.001
  );
  const n = isMobile ? 1 : clamp(Math.min(vw / 1440, vh / 900), 0.5, 1.3);
  const fwPx = 1440 * u;
  const fhPx = 900 * u;
  const fx = vw / 2 - fwPx / 2;
  const fy = isMobile ? vh / 2 - fhPx / 2 + 8 : vh / 2 - fhPx / 2;
  const visW = isMobile ? Math.min(1440, vw / u) : 1440;
  return { vw, vh, isMobile, u, n, fwPx, fhPx, fx, fy, visW };
}

function getLayers(section) {
  if (!section) return [];
  return [
    section.querySelector('.word-layer'),
    section.querySelector('.shadow-layer'),
    section.querySelector('.stick-layer'),
    section.querySelector('.fruit-layer'),
    section.querySelector('.corner-layer'),
  ].filter(Boolean);
}

export default function App() {
  const [cur, setCur] = useState(0);
  const [targetIdx, setTargetIdx] = useState(0);
  const [incomingIdx, setIncomingIdx] = useState(null);
  const [animateUnderline, setAnimateUnderline] = useState(false);
  const [fontsTick, setFontsTick] = useState(0);
  const [vp, setVp] = useState(() => computeViewportLayout());
  const [scrolled, setScrolled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Storefront state
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [toast, setToast] = useState('');

  const curRef = useRef(0);
  const busyRef = useRef(false);
  const uRef = useRef(vp.u);
  const scrolledRef = useRef(false);
  const lastInteractRef = useRef(0);
  const inkTimerRef = useRef(null);
  const revealDoneRef = useRef(false);
  const swipeStartRef = useRef({ x: 0, y: 0 });
  const toastTimerRef = useRef(null);

  const slideRefs = useRef([]);
  const logoRef = useRef(null);
  const tabsWrapRef = useRef(null);
  const accountRef = useRef(null);
  const prevRef = useRef(null);
  const shopNowRef = useRef(null);
  const nextRef = useRef(null);

  const bobSheetRef = useRef(null);
  const lastBobURef = useRef(-1);

  const bobParams = useMemo(
    () =>
      FLAVOURS.map(() =>
        Array.from({ length: 7 }, () => ({
          dur: (3.2 + Math.random() * 1.8).toFixed(2),
          delay: (-(Math.random() * 4)).toFixed(2),
        }))
      ),
    []
  );

  const applyInk = useCallback((idx) => {
    const fl = FLAVOURS[idx];
    document.documentElement.style.setProperty('--ink', fl.ink);
    document.documentElement.style.setProperty('--shadow-col', fl.shadowCol);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2400);
  }, []);

  // Sync CSS root units and regenerate bob keyframes only when u changes
  useEffect(() => {
    uRef.current = vp.u;
    document.documentElement.style.setProperty('--u', `${vp.u}px`);
    document.documentElement.style.setProperty('--n', `${vp.n}px`);

    if (!bobSheetRef.current) {
      const style = document.createElement('style');
      document.head.appendChild(style);
      bobSheetRef.current = style.sheet;
    }

    const uR = Math.round(vp.u * 10000) / 10000;
    if (uR !== lastBobURef.current) {
      lastBobURef.current = uR;
      const sheet = bobSheetRef.current;
      while (sheet.cssRules.length) {
        try { sheet.deleteRule(0); } catch { break; }
      }
      FLAVOURS.forEach((fl, fi) => {
        PIECES[fl.id].forEach((p, si) => {
          const rule = `@keyframes bob_${fi}_${si} { from { transform: translateY(${(-7 * vp.u).toFixed(3)}px) rotate(${p.rot - 3}deg); } to { transform: translateY(${(7 * vp.u).toFixed(3)}px) rotate(${p.rot + 3}deg); } }`;
          try { sheet.insertRule(rule, sheet.cssRules.length); } catch { /* ignore */ }
        });
      });
    }
  }, [vp]);

  // Ink, reduced motion, resize, and scroll tracking
  useEffect(() => {
    applyInk(0);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const onResize = () => {
      setVp(computeViewportLayout());
      if (!busyRef.current) setAnimateUnderline(false);
    };
    const onScroll = () => {
      const nextScrolled = window.scrollY > window.innerHeight * 0.65;
      scrolledRef.current = nextScrolled;
      setScrolled(nextScrolled);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [applyInk]);

  // Scroll-triggered reveal animations for sections below the hero
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [reducedMotion]);

  // Opening sequence once fonts are ready (with 3 s failsafe)
  useEffect(() => {
    const runOpening = () => {
      if (revealDoneRef.current) return;
      revealDoneRef.current = true;
      setFontsTick((t) => t + 1);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const sec = slideRefs.current[0];
      const layers = getLayers(sec);
      const fwPx = 1440 * uRef.current;
      const easing = 'cubic-bezier(.22,.8,.3,1)';

      layers.forEach((l, i) => {
        l.style.transition = 'none';
        l.style.transform = `translateX(${FACTORS[LKEYS[i]] * fwPx}px)`;
      });
      sec?.getBoundingClientRect();
      layers.forEach((l) => {
        l.style.transition = `transform 900ms ${easing}`;
        l.style.transform = 'translateX(0)';
      });

      const uiItems = [
        { el: logoRef.current, delay: 250 },
        { el: tabsWrapRef.current, delay: 330 },
        { el: accountRef.current, delay: 410 },
        { el: prevRef.current, delay: 490 },
        { el: shopNowRef.current, delay: 570 },
        { el: nextRef.current, delay: 650 },
      ].filter((x) => x.el);

      uiItems.forEach(({ el, delay }) => {
        el.style.opacity = '0';
        el.style.translate = '0 14px';
        el.style.transition = 'none';
        setTimeout(() => {
          el.style.transition = `opacity 1000ms ${easing}, translate 1000ms ${easing}`;
          el.style.opacity = '1';
          el.style.translate = '0 0';
        }, delay);
      });

      setTimeout(() => {
        layers.forEach((l) => {
          l.style.transition = '';
          l.style.transform = '';
        });
        uiItems.forEach(({ el }) => {
          el.style.opacity = '';
          el.style.translate = '';
          el.style.transition = '';
        });
      }, 3000);
    };

    document.fonts.ready.then(runOpening);
    const failTimer = setTimeout(runOpening, 3000);
    return () => clearTimeout(failTimer);
  }, []);

  const markInteract = useCallback(() => {
    lastInteractRef.current = Date.now();
  }, []);

  const goTo = useCallback(
    (nextIdx, dir) => {
      if (busyRef.current || nextIdx === curRef.current) return;
      busyRef.current = true;

      const prevIdx = curRef.current;
      const prevSec = slideRefs.current[prevIdx];
      const nextSec = slideRefs.current[nextIdx];
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setTargetIdx(nextIdx);

      if (isReduced) {
        curRef.current = nextIdx;
        setCur(nextIdx);
        setIncomingIdx(null);
        setAnimateUnderline(false);
        applyInk(nextIdx);
        busyRef.current = false;
        return;
      }

      setIncomingIdx(nextIdx);
      setAnimateUnderline(true);

      clearTimeout(inkTimerRef.current);
      inkTimerRef.current = setTimeout(() => applyInk(nextIdx), DUR * 0.55);

      const t0 = performance.now();
      const tick = (now) => {
        const fwPx = 1440 * uRef.current;
        const t = Math.min((now - t0) / DUR, 1);
        const c = coverage(t);

        if (prevSec) {
          prevSec.style.clipPath =
            c <= 0
              ? ''
              : dir > 0
                ? `inset(0 ${(c * 100).toFixed(3)}% 0 0)`
                : `inset(0 0 0 ${(c * 100).toFixed(3)}%)`;

          const driftX = -dir * c * 0.14 * fwPx;
          getLayers(prevSec).forEach((l) => {
            l.style.transform = `translateX(${driftX}px)`;
          });
        }

        if (nextSec) {
          const k = easeOutQuad(clamp((t - 0.5) / 0.42, 0, 1));
          const nextLayers = getLayers(nextSec);
          LKEYS.forEach((key, i) => {
            if (nextLayers[i]) {
              nextLayers[i].style.transform = `translateX(${dir * (1 - k) * FACTORS[key] * fwPx}px)`;
            }
          });
        }

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          if (prevSec) {
            prevSec.style.clipPath = '';
            getLayers(prevSec).forEach((l) => { l.style.transform = ''; });
          }
          if (nextSec) {
            getLayers(nextSec).forEach((l) => { l.style.transform = ''; });
          }
          curRef.current = nextIdx;
          setCur(nextIdx);
          setIncomingIdx(null);
          busyRef.current = false;
        }
      };

      requestAnimationFrame(tick);
    },
    [applyInk]
  );

  // Autoplay (pauses when scrolled down or modal open) + keyboard + swipe
  useEffect(() => {
    const timer = setInterval(() => {
      if (
        document.hidden ||
        scrolledRef.current ||
        cartOpen ||
        registerOpen ||
        Date.now() - lastInteractRef.current < 6000 ||
        busyRef.current
      ) {
        return;
      }
      goTo((curRef.current + 1) % FLAVOURS.length, 1);
    }, 2600);

    const onKeyDown = (e) => {
      if (cartOpen || registerOpen) {
        if (e.key === 'Escape') {
          setCartOpen(false);
          setRegisterOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        if (busyRef.current) return;
        markInteract();
        goTo((curRef.current + 1) % FLAVOURS.length, 1);
      } else if (e.key === 'ArrowLeft') {
        if (busyRef.current) return;
        markInteract();
        goTo((curRef.current - 1 + FLAVOURS.length) % FLAVOURS.length, -1);
      }
    };

    const onPointerUp = (e) => {
      const dx = e.clientX - swipeStartRef.current.x;
      const dy = e.clientY - swipeStartRef.current.y;
      if (swipeStartRef.current.x !== 0 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (!busyRef.current) {
          markInteract();
          if (dx < 0) goTo((curRef.current + 1) % FLAVOURS.length, 1);
          else goTo((curRef.current - 1 + FLAVOURS.length) % FLAVOURS.length, -1);
        }
      }
      swipeStartRef.current = { x: 0, y: 0 };
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      clearInterval(timer);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [goTo, markInteract, cartOpen, registerOpen]);

  const jumpToSection = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion]
  );

  const selectHeroAndScrollTop = useCallback(
    (idx) => {
      markInteract();
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      if (idx !== curRef.current) {
        goTo(idx, idx > curRef.current ? 1 : -1);
      }
    },
    [goTo, markInteract, reducedMotion]
  );

  // Cart handlers
  const addSingleToCart = useCallback(
    (flavour) => {
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.key === flavour.id);
        if (idx >= 0) {
          return prev.map((it, k) => (k === idx ? { ...it, qty: it.qty + 1 } : it));
        }
        return [
          ...prev,
          {
            key: flavour.id,
            name: flavour.name,
            subtitle: 'Single Ice Cream Stick',
            price: flavour.price,
            qty: 1,
            img: flavour.wrapperImg,
            backdrop: flavour.backdrop,
          },
        ];
      });
      showToast(`Added ${flavour.name} to bag`);
    },
    [showToast]
  );

  const addCustomBoxToCart = useCallback(
    (slots, boxPrice) => {
      const summary = Object.entries(
        slots.reduce((acc, s) => {
          acc[s.tab] = (acc[s.tab] || 0) + 1;
          return acc;
        }, {})
      )
        .map(([tab, count]) => `${count}× ${tab}`)
        .join(', ');

      const boxKey = `box-${slots.map((s) => s.id).join('-')}`;
      setCartItems((prev) => {
        const idx = prev.findIndex((i) => i.key === boxKey);
        if (idx >= 0) {
          return prev.map((it, k) => (k === idx ? { ...it, qty: it.qty + 1 } : it));
        }
        return [
          ...prev,
          {
            key: boxKey,
            name: 'Custom Chillix 6-Pack',
            subtitle: summary,
            price: boxPrice,
            qty: 1,
            img: slots[0].wrapperImg,
            backdrop: slots[0].backdrop,
          },
        ];
      });
      showToast('Added Custom 6-Pack to bag');
      setCartOpen(true);
    },
    [showToast]
  );

  const updateCartKeyQty = useCallback((key, delta) => {
    setCartItems((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0)
    );
  }, []);

  const cartMap = useMemo(
    () =>
      cartItems.reduce((acc, it) => {
        if (!it.key.startsWith('box-')) acc[it.key] = it.qty;
        return acc;
      }, {}),
    [cartItems]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, it) => sum + it.qty, 0),
    [cartItems]
  );

  return (
    <div className="app-shell">
      <div id="ui" className={scrolled ? 'is-scrolled' : ''}>
        <Header
          targetIdx={targetIdx}
          isMobile={vp.isMobile}
          reducedMotion={reducedMotion}
          animateUnderline={animateUnderline}
          scrolled={scrolled}
          cartCount={cartCount}
          onSelectTab={(fi) => {
            if (busyRef.current || fi === curRef.current) return;
            markInteract();
            goTo(fi, fi > curRef.current ? 1 : -1);
          }}
          onOpenCart={() => setCartOpen(true)}
          onOpenRegister={() => setRegisterOpen(true)}
          onJumpSection={jumpToSection}
          logoRef={logoRef}
          tabsWrapRef={tabsWrapRef}
          accountRef={accountRef}
        />
      </div>

      <main>
        {/* ── Section 1: Iconic Full-Viewport Flavour Slider ── */}
        <section
          id="hero-stage"
          role="region"
          aria-label="Chillix ice cream flavour slider"
          onPointerDown={(e) => {
            swipeStartRef.current = { x: e.clientX, y: e.clientY };
          }}
        >
          <div id="stage">
            {FLAVOURS.map((fl, fi) => {
              const isActive = fi === cur;
              const isIncoming = fi === incomingIdx;
              const cls = isActive ? 's-active' : isIncoming ? 's-incoming' : '';
              return (
                <Slide
                  key={fl.id}
                  ref={(el) => { slideRefs.current[fi] = el; }}
                  flavour={fl}
                  fi={fi}
                  layout={vp}
                  bobParams={bobParams[fi]}
                  reducedMotion={reducedMotion}
                  fontsTick={fontsTick}
                  className={cls}
                  style={{
                    display: isActive || isIncoming ? 'block' : 'none',
                    zIndex: isActive ? 2 : isIncoming ? 1 : undefined,
                  }}
                />
              );
            })}
          </div>

          <BottomControls
            activeFlavour={FLAVOURS[targetIdx]}
            curIdx={targetIdx}
            totalCount={FLAVOURS.length}
            onPrev={() => {
              if (busyRef.current) return;
              markInteract();
              goTo((curRef.current - 1 + FLAVOURS.length) % FLAVOURS.length, -1);
            }}
            onNext={() => {
              if (busyRef.current) return;
              markInteract();
              goTo((curRef.current + 1) % FLAVOURS.length, 1);
            }}
            onShopNow={() => jumpToSection('collection')}
            onQuickAdd={addSingleToCart}
            shopNowRef={shopNowRef}
            prevRef={prevRef}
            nextRef={nextRef}
          />
        </section>

        {/* ── Section 2 & 3: Marquee + Six Signatures Collection ── */}
        <CollectionSection
          activeIdx={targetIdx}
          cartMap={cartMap}
          onAddToCart={addSingleToCart}
          onUpdateQty={updateCartKeyQty}
          onSelectHeroFlavour={selectHeroAndScrollTop}
        />

        {/* ── Section 4: Craftsmanship & Anatomy Storytelling ── */}
        <CraftStorySection
          activeIdx={targetIdx}
          onSelectFlavour={(idx) => {
            if (idx !== curRef.current) {
              markInteract();
              goTo(idx, idx > curRef.current ? 1 : -1);
            }
          }}
        />

        {/* ── Section 5: Interactive 6-Pack Box Builder ── */}
        <BoxBuilderSection onAddCustomBox={addCustomBoxToCart} />

        {/* ── Section 6 & 7: Reviews, Cold-Chain Banner & Footer ── */}
        <SocialAndFooter
          onSelectHeroFlavour={selectHeroAndScrollTop}
          onJumpSection={jumpToSection}
          onOpenRegister={() => setRegisterOpen(true)}
        />
      </main>

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateItemQty={updateCartKeyQty}
        onClearCart={() => setCartItems([])}
      />

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
