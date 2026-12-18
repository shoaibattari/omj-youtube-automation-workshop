import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { FaLinkedin, FaThreads } from "react-icons/fa6";

// "Designed & Developed By" credit, shared by Footer and pages that only show the credit.
export default function CreatomationCredit() {
  return (
    <div className="my-5 sm:my-6 rounded-2xl sm:rounded-[1.5rem] border border-[#ff1493]/20 bg-gradient-to-r from-[#ff1493]/10 via-black/20 to-[#ff1493]/5 p-4 sm:p-5 backdrop-blur-xl">
      <p className="mb-2.5 sm:mb-3 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/40">
        Designed & Developed By
      </p>

      <Link
        href="https://wa.me/923313416850"
        target="_blank"
        className="flex items-center gap-3 sm:gap-4"
      >
        <img
          src="/creatomation-logo.png"
          alt="Creatomation Studio"
          className="h-11 w-11 sm:h-14 sm:w-14 rounded-lg sm:rounded-xl bg-white p-1 object-contain shrink-0"
        />

        <div className="min-w-0">
          <h3 className="text-base sm:text-xl font-black text-white truncate">
            Creatomation Studio
          </h3>

          <p className="text-xs sm:text-sm font-bold text-[#ff69b4] truncate">
            Shoaib Abdul Sattar Khosa
          </p>

          <p className="text-[10px] sm:text-xs text-white/50 leading-tight">
            AI • Automation • Web Development • Digital Solutions
          </p>
        </div>
      </Link>
      <div className="mt-5 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">
        <SocialIcon
          href="https://www.facebook.com/creatomationstudio"
          icon={<FaFacebook />}
        />
        <SocialIcon
          href="https://whatsapp.com/channel/0029VbD31FL5Ui2Tb7S1bK1J"
          icon={<FaWhatsapp />}
        />
        <SocialIcon
          href="https://www.instagram.com/creatomationstudio"
          icon={<FaInstagram />}
        />
        <SocialIcon
          href="https://www.tiktok.com/@creatomationstudio"
          icon={<FaTiktok />}
        />
        <SocialIcon
          href="https://www.threads.com/@creatomationstudio"
          icon={<FaThreads />}
        />
        <SocialIcon
          href="https://www.linkedin.com/company/creatomation-studio"
          icon={<FaLinkedin />}
        />
      </div>
    </div>
  );
}

function SocialIcon({ href, icon }) {
  return (
    <Link
      href={href}
      target="_blank"
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white/70 transition hover:-translate-y-1 hover:border-[#ff1493]/40 hover:bg-[#ff1493] hover:text-white"
    >
      {icon}
    </Link>
  );
}
