"use client";

import { useEffect, useRef } from "react";
import { burst, isCalm, speak } from "./fx";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}";
const FRAGMENT = `precision mediump float;
uniform vec2 r, m; uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*15731.7);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;
  for(int i=0;i<3;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r, p=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);
  p*=.85; p+=m*.18;
  vec2 q=vec2(fbm(p+t*.09),fbm(p+vec2(5.2,1.3)-t*.075));
  float f=fbm(p+2.2*q+vec2(t*.045,-t*.11));
  float d=smoothstep(.24,.78,f);
  float edge=mix(.62,1.,smoothstep(.05,.5,abs(uv.x-.5)));
  vec3 col=mix(vec3(.95,.02,.48),vec3(1.,.50,.03),smoothstep(.22,.78,uv.x+(q.y-.5)*.7));
  vec3 o=mix(vec3(1.,.973,.953),mix(vec3(1.),col,.78),d*edge*.58);
  gl_FragColor=vec4(o,1);
}`;

// Pink + orange smoke background. Without WebGL the CSS gradient stays visible.
function startSmoke(canvas, signal) {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const shader = (type, src) => {
    const x = gl.createShader(type);
    gl.shaderSource(x, src);
    gl.compileShader(x);
    return x;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const [ur, um, ut] = ["r", "m", "t"].map((k) => gl.getUniformLocation(program, k));
  let mx = 0;
  let my = 0;
  let last = -1e3;

  const draw = (now) => {
    const w = Math.round(canvas.clientWidth * 0.22);
    const h = Math.round(canvas.clientHeight * 0.22);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(ur, w, h);
    gl.uniform2f(um, mx, my);
    gl.uniform1f(ut, now / 1000 + 20);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  if (isCalm()) {
    draw(0);
    addEventListener("resize", () => draw(0), { signal });
    return;
  }
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = 0.5 - e.clientY / innerHeight;
  }, { passive: true, signal });
  const loop = (now) => {
    if (signal.aborted) return;
    // 30fps, paused while a game dialog is open
    if (now - last > 33 && !document.querySelector("dialog[open]")) {
      last = now;
      draw(now);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// 3D tilt: data-tilt is the max angle; data-tilt-target marks a child that moves instead
function startTilt(signal) {
  if (isCalm() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll("[data-tilt]").forEach((area) => {
    const target = area.querySelector("[data-tilt-target]") || area;
    const max = Number(area.dataset.tilt);
    let ev = null;
    let queued = false;
    const apply = () => {
      queued = false;
      if (!ev) return;
      const b = area.getBoundingClientRect();
      const x = (ev.clientX - b.left) / b.width;
      const y = (ev.clientY - b.top) / b.height;
      target.style.setProperty("--rx", `${((0.5 - y) * max).toFixed(1)}deg`);
      target.style.setProperty("--ry", `${((x - 0.5) * max).toFixed(1)}deg`);
      target.style.setProperty("--mx", `${(x * 100).toFixed(0)}%`);
      target.style.setProperty("--my", `${(y * 100).toFixed(0)}%`);
    };
    area.addEventListener("pointermove", (e) => {
      ev = e;
      if (!queued) {
        queued = true;
        requestAnimationFrame(apply);
      }
    }, { passive: true, signal });
    area.addEventListener("pointerleave", () => {
      ev = null;
      target.style.setProperty("--rx", "0deg");
      target.style.setProperty("--ry", "0deg");
    }, { signal });
  });
}

// Fade [data-sr] blocks in while scrolling
function startReveal(signal) {
  if (isCalm() || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return;
    x.target.dataset.sr = "in";
    io.unobserve(x.target);
  }), { threshold: 0.04 });
  document.querySelectorAll("[data-sr]").forEach((el) => {
    if (el.dataset.sr === "in") return;
    el.dataset.sr = "wait";
    io.observe(el);
  });
  signal.addEventListener("abort", () => io.disconnect());
}

export default function Effects() {
  const smokeRef = useRef(null);

  useEffect(() => {
    const ac = new AbortController();
    startSmoke(smokeRef.current, ac.signal);
    startTilt(ac.signal);
    startReveal(ac.signal);
    return () => ac.abort();
  }, []);

  return (
    <>
      <canvas
        ref={smokeRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full bg-[radial-gradient(70%_55%_at_0%_10%,#ffc0df,transparent_70%),radial-gradient(65%_55%_at_100%_80%,#ffd2a1,transparent_70%)]"
      />
      <div id="biz-party" popover="manual" aria-hidden="true" className="pointer-events-none fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0">
        <canvas className="block size-full" />
      </div>
    </>
  );
}

export function HeroBot() {
  const jump = (e) => {
    if (!isCalm()) {
      e.currentTarget.firstElementChild.animate(
        [{ rotate: "0deg" }, { rotate: "-10deg" }, { rotate: "9deg" }, { rotate: "-4deg" }, { rotate: "0deg" }],
        { duration: 750, easing: "ease-in-out" }
      );
    }
    burst(document.body, 16);
    document.getElementById("reveal-board").scrollIntoView();
    speak("Chalo, clues dhoondte hain! 🚀");
  };

  return (
    <button
      type="button"
      aria-label="Game par jao"
      onClick={jump}
      className="absolute right-[-13px] bottom-[-45px] z-[4] w-28 cursor-pointer [transform:translateZ(110px)] motion-safe:animate-[biz-float_4s_ease-in-out_infinite] min-[690px]:right-[-18px] min-[690px]:bottom-[-62px] min-[690px]:w-[clamp(125px,13vw,178px)] min-[940px]:right-[-42px] min-[940px]:bottom-[-78px]"
    >
      <img src="/biz/bot.webp" alt="" className="block h-auto w-full origin-[50%_90%] drop-shadow-[0_14px_14px_#6b163b45]" />
    </button>
  );
}
