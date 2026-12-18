import Link from "next/link";
import { Barlow_Condensed, Caveat, DM_Sans } from "next/font/google";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { CAMP, INFO } from "./campData";
import { CampLink, ReplayButton, ShareLink } from "./CampLinks";
import Effects, { HeroBot } from "./Effects";
import Outline from "./Outline";
import RevealGame from "./RevealGame";
import RobotScroller from "./RobotScroller";
import * as ui from "./ui";

const heading = Barlow_Condensed({ weight: "700", subsets: ["latin"], variable: "--font-barlow" });
const body = DM_Sans({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-dm-sans" });
const hand = Caveat({ weight: "700", subsets: ["latin"], variable: "--font-caveat" });

const description = "Okhai Memon Jamat presents Mom & Me AI Biz Camp. Idea se business tak!";

export const metadata = {
  title: "Mom & Me AI Biz Camp",
  description,
  openGraph: {
    type: "website",
    url: "/biz",
    title: "Mom & Me AI Biz Camp",
    description: "Khelo, clues kholo aur register karo. Idea se business tak!",
    images: ["/biz/family.webp"],
  },
  twitter: { card: "summary_large_image", title: "Mom & Me AI Biz Camp", description, images: ["/biz/family.webp"] },
};

export const viewport = { themeColor: "#fff8f3" };

const pill =
  "inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-[.65rem] text-[.74rem] font-bold no-underline transition min-[690px]:gap-2 min-[690px]:px-[.86rem] min-[690px]:text-[.82rem]";
const ghost = "border border-camp-line bg-white hover:bg-[#ffe3ee]";
const handText = "font-camp-hand font-bold text-[#d35b00]";
const tickerText = "Idea se business tak \u00a0✦\u00a0 Mom & Me \u00a0✦\u00a0 AI Biz Camp \u00a0✦\u00a0 Khelo, seekho, banao \u00a0✦\u00a0\u00a0";

const steps = [
  ["Khelo", "Koi bhi card tap karo.", "#ff82bd", "#e5007d", "#69023a"],
  ["Clues kholo", "Har card mein camp ki ek detail hai.", "#ffc16c", "#ff7a18", "#7b2b00"],
  ["Register karo", "End mein flyer aur Register Now button.", "#ff82bd", "#e5007d", "#69023a"],
];
const trainerChips = ["🤖 AI Expert", "🎬 YouTube Automation Trainer", "🎤 Motivational Speaker", "🎓 Hazaron students trained"];
const earning = [
  ["🤖", "AI skills seekho", "AI tools ka asaan, practical istemal"],
  ["💻", "Online earning ke raaste", "Idea se le kar kaam shuru karne tak"],
  ["🙌", "Mom aur bacha, ek team", "Saath seekho, saath aage barho"],
];
const flyerFacts = [
  ["📅 Dates", INFO.dates],
  ["⏰ Time", INFO.time],
  ["📍 Kahan", INFO.venue],
  ["👧 Kis ke liye", INFO.ages],
  ["🎒 Bachay ki fee", INFO.childFee],
  ["💗 Mom ki fee", INFO.guardianFee],
  ["📚 Classes", INFO.classes],
  ["🏆 Mega Event", INFO.finale],
];
const thanks = [
  ["Mr. Aziz Ahmed Abdul Karim Kath", "President, The Okhai Memon Jamat"],
  ["Muhammad Arif Tayyab Suriya", "Hon. General Secretary, OMJ"],
  ["Shahid Adam Kath", "Chairman, Social Welfare Committee & Joint Secretary, OMJ"],
  ["Mr. Irfan Nisar Gaba", "Vice Chairman, Social Welfare Committee"],
];

export default function BizPage() {
  return (
    <div className={`biz-home ${heading.variable} ${body.variable} ${hand.variable} relative isolate overflow-x-clip bg-[#fff8f3] font-camp-body text-base leading-[1.3] text-camp-ink`}>
      <Effects />
      <a href="#reveal-board" className="fixed top-3 left-4 z-40 -translate-y-[200%] bg-white px-4 py-3 focus:translate-y-0">Game par jao</a>

      <header className="sticky top-0 z-20 border-b border-camp-line bg-[#fffaf7f2]">
        <div className={`${ui.shell} flex min-h-[65px] items-center justify-between gap-2 min-[690px]:min-h-[76px] min-[690px]:gap-3`}>
          <div className="flex min-w-0 items-center gap-2 min-[690px]:gap-2.5">
            <img src="/biz/omj.webp" width="44" height="44" alt="" className="size-[37px] flex-none rounded-full bg-white shadow-[0_0_0_2px_#ff5aab55,0_6px_18px_#e5007d33] min-[690px]:size-11" />
            <div>
              <strong className="block text-[.82rem] leading-tight tracking-[-.02em] min-[690px]:text-base">Okhai Memon Jamat</strong>
              <span className="mt-px block text-[.72rem] text-camp-muted">presents</span>
            </div>
          </div>
          <nav className="flex flex-none items-center gap-1.5 min-[690px]:gap-[9px]">
            <a href="#reveal-board" className={`${pill} ${ghost} max-[690px]:hidden`}><span aria-hidden="true" className="text-camp-pink">✦</span> Reveal game</a>
            <Link href="/biz/status" className={`${pill} ${ghost}`}>Check Status</Link>
            <CampLink to="register" className={`${pill} bg-[linear-gradient(100deg,#e5007d,#ff9500)] text-white shadow-[0_6px_24px_#e5007d88] hover:bg-[linear-gradient(100deg,#f31d91,#ffa51f)]`}>
              <span aria-hidden="true" className="max-[690px]:hidden">✦</span> Register Now
            </CampLink>
          </nav>
        </div>
      </header>

      <main className={ui.shell}>
        {/* Hero */}
        <section data-tilt="11" aria-labelledby="camp-title" className={`${ui.panel} relative mt-3.5 grid grid-cols-1 items-center gap-[22px] px-[21px] pt-[21px] pb-[25px] min-[690px]:mt-[26px] min-[690px]:min-h-[500px] min-[690px]:grid-cols-[1.05fr_1fr] min-[690px]:gap-[30px] min-[690px]:p-[35px] min-[940px]:min-h-[560px] min-[940px]:px-[49px] min-[940px]:py-[42px]`}>
          <div className="biz-rise relative z-[2]">
            <p className="mb-[9px] flex items-center gap-[.45rem] text-[.69rem] font-bold tracking-[.14em] text-[#b84f00] min-[690px]:mb-3 min-[690px]:gap-[.65rem] min-[690px]:text-[.78rem]"><span aria-hidden="true" className="text-[1.12rem]">✦</span> THE WINTER CAMP REVEAL</p>
            <h1 id="camp-title" className="font-camp-heading text-[clamp(3.45rem,13.5vw,6.5rem)] leading-[.83] font-bold tracking-[-.026em] [text-shadow:0_1px_#f3c5d9,0_2px_#ecaecb,0_3px_#e498bd,0_4px_#dc82af,0_12px_24px_#b5436f40] min-[690px]:text-[clamp(4.35rem,9.2vw,5.55rem)] min-[940px]:text-[clamp(4.55rem,8.2vw,7rem)]">
              Mom &amp; Me<br />
              <span className="text-camp-pink [text-shadow:0_1px_#ffb0d5,0_2px_#ff98c8,0_3px_#ff80bb,0_4px_#f768ab,0_12px_28px_#e5007d40]">AI Biz Camp</span>
            </h1>
            <p className={`${handText} mt-1.5 mb-1 table -rotate-3 text-[clamp(2.25rem,7.8vw,3.15rem)] leading-[1.1] min-[690px]:text-[clamp(2.15rem,3.5vw,3.25rem)]`}>Idea se business tak!</p>
            <p className="mt-3 mb-[13px] max-w-[360px] text-[.93rem] leading-[1.55] text-camp-muted min-[690px]:mt-[15px] min-[690px]:mb-[19px] min-[690px]:text-base">Mom, meri teammate banogi? Saath mein khelo, 6 clues kholo aur dekho camp mein kya surprise hai! Mom aur bacha ek team ban kar AI skills seekhein aur online kamai ka rasta banayein.</p>
            <div className="flex flex-wrap gap-[11px]">
              <a href="#reveal-board" className={`${ui.btn} ${ui.pink} min-w-[178px] max-[420px]:w-full`}>Game shuru karo <span aria-hidden="true" className="text-[1.14rem]">↘</span></a>
              <CampLink to="register" className={`${ui.btn} ${ui.plain} max-[420px]:w-full`}>Register Now</CampLink>
            </div>
            <p className="mt-[13px] text-xs leading-normal text-camp-muted min-[690px]:mt-4 min-[690px]:text-[.82rem]">8–16 saal ke bachon aur unki Mom ya female guardian ke liye</p>
          </div>

          <div className="relative mx-[7px] mt-1 mb-5 grid min-w-0 items-center [perspective:1100px] min-[690px]:my-2">
            <div data-tilt-target="" className="biz-tilt relative w-full transition-transform duration-500 [transform-style:preserve-3d]">
              <div className="relative h-[clamp(221px,63vw,330px)] w-full rotate-[2.5deg] overflow-hidden rounded-[18px] border-4 border-[#fffdf9] bg-[#ec427e] shadow-[5px_6px_#b62a6e,9px_11px_#ff9f38,0_25px_45px_#6b163b33] min-[690px]:h-[328px] min-[690px]:rounded-[26px] min-[690px]:border-[6px] min-[690px]:shadow-[9px_10px_#b62a6e,16px_18px_#ff9f38,0_35px_70px_#6b163b40] min-[940px]:h-[clamp(318px,31vw,395px)]">
                <img src="/biz/family.webp" width="1100" height="1023" fetchPriority="high" alt="Mom aur do bachay laptop par saath mein kaam karte hue" className="block size-full object-cover object-[center_46%]" />
              </div>
              <span aria-hidden="true" className="pointer-events-none absolute top-[8%] left-[-15px] text-[2.6rem] leading-none text-[#ffcf62] drop-shadow-[2px_3px_#9d255c] motion-safe:animate-[biz-twinkle_3.2s_ease-in-out_infinite] min-[690px]:left-[-24px] min-[690px]:text-[3.8rem]">✦</span>
              <span aria-hidden="true" className="pointer-events-none absolute right-[-20px] bottom-[15%] text-[2.2rem] leading-none text-[#fff3e4] motion-safe:animate-[biz-twinkle_4s_-1.5s_ease-in-out_infinite] min-[690px]:right-[-27px] min-[690px]:text-[3.2rem]">✧</span>
              <span aria-hidden="true" className="absolute top-[-11px] right-[-10px] z-[3] rounded-[24%_19%_22%_17%] border-2 border-[#2d1a2a] bg-[#ffcb4c] px-3 pt-[11px] pb-3 text-center font-camp-hand text-[1.45rem] leading-[.78] font-bold text-[#2d1a2a] shadow-[3px_4px_#43182f] [transform:translateZ(70px)_rotate(11deg)] motion-safe:animate-[biz-bob_4.6s_ease-in-out_infinite] min-[690px]:top-[-16px] min-[690px]:right-[-25px] min-[690px]:text-[1.65rem] min-[940px]:text-[2rem]">Team<br />Mom &amp; Me!</span>
              <div className="absolute bottom-[9px] left-[-10px] z-[3] max-w-[58%] rounded-md border-2 border-[#2d1a2a] bg-[#fffdf9] px-[9px] py-1.5 text-[.71rem] font-bold text-[#2d1a2a] shadow-[3px_4px_#2d1a2a] [transform:translateZ(55px)_rotate(-6deg)] motion-safe:animate-[biz-bob_5.4s_-2s_ease-in-out_infinite] min-[690px]:bottom-3 min-[690px]:left-[-20px] min-[690px]:max-w-none min-[690px]:px-[15px] min-[690px]:py-2 min-[690px]:text-[.84rem]"><span aria-hidden="true" className="pr-[3px] text-[#9e164f]">★</span> 6 clues. 1 big surprise.</div>
              <HeroBot />
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="-mx-[15px] mt-[38px] mb-2 -rotate-[1.6deg] overflow-hidden bg-[linear-gradient(90deg,#e5007d,#ff5b4f,#ff9500)] shadow-[0_12px_40px_#e5007d55] min-[690px]:-mx-10 min-[690px]:mt-[54px]">
          <div className="flex w-max motion-safe:animate-[biz-ticker_32s_linear_infinite]">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="py-[13px] font-camp-heading text-[1.2rem] leading-none font-bold tracking-[.08em] whitespace-nowrap text-white uppercase min-[690px]:text-[1.5rem]">{tickerText}</span>
            ))}
          </div>
        </div>

        {/* 3 steps */}
        <section aria-labelledby="how-title" className="pt-[42px]">
          <h2 id="how-title" className={`${ui.title} mb-[22px] text-center`}>Bas <span className={ui.gradText}>3 steps</span></h2>
          <div className="grid gap-[17px] min-[690px]:grid-cols-3">
            {steps.map(([name, text, light, mid, dark], k) => (
              <div key={name} data-sr="" className="rounded-[22px] border border-white bg-white p-[18px] shadow-[0_16px_36px_#b5436f1f]">
                <b
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(circle at 30% 25%,#fff 0,${light} 16%,${mid} 55%,${dark})`,
                    boxShadow: `0 12px 25px ${mid}77,inset -6px -8px 14px #0004`,
                    animationDelay: `${k * -1.3}s`,
                  }}
                  className="grid size-12 place-items-center rounded-full font-camp-heading text-[1.6rem] leading-none font-bold text-white motion-safe:animate-[biz-bob_4s_ease-in-out_infinite]"
                >
                  {k + 1}
                </b>
                <h3 className="mt-3 mb-[7px] font-camp-heading text-[1.75rem] leading-none font-bold">{name}</h3>
                <p className="text-[.9rem] leading-normal text-camp-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reveal board, camp pass and game dialog */}
        <RevealGame />

        {/* Trainer */}
        <section aria-labelledby="trainer-title" className={ui.sec}>
          <h2 id="trainer-title" className={`${ui.title} mb-6 text-center`}>Milo apni <span className={ui.gradText}>Trainer</span> se</h2>
          <div data-sr="" className={`${ui.panel} mx-auto grid max-w-[980px] items-center gap-7 px-5 py-6 text-center min-[820px]:grid-cols-[.8fr_1.2fr] min-[820px]:gap-11 min-[820px]:p-[34px] min-[820px]:text-left`}>
            <div className="relative mx-auto w-full max-w-[270px] before:absolute before:-inset-[7px] before:rounded-[999px_999px_30px_30px] before:bg-[conic-gradient(#e5007d,#ff9500,#ffcd54,#e5007d)] before:shadow-[0_0_55px_#e5007d88] before:content-[''] min-[820px]:max-w-[330px]">
              <img src="/biz/trainer.webp" alt="Camp trainer Saba Vayani, orange hijab aur pink suit mein" className="relative block aspect-[4/5] w-full rounded-[999px_999px_24px_24px] object-cover object-[50%_4%]" />
              <img src="/biz/trainer-badge.webp" width="300" height="300" alt="Saba Vayani logo: Artificial Intelligence Trainer, YouTube Automation, Motivational Speaker" className="absolute right-[-10px] bottom-[-16px] z-[2] aspect-square h-auto w-[33%] object-contain drop-shadow-[0_10px_12px_#6b163b55] motion-safe:animate-[biz-bob_4.4s_ease-in-out_infinite] min-[820px]:right-[-18px] min-[820px]:w-[36%]" />
            </div>
            <div>
              <p className={ui.eyebrow}>✦ CAMP TRAINER</p>
              <h3 className="font-camp-heading text-[clamp(2.3rem,4.6vw,3.5rem)] leading-none font-bold">{CAMP.trainer.name}</h3>
              <p className="mt-1.5 text-[1.02rem] font-bold text-camp-pink-dark">{CAMP.trainer.role}</p>
              <p className={`${handText} my-2.5 text-[2.1rem] leading-[1.1]`}>Har step par aapke saath</p>
              <p className="mb-5 leading-[1.65] text-camp-muted">{CAMP.trainer.bio}</p>
              <ul className="flex list-none flex-wrap justify-center gap-[9px] min-[820px]:justify-start">
                {trainerChips.map((t) => (
                  <li key={t} className="rounded-full border border-[#f2d3df] bg-white px-3.5 py-2.5 text-[.88rem] font-bold">{t}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap justify-center gap-[11px] min-[820px]:justify-start">
                <p className={`${handText} basis-full text-[1.7rem] leading-[1.1]`}>Trainer se connect karo aur follow karo 👇</p>
                <a href={CAMP.trainer.facebook} target="_blank" rel="noopener" aria-label="Saba Vayani on Facebook" className={`${ui.btn} border-transparent bg-[linear-gradient(100deg,#1877f2,#0c5bd0)] text-white shadow-[0_5px_#0a3f94,0_12px_26px_#1877f245]`}><FaFacebook className="size-5" /> Facebook</a>
                <a href={CAMP.trainer.instagram} target="_blank" rel="noopener" aria-label="Saba Vayani on Instagram" className={`${ui.btn} border-transparent bg-[linear-gradient(100deg,#f58529,#dd2a7b_55%,#8134af)] text-white shadow-[0_5px_#7a1d56,0_12px_26px_#dd2a7b45]`}><FaInstagram className="size-5" /> Instagram</a>
              </div>
            </div>
          </div>
        </section>

        {/* Earning team */}
        <section aria-labelledby="earn-title" className={ui.sec}>
          <div className="mx-auto grid max-w-[980px] items-center gap-[22px] rounded-[30px] border border-white bg-[linear-gradient(135deg,#fff,#ffeaf4_55%,#fff0da)] p-[clamp(24px,4vw,42px)] text-center shadow-[0_28px_65px_#b5436f26] min-[820px]:grid-cols-[1.05fr_.95fr] min-[820px]:gap-[34px] min-[820px]:text-left">
            <div>
              <p className={ui.eyebrow}>✦ SKILL SE KAMAI TAK</p>
              <h2 id="earn-title" className="font-camp-heading text-[clamp(2.3rem,5vw,3.6rem)] leading-[.95] font-bold">Mom + Bacha<br /><span className="text-camp-pink [text-shadow:0_3px_#ffc0de,0_12px_26px_#e5007d30]">Ek Earning Team!</span></h2>
              <p className="mt-3.5 leading-[1.65] text-camp-muted">Is camp mein Mom aur bacha saath mil kar AI skills seekhenge, aur dekhenge ke online kamai ke naye raaste kaise ban sakte hain. Ghar baithe, apni speed se, ek dusre ke saath.</p>
            </div>
            <ul className="grid list-none gap-[11px] text-left">
              {earning.map(([icon, name, text]) => (
                <li key={name} className="flex items-center gap-3.5 rounded-[18px] border border-camp-edge bg-white px-4 py-3.5 leading-[1.35] font-bold shadow-[0_10px_24px_#b5436f14]">
                  <b aria-hidden="true" className="grid size-[46px] flex-none place-items-center rounded-[14px] bg-[linear-gradient(145deg,#ffe3f0,#ffe9c9)] text-[1.5rem] shadow-[0_6px_14px_#e5007d22]">{icon}</b>
                  <span>{name}<small className="mt-[3px] block text-[.86rem] font-normal text-camp-muted">{text}</small></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Register */}
        <section id="register" aria-labelledby="join-title" className={ui.sec}>
          <div data-sr="" className={`${ui.panel} grid items-center gap-7 px-5 py-6 min-[820px]:grid-cols-[1.1fr_.9fr] min-[820px]:gap-10 min-[820px]:px-[42px] min-[820px]:py-[34px]`}>
            <div className="relative mt-[18px] mr-6 mb-[18px] ml-2 [perspective:1000px] min-[820px]:mt-3 min-[820px]:mr-[34px] min-[820px]:mb-5 min-[820px]:ml-0">
              <img src="/biz/family.webp" width="1100" height="1023" loading="lazy" alt="Mom aur bachay laptop par enjoy karte hue, robot high five deta hua" className="block aspect-[1100/1023] w-full rounded-[28px] border-[5px] border-white object-cover shadow-[10px_12px_#f062a6,18px_22px_#ffb15c,0_28px_55px_#6b163b33] motion-safe:animate-[biz-sway_7s_ease-in-out_infinite]" />
              <span aria-hidden="true" className="absolute top-[18%] left-[-12px] text-[2.7rem] drop-shadow-[0_7px_8px_#6b163b33] motion-safe:animate-[biz-bob_3.4s_-1s_ease-in-out_infinite] min-[820px]:left-[-18px]">💻</span>
              <span aria-hidden="true" className="absolute top-[-20px] right-[-10px] rounded-[22px_22px_22px_5px] border border-[#ffc4de] bg-white px-[17px] py-3 font-camp-hand text-[1.4rem] leading-none font-bold text-[#35102a] shadow-[0_10px_24px_#6b163b2b] motion-safe:animate-[biz-bob_4s_ease-in-out_infinite] min-[820px]:right-[-18px] min-[820px]:text-[1.7rem]">High five, Mom!</span>
              <span aria-hidden="true" className="absolute right-[23%] bottom-[38%] text-[clamp(2.6rem,6vw,4.2rem)] motion-safe:animate-[biz-clap_2.8s_ease-in-out_infinite]">🙌</span>
              <img src="/biz/bot.webp" alt="" loading="lazy" className="absolute right-[-24px] bottom-[-30px] w-[38%] origin-[50%_95%] drop-shadow-[0_14px_14px_#6b163b45] motion-safe:animate-[biz-five_2.8s_ease-in-out_infinite] min-[820px]:right-[-42px]" />
            </div>
            <div>
              <h2 id="join-title" className="font-camp-heading text-[clamp(2.8rem,6vw,4.6rem)] leading-[.9] font-bold">Seat book karo<span className="block text-camp-pink [text-shadow:0_4px_#ffc0de,0_12px_28px_#e5007d33]">Register Now!</span></h2>
              <p className="my-4 text-[1.02rem] leading-[1.6] text-camp-muted">Is winter, Mom ke saath laptop kholo, AI se kuch naya banao aur apna pehla business idea ready karo.</p>
              <ul className="mb-6 grid list-none gap-[9px] font-bold">
                <li>💻 Ghar baithe, online</li>
                <li>🤖 AI ke saath hands-on fun</li>
                <li>🙌 Mom aur bacha, saath saath</li>
              </ul>
              <CampLink to="register" className={`${ui.btnCta} ${ui.pink} ${ui.throb} max-[820px]:w-full`}>Register Now →</CampLink>
            </div>
          </div>
        </section>

        {/* Flyer */}
        <section id="flyer" aria-labelledby="flyer-title" className={ui.sec}>
          <h2 id="flyer-title" className={`${ui.title} mb-6 text-center`}>Sab kuch <span className={ui.gradText}>ek jagah</span></h2>
          <div data-sr="" className="mx-auto max-w-[720px] rounded-[34px] bg-[conic-gradient(#e5007d,#ff9500,#ffcd54,#e5007d)] p-1 shadow-[0_30px_70px_#b5436f33]">
            <article className="overflow-hidden rounded-[30px] bg-[linear-gradient(170deg,#fff,#fff6fa_55%,#fff4e5)]">
              <img src="/biz/flyer.webp" width="960" height="788" loading="lazy" alt="Okhai Memon Jamat. Mothers, is winter bachon ke saath kuch khaas ho jaye?" className="block h-auto w-full" />
              <div className="px-[clamp(16px,4vw,32px)] pt-2 pb-8 text-center">
                <h3 className="mt-3.5 font-camp-heading text-[clamp(3rem,8vw,5rem)] leading-[.88] font-bold">Mom &amp; Me <span className="text-camp-pink">AI Biz Camp</span></h3>
                <p className={`${handText} mt-2 mb-5 text-[clamp(2rem,5vw,2.8rem)] leading-[1.1]`}>Idea se business tak!</p>
                <dl className="grid gap-2.5 text-left min-[420px]:grid-cols-2">
                  {flyerFacts.map(([k, v]) => (
                    <div key={k} className={ui.fact}><dt className={ui.factLabel}>{k}</dt><dd className={ui.factValue}>{v}</dd></div>
                  ))}
                  <div className={`${ui.fact} min-[420px]:col-span-2`}><dt className={ui.factLabel}>💡 Kya seekhenge</dt><dd className={ui.factValue}><Outline /></dd></div>
                </dl>
                <p className={ui.offer}>{INFO.offer}</p>
                <div className="mt-[22px] grid gap-3.5">
                  <CampLink to="register" className={`${ui.btnCta} ${ui.pink} ${ui.throb}`}>Register Now →</CampLink>
                  <CampLink to="whatsapp" className={`${ui.btnCta} ${ui.green}`}>💬 Join WhatsApp Community</CampLink>
                  <ShareLink className={`${ui.btnCta} ${ui.plain}`}>Flyer share karo ↗</ShareLink>
                </div>
                <small className="mt-5 block text-[.83rem] text-camp-muted">Presented by Okhai Memon Jamat</small>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className={`${ui.shell} mt-14 pb-[30px] min-[690px]:mt-[76px]`}>
        <div className="rounded-[32px] border border-white bg-[linear-gradient(150deg,#fff,#fff6fa_60%,#fff4e6)] p-[clamp(22px,4vw,44px)] text-center shadow-[0_24px_60px_#b5436f26]">
          <div className="flex flex-col items-center gap-1.5">
            <img src="/biz/omj.webp" width="84" height="84" alt="Okhai Memon Jamat logo" className="size-[84px] rounded-full bg-white shadow-[0_0_0_3px_#ffc4de,0_10px_26px_#e5007d33]" />
            <p className="mt-2.5 text-[.8rem] font-bold tracking-[.14em] text-[#b84f00] uppercase">A project of</p>
            <h2 className="font-camp-heading text-[clamp(2rem,4.6vw,3rem)] leading-none font-bold">Social Welfare Committee<span className="mt-1.5 block text-[.62em] text-camp-pink">The Okhai Memon Jamat</span></h2>
          </div>

          <h3 className="mt-[34px] mb-3.5 font-camp-heading text-[clamp(1.5rem,3vw,2rem)] leading-none font-bold">Special <span className={ui.gradText}>vote of thanks</span></h3>
          <ul className="grid list-none gap-3 text-left min-[690px]:grid-cols-2 min-[980px]:grid-cols-4">
            {thanks.map(([name, role]) => (
              <li key={name} className="rounded-[18px] border border-camp-edge bg-white px-4 pt-4 pb-[17px] shadow-[0_10px_24px_#b5436f14] first:border-[#ffb5d8] first:bg-[linear-gradient(145deg,#ffe6f1,#fff3e0)]">
                <b className="block leading-[1.3]">{name}</b>
                <span className="mt-1.5 block text-[.84rem] leading-[1.4] text-camp-muted">{role}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-3xl bg-[linear-gradient(100deg,#ffd45f,#ff9f2e)] px-[22px] py-[13px] text-[#321427] shadow-[0_5px_#c77516,0_12px_24px_#ff8a0030]">
            <small className="text-[.74rem] font-bold tracking-[.1em] uppercase">Event Lead</small>
            <strong className="text-[1.05rem]">Shoaib Abdul Sattar Khosa</strong>
          </div>

          <div className="mt-[30px] flex flex-wrap items-center justify-center gap-x-[22px] gap-y-3 border-t border-camp-line pt-6 text-[.9rem] text-camp-muted">
            <div className="inline-flex items-center gap-[11px] text-left">
              <img src="/biz/creatomation.webp" width="46" height="46" alt="Creatomation Studio logo" className="size-[46px] rounded-full shadow-[0_6px_16px_#3b1a7a55]" />
              <div>
                <small className="block text-[.76rem] tracking-[.06em] uppercase">Designed &amp; developed by</small>
                <b className="block leading-tight text-camp-ink">Creatomation Studio</b>
                <b className="block leading-tight text-camp-ink">Saba Vayani</b>
              </div>
            </div>
            <ReplayButton className="min-h-11 cursor-pointer py-[5px] font-bold text-camp-pink-dark underline underline-offset-4" />
          </div>
          <p className="mt-4 text-[.8rem] text-camp-muted">&copy; 2026 Mom &amp; Me AI Biz Camp &middot; Okhai Memon Jamat</p>
        </div>
      </footer>

      <RobotScroller />
    </div>
  );
}
