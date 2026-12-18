// Shared Tailwind class sets for the /biz home page (colors: camp-* in globals.css @theme)
const btnBase =
  "biz-shine relative inline-flex cursor-pointer items-center justify-center gap-[.7rem] overflow-hidden border text-center font-bold no-underline transition duration-200 hover:-translate-y-0.5 active:translate-y-px disabled:translate-y-0 disabled:cursor-default";
export const btn = `${btnBase} min-h-12 rounded-[11px] px-[1.15rem] py-[.7rem] text-[.93rem]`;
export const btnCta = `${btnBase} min-h-16 rounded-full px-8 py-[.7rem] text-[1.15rem]`;
export const btnDialog = `${btnBase} min-h-14 w-full rounded-[11px] px-[1.15rem] py-[.7rem] text-[1.02rem]`;

export const pink =
  "border-white/20 text-white bg-[linear-gradient(100deg,#e5007d,#ff5b4f_55%,#ff9500)] shadow-[0_5px_#b50b61,0_12px_28px_#e5007d40] hover:bg-[linear-gradient(100deg,#f31d91,#ff6f54_55%,#ffa51f)]";
export const yellow =
  "border-white/20 text-[#321427] bg-[linear-gradient(100deg,#ffd45f,#ff9f2e)] shadow-[0_5px_#c77516,0_12px_24px_#ff8a0035] hover:bg-[linear-gradient(100deg,#ffe28b,#ffb04c)] disabled:border-[#efd9e1] disabled:bg-none disabled:bg-white disabled:text-[#8b667a] disabled:shadow-none";
export const plain = "border-[#efcbd8] bg-white text-camp-ink";
export const green =
  "border-white/20 text-white bg-[linear-gradient(100deg,#1cad58,#0d8540)] shadow-[0_5px_#086230,0_12px_26px_#20c06340]";
export const throb = "motion-safe:animate-[biz-throb_2.2s_ease-in-out_infinite]";

export const shell = "mx-auto w-[calc(100%-30px)] min-[690px]:w-[calc(100%-44px)] min-[940px]:w-[min(1152px,calc(100%-80px))]";
export const sec = "scroll-mt-[70px] pt-[52px] min-[820px]:pt-[72px]";
export const title = "font-camp-heading font-bold text-[clamp(2.6rem,5.8vw,4rem)] leading-[.95]";
export const gradText = "bg-[linear-gradient(90deg,#ff3f9f,#ff9f1c)] bg-clip-text text-transparent";
export const panel =
  "rounded-[30px] border border-white bg-white bg-[linear-gradient(140deg,#ffffffe0,#fff4f9b8_55%,#fff3e4d0)] shadow-[0_28px_65px_#b5436f26,inset_0_1px_#fff]";
export const eyebrow = "mb-2 font-bold tracking-[.08em] text-[#b84f00]";
export const fact = "rounded-2xl border border-camp-edge bg-white px-3.5 py-3";
export const factLabel = "text-[.76rem] font-bold text-camp-pink-dark";
export const factValue = "mt-[5px] font-bold leading-[1.4]";
export const offer =
  "my-4 rounded-2xl bg-[linear-gradient(100deg,#ffd45f,#ff9f2e)] p-[13px] font-bold leading-[1.45] text-[#321427]";
