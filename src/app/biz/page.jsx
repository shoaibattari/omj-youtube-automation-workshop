import Registration from "./Registration";
import CreatomationCredit from "../components/CreatomationCredit";

export const metadata = { title: "Mom & Me AI Biz Camp | Okhai Memon Jamat" };

const wrap = "mx-auto w-[calc(100%-32px)] sm:w-[calc(100%-40px)] max-w-[1160px]";

const tiles = [
  ["Camp dates", "24 Dec – 3 Jan", "2026 – 2027", "before:bg-biz-brand"],
  ["Session time", "6:30 – 8:30 PM", "Pakistan time", "before:bg-biz-gold"],
  ["Camp format", "Online sessions", "+ One mega event", "before:bg-[#7c5cd6]"],
  ["Registration fee", "Rs 999 per child", "Rs 399 per mom or guardian", "before:bg-[#e8743b]"],
];

export default function BizPage() {
  return <main className="min-h-screen bg-biz-bg text-biz-ink font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-base leading-relaxed antialiased">
    <header className="sticky top-0 z-30 border-b border-biz-line bg-biz-bg/85 backdrop-blur-md backdrop-saturate-150">
      <div className={`${wrap} flex items-center gap-3 py-3 leading-tight`}>
        <img src="/biz/omj.webp" width="44" height="44" alt="" className="rounded-xl border border-biz-line bg-white" />
        <strong className="text-sm sm:text-[15px] font-bold tracking-tight">Okhai Memon Jamat<br/><small className="block text-[11px] sm:text-xs font-medium text-biz-muted">Social Welfare Committee</small></strong>
        <a href="#registration" className="ml-auto inline-flex items-center rounded-[10px] border border-biz-line-2 bg-white px-3 py-2 sm:px-4 text-[13px] sm:text-sm font-semibold no-underline transition hover:border-biz-brand hover:text-biz-brand hover:shadow-[0_4px_14px_-6px_rgba(189,0,102,.35)] focus-visible:outline-3 focus-visible:outline-biz-brand/35 focus-visible:outline-offset-2">Check status ↓</a>
      </div>
    </header>
    <div className={wrap}>
      <section className="grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] items-center gap-10 lg:gap-16 py-10 lg:pt-[72px] lg:pb-14">
        <div className="max-w-[600px] lg:max-w-none">
          <b className="inline-flex items-center rounded-full border border-biz-brand-line bg-biz-brand-soft px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-biz-brand">✦ ONLINE WINTER CAMP · AGES 8–16</b>
          <h1 className="mt-[22px] mb-3.5 text-[clamp(42px,6vw,74px)] font-extrabold leading-[1.02] tracking-[-0.04em]">Mom &amp; Me<br/><span className="text-biz-brand">AI Biz Camp</span></h1>
          <h2 className="mb-3.5 text-[clamp(20px,2.3vw,27px)] font-semibold leading-tight tracking-[-0.02em] text-biz-ink-2">Idea se business tak!</h2>
          <p className="mb-7 max-w-[46ch] text-base sm:text-[17px] text-biz-muted">Team up with Mom or a female guardian. Pick an idea, design a brand with AI and practise your first business pitch together.</p>
          <a href="#registration" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-biz-brand px-6 py-3.5 text-[15px] font-semibold text-white no-underline shadow-[0_10px_24px_-12px_rgba(189,0,102,.7)] transition hover:-translate-y-px hover:bg-biz-brand-dark focus-visible:outline-3 focus-visible:outline-biz-brand/35 focus-visible:outline-offset-2">Check your registration ↓</a>
        </div>
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none pb-[18px] pl-[18px] before:absolute before:inset-[18px_-14px_0_0] before:rounded-[28px] before:bg-gradient-to-br before:from-[#ffe3ee] before:to-[#fff1d6] before:content-['']">
          <img src="/biz/family.webp" alt="Mom and two kids exploring ideas on a laptop" className="relative z-[1] block w-full rounded-3xl border border-biz-line shadow-[0_30px_60px_-32px_rgba(31,19,32,.45)]"/>
          <img src="/biz/bot.webp" alt="" className="absolute bottom-[-4px] left-[-6px] z-[2] h-[68px] w-[68px] sm:h-[88px] sm:w-[88px] rounded-full border border-biz-line bg-white object-contain p-2.5 shadow-[0_14px_30px_-14px_rgba(31,19,32,.4)] motion-safe:animate-[biz-float_4s_ease-in-out_infinite]"/>
        </div>
      </section>
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Camp details">
        {tiles.map(([label, value, sub, accent]) => (
          <div key={label} className={`relative overflow-hidden rounded-2xl border border-biz-line bg-white px-4 pt-[18px] pb-4 sm:px-[22px] sm:pt-[22px] sm:pb-5 shadow-[0_1px_2px_rgba(31,19,32,.04)] before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:content-[''] ${accent}`}>
            <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-biz-muted">{label}</span>
            <strong className="mt-2 mb-0.5 block text-[17px] sm:text-xl font-bold tracking-[-0.02em]">{value}</strong>
            <small className="block text-[13px] sm:text-sm text-biz-muted">{sub}</small>
          </div>
        ))}
      </section>
      <div className="mt-6 flex justify-center"><p className="rounded-xl border border-[#f3dfae] bg-[#fff6e2] px-[18px] py-3 text-center text-[15px] font-medium text-[#6b4a00]">Register two or more siblings and Mom or a female guardian joins free.</p></div>
      <Registration/>
    </div>
    <footer className="mt-14 bg-[#050505] text-white">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-3 sm:py-4"><CreatomationCredit/></div>
    </footer>
  </main>;
}
