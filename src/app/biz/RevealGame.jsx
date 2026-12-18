"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { CAMP, INFO, SOON } from "./campData";
import { CampLink, ShareLink } from "./CampLinks";
import Outline from "./Outline";
import { burst, confetti, speak } from "./fx";
import { saveClues, useClues } from "./useClues";
import * as ui from "./ui";

const card = "rounded-[15px] border border-[#f1c477] bg-[#fff8ea] p-[15px] leading-[1.48] motion-safe:animate-[biz-pop_.25s_ease-out_both]";
const textButton = "min-h-11 cursor-pointer py-[5px] font-bold text-camp-pink-dark underline underline-offset-4";

const Big = ({ children }) => (
  <strong className="mb-[7px] block font-camp-heading text-[2.05rem] font-bold leading-none text-[#c40068]">{children}</strong>
);
const Row = ({ label, children }) => (
  <div className="flex justify-between gap-2.5 border-b border-[#f0dcc0] pb-[5px]">
    <dt>{label}</dt>
    <dd className="text-right font-bold">{children}</dd>
  </div>
);

const CLUES = [
  {
    id: "date", c: "229,0,125", icon: "📅", title: "Camp Dates", hint: "Scratch karo", scratch: true,
    result: <><Big>{INFO.dates}</Big><p>Dates save kar lo!</p></>,
  },
  {
    id: "time", c: "255,149,0", icon: "⭐", title: "Session Time", hint: "Star tap karo",
    result: <><Big>{INFO.time}</Big><p>Pakistan time.</p></>,
  },
  {
    id: "venue", c: "178,98,255", icon: "🎟️", title: "Where We Meet", hint: "Ticket tap karo",
    result: <><Big>{INFO.venue}</Big><p>Ghar baithe join karo.</p></>,
  },
  {
    id: "fee", c: "255,91,79", icon: "🎁", title: "Camp Fees", hint: "Gift kholo",
    result: (
      <>
        <dl className="grid gap-[5px]">
          <Row label="Har bacha">{INFO.childFee}</Row>
          <Row label="Mom / female guardian">{INFO.guardianFee}</Row>
        </dl>
        <p className="mt-[7px] font-bold">{INFO.offer}</p>
      </>
    ),
  },
  {
    id: "classes", c: "255,63,159", icon: "✋", title: "Class Count", hint: "High five do",
    result: (
      <>
        <Big>{CAMP.classCount ? `${CAMP.classCount} classes` : "Schedule jald aa raha hai"}</Big>
        {CAMP.classDays && <p><strong>{CAMP.classDays}</strong>, {CAMP.venue}.</p>}
        <p className="mt-[7px]">Mom aur bacha, dono saath mein seekhenge.</p>
      </>
    ),
  },
  {
    id: "outline", c: "255,190,45", icon: "💡", title: "Course Outline", hint: "Bulb on karo",
    result: (
      <>
        <Big>Idea se business tak!</Big>
        <p>Mom aur bacha ek team ban kar AI aur entrepreneurship explore karenge.</p>
        <Outline />
        <p className="mt-2.5 text-[.84rem] text-camp-muted">Full course outline jald announce hoga.</p>
      </>
    ),
  },
];

function Scratch({ onDone }) {
  const canvasRef = useRef(null);
  const barRef = useRef(null);
  const game = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const g = cv.getContext("2d", { willReadFrequently: true });
    cv.width = 400;
    cv.height = 146;
    const fill = g.createLinearGradient(0, 0, 400, 146);
    fill.addColorStop(0, "#e5007d");
    fill.addColorStop(1, "#ff9500");
    g.fillStyle = fill;
    g.fillRect(0, 0, 400, 146);
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.font = "700 22px system-ui";
    g.fillText("✦  SCRATCH KARO  ✦", 200, 80);
    g.globalCompositeOperation = "destination-out";
    g.lineWidth = 46;
    g.lineCap = "round";
    game.current = { g, pointer: null, last: null, nextCheck: 0, nextSpark: 0, done: false };
  }, []);

  const rub = (e, force) => {
    const s = game.current;
    if (!s || s.done || s.pointer !== e.pointerId) return;
    const b = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - b.left) * 400) / b.width;
    const y = ((e.clientY - b.top) * 146) / b.height;
    s.g.beginPath();
    s.g.moveTo(s.last?.x ?? x, s.last?.y ?? y);
    s.g.lineTo(x + 0.03, y);
    s.g.stroke();
    s.last = { x, y };
    const now = performance.now();
    if (now > s.nextSpark) {
      s.nextSpark = now + 110;
      confetti(e.clientX, e.clientY, 14, 0.55);
    }
    if (!force && now < s.nextCheck) return;
    s.nextCheck = now + 60;
    const d = s.g.getImageData(0, 0, 400, 146).data;
    let clear = 0;
    let total = 0;
    for (let k = 3; k < d.length; k += 164) {
      total++;
      if (d[k] < 128) clear++;
    }
    const p = clear / total;
    barRef.current.value = Math.min(100, (p / 0.25) * 100);
    if (p >= 0.25) {
      s.done = true;
      onDone();
    }
  };

  return (
    <>
      <div className="relative isolate grid min-h-[146px] place-items-center overflow-hidden rounded-[13px] border-2 border-dashed border-[#ff7ab8] bg-[#ffde9c] p-[18px] text-center text-[#321427]">
        <strong className="font-camp-heading text-[clamp(1.45rem,4vw,2.15rem)] font-bold leading-none">{INFO.dates}</strong>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 size-full cursor-crosshair touch-none"
          onPointerDown={(e) => {
            const s = game.current;
            if (s.pointer !== null) return;
            s.pointer = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
            rub(e, true);
          }}
          onPointerMove={(e) => rub(e)}
          onPointerUp={(e) => rub(e, true)}
          onLostPointerCapture={() => {
            game.current.pointer = null;
            game.current.last = null;
          }}
        />
      </div>
      <progress ref={barRef} className="biz-progress mt-2.5 mb-[3px] h-2" max="100" value="0" aria-label="Scratch progress" />
      <button type="button" className={textButton} onClick={onDone}>Ya yahan tap karke dekho</button>
    </>
  );
}

export default function RevealGame() {
  const saved = useClues();
  const open = CLUES.filter((c) => saved.includes(c.id)).map((c) => c.id);
  const n = open.length;
  const done = n === CLUES.length;

  const [view, setView] = useState(null); // clue id | "finale" | "replay" | null
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const clue = CLUES.find((c) => c.id === view);
  const solved = Boolean(clue && open.includes(clue.id));

  useEffect(() => {
    const replay = () => setView("replay");
    addEventListener("biz:replay", replay);
    return () => removeEventListener("biz:replay", replay);
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!view) return;
    if (!dlg.open) {
      dlg.showModal();
      burst(dlg, 10);
    }
    dlg.scrollTop = 0;
    titleRef.current?.focus({ preventScroll: true });
  }, [view, solved]);

  const close = () => dialogRef.current.close();

  const unlock = () => {
    if (solved) return;
    saveClues([...open, clue.id]);
    confetti();
    burst(dialogRef.current, 18);
    const left = CLUES.length - n - 1;
    speak(left ? `Shabash! Sirf ${left} clue baqi ✨` : "Mubarak! Ab register karo 🏆", 4500);
  };

  const goTo = (id) => {
    close();
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    confetti(innerWidth * 0.2, innerHeight * 0.8, 160, 1.25);
    confetti(innerWidth * 0.8, innerHeight * 0.8, 160, 1.25);
  };

  const showFinale = () => {
    setView("finale");
    confetti(innerWidth / 2, innerHeight * 0.65, 220, 1.2);
  };

  // Always offer ONE obvious next step
  const i = CLUES.indexOf(clue);
  const next = clue && [...CLUES.slice(i + 1), ...CLUES.slice(0, i)].find((c) => !open.includes(c.id));

  let head = { icon: "🏆", title: "One Mega Event", label: "Finale unlocked ✓" };
  if (clue) {
    const prompt = clue.scratch ? "Scratch karo!" : "Bas ek tap!";
    head = { icon: clue.icon, title: clue.title, label: solved ? "Clue khul gaya ✓" : prompt };
  } else if (view === "replay") {
    head = { icon: "↻", title: "Dobara khelna hai?", label: "Mom & Me" };
  }

  return (
    <>
      <section id="reveal-board" tabIndex={-1} aria-labelledby="board-title" className="scroll-mt-[86px] pt-[58px] outline-none">
        <div data-sr="" className="mb-[13px] flex flex-col items-stretch justify-between gap-3 min-[690px]:mb-[19px] min-[690px]:flex-row min-[690px]:items-end min-[690px]:gap-5">
          <div>
            <h2 id="board-title" className={`${ui.title} tracking-[-.015em]`}>The Reveal Board<span className={ui.gradText}>.</span></h2>
            <p className="mt-2 text-[.94rem] leading-normal text-camp-muted">Koi bhi card choose karo. Bas ek tap!</p>
          </div>
          <div className="rounded-2xl border border-white bg-white px-[13px] py-2.5 shadow-[0_16px_36px_#b5436f1f] min-[690px]:flex-[0_0_222px]">
            <div className="flex items-center justify-between gap-2 text-[.77rem]">
              <strong>Clues unlocked</strong>
              <output aria-live="polite" className="font-bold tabular-nums text-camp-pink-dark">{n} / {CLUES.length}</output>
            </div>
            <progress className="biz-progress mt-2 mb-1 h-1.5" max={CLUES.length} value={n} aria-label="Clues unlocked" />
            <div className="flex justify-between text-[.89rem] leading-none" aria-hidden="true">
              {CLUES.map((c, k) => (
                <span key={c.id} className={`transition duration-400 ${k < n ? "scale-130 text-[#f08a00] [text-shadow:0_0_10px_#ffb02088]" : "text-[#cfa8ba]"}`}>★</span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[11px] [perspective:1200px] min-[690px]:grid-cols-3 min-[690px]:gap-3 min-[940px]:gap-[17px]">
          {CLUES.map((c, k) => {
            const opened = open.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                aria-haspopup="dialog"
                data-sr=""
                data-tilt="12"
                data-opened={opened}
                style={{ "--c": c.c }}
                onClick={() => setView(c.id)}
                className="biz-mission relative flex min-h-[104px] w-full cursor-pointer items-center gap-[7px] overflow-hidden rounded-[22px] border px-2.5 py-3 text-left text-camp-ink min-[690px]:min-h-32 min-[690px]:gap-[9px] min-[690px]:p-2.5 min-[940px]:gap-3.5 min-[940px]:px-[15px] min-[940px]:py-3.5"
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${k * -0.9}s` }}
                  className="biz-mission-icon grid h-[34px] flex-[0_0_31px] -rotate-5 place-items-center rounded-lg border border-white/25 text-[1.04rem] min-[690px]:h-[45px] min-[690px]:flex-[0_0_45px] min-[690px]:rounded-xl min-[690px]:text-xl min-[940px]:h-[57px] min-[940px]:flex-[0_0_57px] min-[940px]:rounded-[15px] min-[940px]:text-[1.62rem]"
                >
                  {c.icon}
                </span>
                <span className="grid min-w-0 flex-auto gap-1">
                  <span className="font-camp-heading text-[clamp(1.25rem,4.6vw,1.55rem)] font-bold leading-[.95] min-[940px]:text-[1.76rem]">{c.title}</span>
                  <span className="text-[.68rem] font-bold leading-[1.3] text-camp-muted min-[690px]:text-xs min-[940px]:text-[.79rem]">{opened ? "Khul gaya! Dobara dekho" : c.hint}</span>
                </span>
                <span aria-hidden="true" className="biz-mission-arrow grid size-[19px] flex-none place-items-center rounded-full border text-xs max-[355px]:hidden min-[690px]:size-[23px] min-[690px]:text-[.9rem] min-[940px]:size-7 min-[940px]:text-[1.05rem]">
                  {opened ? "✓" : "↗"}
                </span>
              </button>
            );
          })}
        </div>
        <noscript><p className="text-camp-muted">Game khelne ke liye JavaScript on karein.</p></noscript>

        <div data-sr="" className="mt-[17px] flex flex-wrap items-center gap-[11px] rounded-[18px] border border-white bg-[linear-gradient(110deg,#ffe0ef,#fffaf6_48%,#ffe8c9)] p-3.5 shadow-[0_20px_42px_#b5436f22] min-[690px]:mt-[23px] min-[690px]:flex-nowrap min-[690px]:gap-[19px] min-[690px]:px-[21px] min-[690px]:py-[19px]">
          <div aria-hidden="true" className="grid h-[42px] flex-[0_0_40px] place-items-center rounded-[11px] border border-white/25 bg-[radial-gradient(circle_at_30%_25%,#fff8,#e5007d99_45%,#52092f)] text-[1.4rem] motion-safe:animate-[biz-bob_3.5s_ease-in-out_infinite] min-[690px]:h-[57px] min-[690px]:flex-[0_0_57px] min-[690px]:rounded-[17px] min-[690px]:text-[1.8rem]">🏆</div>
          <div className="flex-[1_1_calc(100%-51px)] min-[690px]:flex-auto">
            <h3 className="font-camp-heading text-[1.8rem] font-bold leading-[.95] tracking-[-.015em] min-[690px]:text-[2.2rem]">One Mega Event</h3>
            <p className="mt-[5px] text-[.8rem] leading-[1.45] text-camp-muted min-[690px]:text-[.88rem]">
              {done ? "Kya baat hai, Team Mom & Me! Surprise ready hai." : "Sab 6 clues kholo aur trophy jeeto."}
            </p>
          </div>
          <button type="button" disabled={!done} onClick={showFinale} className={`${ui.btn} ${ui.yellow} flex-[1_0_100%] min-[690px]:flex-none`}>
            {done ? "Trophy kholo ✦" : `${CLUES.length - n} clue baqi`}
          </button>
        </div>
      </section>

      {done && (
        <section id="camp-pass" aria-labelledby="pass-title" className={ui.sec}>
          <div className={`${ui.panel} mx-auto max-w-[860px] p-[clamp(20px,4vw,36px)] text-center`}>
            <h2 id="pass-title" className="font-camp-heading text-[clamp(2.5rem,5vw,3.6rem)] font-bold leading-[.95]">★ Your Camp Pass</h2>
            <p className="mt-2.5 mb-[22px] text-camp-muted">Saare clues khul gaye! Ye rahi aapki camp ki details.</p>
            <dl className="grid grid-cols-1 gap-2.5 text-left min-[420px]:grid-cols-2 min-[690px]:grid-cols-3">
              {[
                ["Camp dates", INFO.dates], ["Session time", INFO.time], ["Where", INFO.venue],
                ["Per child", INFO.childFee], ["Mom / female guardian", INFO.guardianFee], ["Class count", INFO.classes],
              ].map(([k, v]) => (
                <div key={k} className={ui.fact}><dt className={ui.factLabel}>{k}</dt><dd className={ui.factValue}>{v}</dd></div>
              ))}
            </dl>
            <p className={ui.offer}>{INFO.offer}</p>
            <div className="mt-[22px] grid gap-3.5 min-[690px]:grid-cols-2">
              <CampLink to="register" className={`${ui.btnCta} ${ui.pink} ${ui.throb}`}>Register Now →</CampLink>
              <ShareLink className={`${ui.btnCta} ${ui.green}`}>Share on WhatsApp ↗</ShareLink>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
        onClose={() => setView(null)}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const b = e.currentTarget.getBoundingClientRect();
          if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close();
        }}
        className="m-auto max-h-[calc(100dvh-28px)] w-[min(500px,calc(100%-28px))] overflow-auto overscroll-contain rounded-3xl border border-[#ffb5d8] bg-[linear-gradient(155deg,#fff0f8,#fff_50%,#fff3e3)] p-0 text-camp-ink shadow-[0_26px_70px_#6b163b40] backdrop:bg-[#5c1a3a66] motion-safe:open:animate-[biz-dialog-in_.55s_cubic-bezier(.2,.9,.25,1.15)]"
      >
        {view && (
          <div className="relative p-[clamp(17px,5vw,29px)]">
            <button type="button" onClick={close} aria-label="Band karo" className="absolute top-2.5 right-2.5 grid size-11 cursor-pointer place-items-center rounded-full border border-[#efcbd8] bg-white text-[1.6rem]">×</button>
            <div className="mb-3.5 flex items-center gap-[13px] pr-[35px]">
              <span aria-hidden="true" className="grid h-[57px] flex-[0_0_57px] -rotate-5 place-items-center rounded-[15px] border border-[#5b3d51] bg-[linear-gradient(145deg,#ffe08a,#ff9f2e)] text-[1.62rem] text-[#321427] shadow-[2px_2px_#76596a]">{head.icon}</span>
              <div>
                <div className="mb-1 text-[.76rem] font-bold text-camp-pink-dark">{head.label}</div>
                <h2 ref={titleRef} id="dialog-title" tabIndex={-1} className="font-camp-heading text-[clamp(2.2rem,6.4vw,3.15rem)] font-bold leading-[.9] outline-none">{head.title}</h2>
              </div>
            </div>

            {clue && !solved && clue.scratch && <Scratch onDone={unlock} />}

            {clue && !solved && !clue.scratch && (
              <button type="button" onClick={unlock} className="grid min-h-[178px] w-full cursor-pointer place-items-center gap-2 rounded-[20px] border-2 border-[#ff9f2e] bg-[radial-gradient(circle_at_50%_30%,#ffd5ea,#fff3e0)] p-3 font-camp-heading text-[1.55rem] font-bold leading-[1.1] shadow-[0_7px_#e88419,0_16px_34px_#e5007d25] transition hover:scale-[1.025] active:scale-96">
                <span aria-hidden="true" className="text-[5.2rem] leading-none motion-safe:animate-[biz-hop_1.5s_ease-in-out_infinite]">{clue.icon}</span>
                {clue.hint}
              </button>
            )}

            {clue && solved && (
              <>
                <div className={card}>{clue.result}</div>
                <div className="mt-[15px] flex justify-center gap-[7px]" aria-hidden="true">
                  {CLUES.map((c) => (
                    <i key={c.id} className={`size-[11px] rounded-full ${open.includes(c.id) ? "bg-[linear-gradient(135deg,#e5007d,#ffb020)] shadow-[0_0_12px_#ff5aab]" : "bg-[#f0dbe4]"}`} />
                  ))}
                </div>
                <button type="button" onClick={() => (next ? setView(next.id) : showFinale())} className={`${ui.btnDialog} ${next ? ui.pink : ui.yellow} mt-[17px]`}>
                  {next ? `Agla clue: ${next.icon} ${next.title} →` : "🏆 Trophy kholo →"}
                </button>
              </>
            )}

            {view === "finale" && (
              <>
                <div className={card}>
                  <Big>You did it, Team Mom &amp; Me!</Big>
                  <dl className="grid gap-[5px]">
                    <Row label="Date">{CAMP.finale.date || SOON}</Row>
                    <Row label="Time">{CAMP.finale.time || SOON}</Row>
                    <Row label="Venue">{CAMP.finale.venue || SOON}</Row>
                  </dl>
                </div>
                <button type="button" onClick={() => goTo("camp-pass")} className={`${ui.btnDialog} ${ui.yellow} mt-[17px]`}>Apna Camp Pass dekho →</button>
              </>
            )}

            {view === "replay" && (
              <>
                <p className="mb-3 leading-[1.45] text-camp-muted">Start over karne se is device par clues dobara lock ho jayenge, taake doosra teammate khel sake.</p>
                <div className="mt-[17px] grid gap-3">
                  <button type="button" onClick={close} className={`${ui.btnDialog} ${ui.plain}`}>Nahi, clues rehne do</button>
                  <button
                    type="button"
                    onClick={() => {
                      saveClues([]);
                      goTo("reveal-board");
                      toast.success("Game dobara shuru! 🎉");
                    }}
                    className={`${ui.btnDialog} ${ui.yellow}`}
                  >
                    Haan, start over
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
