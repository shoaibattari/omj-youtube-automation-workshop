"use client";

import { useEffect, useRef } from "react";
import { isCalm, speak } from "./fx";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// The robot on the right edge: shows scroll progress and can be dragged like a scrollbar
export default function RobotScroller() {
  const railRef = useRef(null);
  const botRef = useRef(null);
  const fillRef = useRef(null);
  const sayRef = useRef(null);
  const smokeRef = useRef(null);

  useEffect(() => {
    const rail = railRef.current;
    const bot = botRef.current;
    const fill = fillRef.current;
    const say = sayRef.current;
    const cv = smokeRef.current;
    const ctx = cv.getContext("2d");
    const root = document.documentElement;
    const calm = isCalm();
    const ac = new AbortController();
    const { signal } = ac;
    let puffs = [];
    let running = false;
    let lastY = scrollY;
    let ticking = false;
    let travel = 0;
    let grab = null;
    let sayTimer;
    let tiltTimer;

    /* ---- speech bubble ---- */
    addEventListener("biz:say", (e) => {
      say.textContent = e.detail.text;
      say.dataset.on = "true";
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => { say.dataset.on = "false"; }, e.detail.ms);
    }, { signal });
    const hello = setTimeout(() => speak("Salam! Mujhe drag karo ya scroll karo 👋", 4200), 1400);

    /* ---- smoke trail ---- */
    const sprites = ["229,0,125", "255,135,0"].map((rgb) => {
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      const g = c.getContext("2d");
      const k = g.createRadialGradient(48, 48, 0, 48, 48, 48);
      k.addColorStop(0, `rgba(${rgb},.75)`);
      k.addColorStop(0.5, `rgba(${rgb},.28)`);
      k.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = k;
      g.fillRect(0, 0, 96, 96);
      return c;
    });
    // Only resize when really needed (mobile URL bar fires resize while scrolling)
    const sizeCanvas = () => {
      if (cv.width === innerWidth && cv.height >= innerHeight) return;
      cv.width = innerWidth;
      cv.height = innerHeight;
    };
    const animateSmoke = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      puffs = puffs.filter((q) => (q.life -= 0.016) > 0);
      for (const q of puffs) {
        q.x += q.vx;
        q.y += q.vy;
        q.r += 0.8;
        ctx.globalAlpha = Math.min(1, q.life * 0.8);
        ctx.drawImage(sprites[q.c], q.x - q.r, q.y - q.r, q.r * 2, q.r * 2);
      }
      if (puffs.length && !signal.aborted) requestAnimationFrame(animateSmoke);
      else running = false;
    };
    const emit = (n, dir) => {
      if (calm) return;
      const b = bot.getBoundingClientRect();
      for (let i = 0; i < n && puffs.length < 120; i++) {
        puffs.push({
          x: b.left + b.width / 2 + (Math.random() - 0.5) * 26,
          y: b.top + b.height * (dir > 0 ? 0.25 : 0.8),
          vx: -0.3 - Math.random() * 1.2,
          vy: -dir * (0.5 + Math.random() * 1.4),
          r: 14 + Math.random() * 18,
          life: 0.7 + Math.random() * 0.5,
          c: Math.random() < 0.5 ? 0 : 1,
        });
      }
      if (!running) {
        running = true;
        requestAnimationFrame(animateSmoke);
      }
    };

    /* ---- follow the page scroll ---- */
    const sync = () => {
      const max = root.scrollHeight - innerHeight;
      const was = rail.hidden;
      rail.hidden = max < 40;
      if (!travel || was !== rail.hidden) travel = rail.clientHeight - bot.offsetHeight;
      const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
      bot.style.transform = `translate3d(0,${(p * travel).toFixed(1)}px,0)`;
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
    };
    addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { ticking = false; sync(); });
      }
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (!dy) return;
      bot.style.setProperty("--tilt", `${clamp(dy * 0.5, -18, 18)}deg`);
      clearTimeout(tiltTimer);
      tiltTimer = setTimeout(() => bot.style.setProperty("--tilt", "0deg"), 160);
      emit(Math.min(5, 1 + Math.abs(dy) / 18), Math.sign(dy));
    }, { passive: true, signal });
    addEventListener("resize", () => { sizeCanvas(); travel = 0; sync(); }, { signal });
    const ro = new ResizeObserver(sync);
    ro.observe(document.body);
    sizeCanvas();
    sync();

    /* ---- drag and keyboard ---- */
    bot.addEventListener("pointerdown", (e) => {
      bot.setPointerCapture(e.pointerId);
      grab = e.clientY - bot.getBoundingClientRect().top;
      root.style.scrollBehavior = "auto";
    }, { signal });
    bot.addEventListener("pointermove", (e) => {
      if (grab === null) return;
      const b = rail.getBoundingClientRect();
      const p = clamp((e.clientY - grab - b.top) / (b.height - bot.offsetHeight), 0, 1);
      scrollTo(0, p * (root.scrollHeight - innerHeight));
    }, { signal });
    const drop = () => {
      grab = null;
      root.style.scrollBehavior = "";
    };
    bot.addEventListener("pointerup", drop, { signal });
    bot.addEventListener("pointercancel", drop, { signal });
    bot.addEventListener("keydown", (e) => {
      const step = {
        ArrowDown: 120, ArrowUp: -120, PageDown: innerHeight * 0.8, PageUp: -innerHeight * 0.8, Home: -1e6, End: 1e6,
      }[e.key];
      if (!step) return;
      e.preventDefault();
      scrollBy(0, step);
    }, { signal });

    return () => {
      ac.abort();
      ro.disconnect();
      [hello, sayTimer, tiltTimer].forEach(clearTimeout);
      drop();
    };
  }, []);

  return (
    <>
      <canvas ref={smokeRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[29] size-full" />
      <div ref={railRef} className="pointer-events-none fixed top-[78px] right-0 bottom-5 z-30 w-11 min-[690px]:top-[92px] min-[690px]:right-1.5 min-[690px]:w-[62px]">
        <div className="absolute inset-y-0 right-1 w-[3px] rounded-full bg-[#e5007d17] min-[690px]:right-[29px] min-[690px]:w-1" />
        <div ref={fillRef} style={{ transform: "scaleY(0)" }} className="absolute inset-y-0 right-1 w-[3px] origin-top rounded-full bg-[linear-gradient(#e5007d,#ff9500)] min-[690px]:right-[29px] min-[690px]:w-1" />
        <div
          ref={botRef}
          role="button"
          tabIndex={0}
          aria-label="Robot scroller. Drag, or use the arrow keys, to scroll the page."
          className="pointer-events-auto absolute top-0 left-0 h-[66px] w-11 cursor-grab touch-none rounded-[30px] select-none active:cursor-grabbing min-[690px]:h-[92px] min-[690px]:w-[62px]"
        >
          <div
            ref={sayRef}
            data-on="false"
            aria-live="polite"
            className="pointer-events-none absolute top-0.5 right-12 w-max max-w-[165px] translate-x-2.5 scale-92 rounded-[16px_16px_4px_16px] border border-[#ffc4de] bg-white px-[13px] py-[9px] text-[.78rem] leading-[1.35] font-bold text-[#35102a] opacity-0 shadow-[0_10px_26px_#b5436f33] transition duration-300 data-[on=true]:translate-x-0 data-[on=true]:scale-100 data-[on=true]:opacity-100 min-[690px]:top-3 min-[690px]:right-[68px] min-[690px]:max-w-[190px]"
          />
          <img
            src="/biz/bot.webp"
            alt=""
            draggable={false}
            className="pointer-events-none relative z-[2] mx-auto block h-[66px] w-auto max-w-none [rotate:var(--tilt,0deg)] drop-shadow-[0_7px_8px_#6b163b55] transition-[rotate] duration-200 motion-safe:animate-[biz-float_3s_ease-in-out_infinite] min-[690px]:h-[92px]"
          />
        </div>
      </div>
    </>
  );
}
