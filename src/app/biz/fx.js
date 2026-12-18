// Browser-only visual helpers for /biz. Call them from event handlers or effects.
export const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const COLORS = ["#e5007d", "#ff5eac", "#ff9500", "#ffcd54", "#ffffff", "#b262ff"];
let bits = [];
let raf = 0;

// Confetti lives in a popover so it can be drawn above an open dialog
export function confetti(x = innerWidth / 2, y = innerHeight * 0.55, n = 130, power = 1) {
  const party = document.getElementById("biz-party");
  if (!party || isCalm()) return;
  const canvas = party.firstElementChild;
  const ctx = canvas.getContext("2d");
  if (party.showPopover) {
    try {
      if (party.matches(":popover-open")) party.hidePopover();
      party.showPopover();
    } catch {}
  }
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  for (let i = 0; i < n && bits.length < 600; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.5;
    const v = (5 + Math.random() * 11) * power;
    bits.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      s: 6 + Math.random() * 7, c: COLORS[i % COLORS.length], life: 1, round: Math.random() < 0.25,
    });
  }
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits = bits.filter((b) => (b.life -= 0.009) > 0 && b.y < canvas.height + 30);
    for (const b of bits) {
      b.vy += 0.28; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.globalAlpha = Math.min(1, b.life * 2.5);
      ctx.fillStyle = b.c;
      if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.s / 2, 0, 7); ctx.fill(); }
      else ctx.fillRect(-b.s / 2, -b.s * 0.3, b.s, b.s * 0.6 * Math.abs(Math.cos(b.r * 2)) + 2);
      ctx.restore();
    }
    if (bits.length && canvas.isConnected) raf = requestAnimationFrame(tick);
    else {
      raf = 0;
      bits = [];
      try { party.hidePopover?.(); } catch {}
    }
  };
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(tick);
}

export function confettiFrom(el) {
  const b = el.getBoundingClientRect();
  confetti(b.left + b.width / 2, b.top, 70, 0.8);
}

// Pink/orange smoke puff from the middle of the screen
export function burst(host = document.body, count = 14) {
  if (isCalm()) return;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:60";
  host.append(layer);
  for (let i = 0; i < count; i++) {
    const el = document.createElement("i");
    const size = 70 + Math.random() * 110;
    el.style.cssText = `position:absolute;border-radius:50%;left:50%;top:50%;width:${size}px;height:${size}px;margin:-${size / 2}px;background:radial-gradient(circle,${i % 2 ? "rgba(255,149,0,.75)" : "rgba(229,0,125,.7)"},transparent 68%)`;
    layer.append(el);
    const a = (i / count) * Math.PI * 2;
    const d = 160 + Math.random() * 230;
    el.animate(
      [
        { opacity: 0.85, transform: "translate(0,0) scale(.3)" },
        { opacity: 0, transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 60}px) scale(2.1)` },
      ],
      { duration: 1000 + Math.random() * 600, easing: "cubic-bezier(.15,.7,.3,1)", fill: "forwards" }
    );
  }
  setTimeout(() => layer.remove(), 1700);
}

// Makes the robot scroller say something (see RobotScroller.jsx)
export const speak = (text, ms = 2800) =>
  dispatchEvent(new CustomEvent("biz:say", { detail: { text, ms } }));
