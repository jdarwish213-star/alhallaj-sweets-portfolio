import { useEffect, useRef, useState } from "react";
import Categories from "./Categories";
import Products from "./Products";
import { groups } from "../data/products";

const ENTER_PRODUCTS_RATIO = 0.72;
const GROUP_DROP_RATIO = 0.58;
const DURATION = 0.95;
const RIGHT_THUMB_SIZE = 68;
const RIGHT_GAP = 14;

export default function Showcase() {
  const wrapRef = useRef(null);
  const imgRefs = useRef([]);
  const metrics = useRef([]);
  const statesRef = useRef(groups.map(() => "home"));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const isMobileView = () => window.innerWidth < 768;

    const transitionStyle = `transform ${DURATION}s cubic-bezier(0.22, 1, 0.36, 1), height ${DURATION}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease`;

    const computeRightStack = (remainingIndices, currentScrollY) => {
      const wr = wrap.getBoundingClientRect();
      const wrapTopDoc = wr.top + currentScrollY;
      const collectionEl = wrap.querySelector("#collection");
      const colRect = collectionEl ? collectionEl.getBoundingClientRect() : wr;

      const viewportTopInWrap = Math.max(
        colRect.top - wr.top + 24,
        currentScrollY - wrapTopDoc + 96
      );
      const viewportBottomInWrap = Math.min(
        colRect.bottom - wr.top - 120,
        currentScrollY - wrapTopDoc + window.innerHeight - 90
      );

      const totalStackHeight =
        remainingIndices.length * RIGHT_THUMB_SIZE +
        Math.max(0, remainingIndices.length - 1) * RIGHT_GAP;

      const availableHeight = Math.max(
        RIGHT_THUMB_SIZE,
        viewportBottomInWrap - viewportTopInWrap
      );
      const startY =
        viewportTopInWrap + Math.max(0, (availableHeight - totalStackHeight) / 2);

      const rightOffset = window.innerWidth < 640 ? 34 : 52;
      const x = wr.width - rightOffset;

      const positions = {};
      remainingIndices.forEach((groupIdx, stackPos) => {
        positions[groupIdx] = {
          x,
          y: startY + stackPos * (RIGHT_THUMB_SIZE + RIGHT_GAP),
          h: RIGHT_THUMB_SIZE,
        };
      });
      return positions;
    };

    const measure = () => {
      const wr = wrap.getBoundingClientRect();
      metrics.current = groups.map((g, i) => {
        const s = wrap.querySelector(`[data-src="${i}"]`)?.getBoundingClientRect();
        const d = wrap.querySelector(`[data-dst="${i}"]`)?.getBoundingClientRect();

        const sx = s ? s.left - wr.left + s.width / 2 : wr.width * 0.5;
        const sy = s ? s.top - wr.top - (g.lift || 0) : 0;
        const sh = s ? s.height * (g.scale || 1) : 80;

        const scale = g.scale || 1;
        const dh = d ? d.height * scale : 96;
        const dx = d ? d.left - wr.left + d.width / 2 : wr.width * 0.8;
        const dy = d ? d.top - wr.top - (d.height * (scale - 1)) / 2 : 0;

        return { sx, sy, sh, dx, dy, dh };
      });
    };

    const applyPositions = (animate = true) => {
      if (isMobileView()) return;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const remaining = groups
        .map((_, idx) => idx)
        .filter((idx) => statesRef.current[idx] === "right");

      const rightMap = computeRightStack(remaining, scrollY);

      metrics.current.forEach((m, i) => {
        const el = imgRefs.current[i];
        if (!el || !m) return;

        const st = statesRef.current[i];
        let targetX = m.sx;
        let targetY = m.sy;
        let targetH = m.sh;

        if (st === "right" && rightMap[i]) {
          targetX = rightMap[i].x;
          targetY = rightMap[i].y;
          targetH = rightMap[i].h;
        } else if (st === "card") {
          targetX = m.dx;
          targetY = m.dy;
          targetH = m.dh;
        }

        el.style.transition = animate ? transitionStyle : "none";
        el.style.height = `${targetH}px`;
        el.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translateX(-50%)`;
      });
    };

    const updateStatesFromScroll = (animate = true) => {
      if (isMobileView()) return;

      const collectionEl = wrap.querySelector("#collection");
      if (!collectionEl) return;

      const colRect = collectionEl.getBoundingClientRect();
      const enteredProducts = colRect.top < window.innerHeight * ENTER_PRODUCTS_RATIO;

      if (!enteredProducts) {
        statesRef.current = groups.map(() => "home");
        applyPositions(animate);
        return;
      }

      let highestDroppedIndex = -1;
      groups.forEach((g, i) => {
        const groupEl = document.getElementById(g.id);
        if (!groupEl) return;
        const gRect = groupEl.getBoundingClientRect();
        if (gRect.top < window.innerHeight * GROUP_DROP_RATIO) {
          highestDroppedIndex = i;
        }
      });

      statesRef.current = groups.map((_, i) =>
        i <= highestDroppedIndex ? "card" : "right"
      );

      applyPositions(animate);
    };

    const handleScroll = () => {
      if (isMobileView()) return;
      updateStatesFromScroll(true);
    };

    const handleResizeOrRemeasure = () => {
      if (isMobileView()) {
        setReady(true);
        return;
      }
      measure();
      updateStatesFromScroll(false);
      setReady(true);
    };

    handleResizeOrRemeasure();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResizeOrRemeasure);
    window.addEventListener("load", handleResizeOrRemeasure);

    const ro = new ResizeObserver(handleResizeOrRemeasure);
    ro.observe(wrap);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResizeOrRemeasure);
      window.removeEventListener("load", handleResizeOrRemeasure);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} dir="ltr" className="relative isolate bg-white">
      <Categories />
      <Products />

      <div className="pointer-events-none absolute inset-0 z-30 hidden md:block">
        {groups.map((g, i) => (
          <img
            key={g.id}
            ref={(el) => (imgRefs.current[i] = el)}
            src={g.image}
            alt=""
            style={{ opacity: ready ? 1 : 0 }}
            className="absolute left-0 top-0 w-auto max-w-none object-contain drop-shadow-[0_16px_16px_rgba(0,0,0,0.35)] will-change-transform"
          />
        ))}
      </div>
    </div>
  );
}