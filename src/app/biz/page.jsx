import Registration from "./Registration";
import s from "./biz.module.css";

export const metadata = { title: "Mom & Me AI Biz Camp | Okhai Memon Jamat" };

export default function BizPage() {
  return <main className={s.page}>
    <div className={s.wrap}>
      <header><img src="/biz/omj.webp" width="48" height="48" alt="" />
        <strong>Okhai Memon Jamat<br/><small>Social Welfare Committee</small></strong>
        <a href="#registration">Check status ↓</a>
      </header>
      <section className={s.hero}>
        <div>
          <b>✦ ONLINE WINTER CAMP · AGES 8–16</b>
          <h1>Mom &amp; Me<br/><span>AI Biz Camp</span></h1>
          <h2>Idea se business tak!</h2>
          <p>Team up with Mom or a female guardian. Pick an idea, design a brand with AI and practise your first business pitch together.</p>
          <a href="#registration">Check your registration ↓</a>
        </div>
        <div className={s.art}>
          <img src="/biz/family.webp" alt="Mom and two kids exploring ideas on a laptop"/>
          <img src="/biz/bot.webp" alt=""/>
        </div>
      </section>
      <section className={s.tiles} aria-label="Camp details">
        <div>Camp dates<strong>24 Dec – 3 Jan</strong>2026 – 2027</div>
        <div>Session time<strong>6:30 – 8:30 PM</strong>Pakistan time</div>
        <div>Camp format<strong>Online sessions</strong>+ One mega event</div>
        <div>Registration fee<strong>Rs 999 per child</strong>Rs 399 per mom or guardian</div>
      </section>
      <p style={{textAlign:"center"}}>Register two or more siblings and Mom or a female guardian joins free.</p>
      <Registration/>
      <footer>Okhai Memon Jamat · Social Welfare Committee</footer>
    </div>
  </main>;
}
