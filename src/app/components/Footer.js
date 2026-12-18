import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaGlobe,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCode,
  FaTiktok,
} from "react-icons/fa";
import { FaLinkedin, FaThreads } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#050505] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,20,147,0.18),transparent_35%)]" />
      <div className="absolute -bottom-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#ff1493]/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#ff69b4]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-4 py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/5 h-full p-5 sm:p-8 backdrop-blur-xl">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-xl shrink-0">
                  <img
                    src="/omj-logo.png"
                    alt="OMJ Logo"
                    className="h-9 w-9 sm:h-12 sm:w-12 object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-lg sm:text-2xl font-black uppercase leading-tight">
                    The Okhai
                    <span className="block text-[#ff1493]">Memon Jamat</span>
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.35em] text-white/40">
                    Social Welfare Committee
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl sm:rounded-[2rem] border border-[#ff1493]/30 bg-gradient-to-br from-[#ff1493]/20 to-white/5 p-5 sm:p-8 backdrop-blur-xl">
              <p className="mb-3 sm:mb-4 inline-flex rounded-full bg-[#ff1493] px-3 sm:px-4 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-white">
                For More Details & Queries
              </p>

              <h4 className="text-xl sm:text-3xl font-black leading-tight">
                Muzammil Jiwani
              </h4>

              <Link
                href="https://wa.me/923242020499"
                target="_blank"
                className="mt-4 sm:mt-6 flex items-center justify-center sm:justify-start gap-3 sm:gap-4 rounded-xl sm:rounded-2xl bg-green-500 px-4 sm:px-6 py-3 sm:py-4 text-base sm:text-lg font-black text-white transition hover:scale-[1.02] hover:bg-green-400 shadow-lg shadow-green-500/20 active:scale-95"
              >
                <FaWhatsapp className="text-2xl sm:text-3xl shrink-0" />
                <span>+92 324 2020499</span>
              </Link>

              <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/60">
                <div className="flex gap-2.5 sm:gap-3 items-start">
                  <FaMapMarkerAlt className="mt-0.5 sm:mt-1 text-[#ff1493] shrink-0 text-sm sm:text-base" />
                  <span className="leading-relaxed">Husien Ebrahim Sports Complex & Community Centre, Hussainabad</span>
                </div>
              </div>
            </div>
          </div>
        </div>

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
      </div>
    </footer>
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

function Leader({ name, role }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <h5 className="font-black text-white">{name}</h5>
      <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-[#ff69b4]">
        {role}
      </p>
    </div>
  );
}