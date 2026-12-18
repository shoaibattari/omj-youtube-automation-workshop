import Link from "next/link";
import Registration from "../Registration";
import CreatomationCredit from "../../components/CreatomationCredit";

export const metadata = { title: "Check Status | Mom & Me AI Biz Camp" };

const wrap = "mx-auto w-[calc(100%-32px)] sm:w-[calc(100%-40px)] max-w-[1160px]";

export default function BizStatusPage() {
  return (
    <main className="flex min-h-screen flex-col bg-biz-bg text-biz-ink font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif] text-base leading-relaxed antialiased">
      <header className="sticky top-0 z-30 border-b border-biz-line bg-biz-bg/85 backdrop-blur-md backdrop-saturate-150">
        <div className={`${wrap} flex items-center gap-3 py-3 leading-tight`}>
          <img src="/biz/omj.webp" width="44" height="44" alt="" className="rounded-xl border border-biz-line bg-white" />
          <strong className="text-sm sm:text-[15px] font-bold tracking-tight">
            Okhai Memon Jamat
            <small className="block text-[11px] sm:text-xs font-medium text-biz-muted">Social Welfare Committee</small>
          </strong>
          <Link
            href="/biz"
            className="ml-auto inline-flex items-center rounded-[10px] border border-biz-line-2 bg-white px-3 py-2 sm:px-4 text-[13px] sm:text-sm font-semibold no-underline transition hover:border-biz-brand hover:text-biz-brand focus-visible:outline-3 focus-visible:outline-biz-brand/35 focus-visible:outline-offset-2"
          >
            ← Camp page
          </Link>
        </div>
      </header>
      <div className={`${wrap} flex-1`}>
        <Registration />
      </div>
      <footer className="mt-14 bg-[#050505] text-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 py-3 sm:py-4"><CreatomationCredit /></div>
      </footer>
    </main>
  );
}
