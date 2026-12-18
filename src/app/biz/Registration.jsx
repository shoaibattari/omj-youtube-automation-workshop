"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  FaSearch,
  FaDownload,
  FaUpload,
  FaUserCheck,
  FaWhatsapp,
  FaArrowLeft,
  FaCheckCircle,
  FaIdCard,
  FaGraduationCap,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { checkRegistration } from "./actions";
// Shared Tailwind class sets for the /biz registration panel (colors live in globals.css @theme as biz-*)
const s = {
  panel: "mt-10 scroll-mt-[84px] rounded-3xl border border-biz-line bg-white p-[clamp(20px,4vw,48px)] text-biz-ink shadow-[0_24px_48px_-28px_rgba(31,19,32,.18)]",
  badgePill: "border border-biz-brand-line bg-biz-brand-soft text-biz-brand",
  headingMain: "text-biz-ink",
  headingAccent: "text-biz-brand",
  subtext: "text-biz-muted",
  searchBox: "border border-biz-line-2 bg-white transition focus-within:border-biz-brand focus-within:ring-4 focus-within:ring-biz-brand/12",
  searchInput: "text-biz-ink placeholder:font-medium placeholder:text-[#a08b96]",
  primaryBtn: "bg-biz-brand text-white shadow-[0_8px_20px_-10px_rgba(189,0,102,.7)] hover:bg-biz-brand-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-biz-brand/35",
  uploadBtn: "border border-biz-line-2 bg-white text-biz-ink hover:border-biz-ink-2 hover:bg-biz-surface-2 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-biz-brand/35",
  uploadIcon: "text-biz-brand",
  switchBtn: "border border-biz-line-2 bg-white text-biz-ink hover:border-biz-brand/45 hover:text-biz-brand",
  headerBar: "border border-biz-line bg-biz-surface-2",
  headerIcon: "border border-biz-brand-line bg-biz-brand-soft text-biz-brand",
  verifiedPill: "border border-[#bfe8d1] bg-[#e7f7ee] text-[#0b6b47]",
  idPill: "border border-biz-line-2 bg-white text-biz-ink-2",
  pickerBox: "border border-biz-line bg-biz-surface-2",
  pickerItem: "border border-biz-line bg-white hover:border-biz-brand/45 hover:shadow-[0_8px_20px_-14px_rgba(189,0,102,.6)]",
  pickerAvatar: "bg-biz-brand-soft text-biz-brand group-hover:bg-biz-brand group-hover:text-white",
  summaryCard: "border border-biz-line bg-biz-surface-2",
  summaryTile: "border border-biz-line bg-white",
  noticeBox: "border border-biz-brand-line bg-biz-brand-soft text-biz-ink",
  whatsappBtn: "bg-[#0b7a52] text-white hover:bg-[#08613f]",
  communityBtn: "bg-biz-ink text-white hover:bg-biz-ink-2",
  statusNotFound: "border border-[#f3c6d9] bg-[#fdf1f6] text-biz-ink",
  statusPending: "border border-[#f1d9a0] bg-[#fff7e6] text-biz-ink",
  statusRejected: "border border-[#f3c7bd] bg-[#fef2ef] text-biz-ink",
};

export default function Registration() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [participant, setParticipant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userImage, setUserImage] = useState(null);
  const [searchStatus, setSearchStatus] = useState(null);

  const cardRef = useRef(null);

  const handleSearch = async () => {
    const raw = query.trim();
    if (!raw) {
      toast.error("Please enter your registered WhatsApp Number");
      return;
    }

    setLoading(true);
    setParticipant(null);
    setResults([]);
    setSearchStatus(null);
    setUserImage(null);

    try {
      const matched = await checkRegistration(raw);

      if (!matched || matched.length === 0) {
        setSearchStatus("notfound");
        toast.error("No registered student found for this WhatsApp number.");
        return;
      }

      const approved = matched.filter((person) => person.approved);
      const pending = matched.filter((person) => person.status === "PENDING");
      const rejected = matched.filter((person) => person.status === "REJECTED");

      if (approved.length > 0) {
        setSearchStatus("found");
        setResults(approved);

        if (approved.length === 1) {
          setParticipant(approved[0]);
          toast.success(`Welcome, ${approved[0].fullName}!`);
        } else {
          toast.info(`${approved.length} matching registrations found. Please select a profile.`);
        }
        return;
      }

      if (pending.length > 0) {
        setSearchStatus("pending");
        toast.warning("Your registration is found, but approval/payment is still pending.");
        return;
      }

      if (rejected.length > 0) {
        setSearchStatus("rejected");
        toast.error("Registration rejected. Please contact the organizer for details.");
        return;
      }

      setSearchStatus("notfound");
      toast.error("No approved registration found.");
    } catch {
      toast.error("Error searching registration database");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5242880) {
      toast.error("Please choose a JPG, PNG, or WebP image under 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setUserImage(reader.result);
      toast.success("Photo updated! You can now download your card.");
    };
    reader.onerror = () => {
      toast.error("Unable to read this photo.");
    };
    reader.readAsDataURL(file);
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;

    const loadingToast = toast.loading("Generating high-quality Student Card...");

    try {
      const images = Array.from(cardRef.current.querySelectorAll("img"));
      await Promise.all(images.map((img) => img.decode().catch(() => {})));

      const options = {
        pixelRatio: 2.5,
        cacheBust: false,
        backgroundColor: "#1b0c18",
      };

      setTimeout(async () => {
        try {
          const dataUrl = await toPng(cardRef.current, options);
          const link = document.createElement("a");
          const safeName = (participant?.fullName || "Student").replace(/\s+/g, "_");
          link.download = `${safeName}_Biz_Student_Card.png`;
          link.href = dataUrl;
          link.click();

          toast.update(loadingToast, {
            render: "Student Card Downloaded Successfully!",
            type: "success",
            isLoading: false,
            autoClose: 2500,
          });
        } catch {
          toast.update(loadingToast, {
            render: "Failed to download card. Please try again.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      }, 300);
    } catch {
      toast.dismiss(loadingToast);
    }
  };

  return (
    <section id="registration" className={s.panel}>
      {/* Top Header & Search Section */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3 sm:space-y-4">
        <div
          className={`${s.badgePill} inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase`}
        >
          <FaGraduationCap className="shrink-0" />
          <span>Family Portal • The Okhai Memon Jamat</span>
        </div>

        <h2 className={`${s.headingMain} text-[1.75rem] sm:text-4xl font-extrabold tracking-tight leading-tight`}>
          Check Your{" "}
          <span className={s.headingAccent}>Student Card</span>
        </h2>

        <p className={`${s.subtext} text-sm sm:text-base max-w-xl mx-auto px-2`}>
          Enter your registered WhatsApp number to verify admission and generate your official{" "}
          <strong className={s.headingAccent}>Mom &amp; Me AI Biz Camp</strong> Student ID Card.
        </p>

        {/* Search Box */}
        <div className="max-w-xl mx-auto pt-2">
          <div
            className={`${s.searchBox} flex flex-col sm:flex-row gap-2 p-1.5 rounded-2xl shadow-sm`}
          >
            <input
              type="text"
              placeholder="Enter Registered WhatsApp Number"
              className={`${s.searchInput} flex-1 px-4 py-3.5 bg-transparent outline-none font-medium text-base text-center sm:text-left`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />

            <button
              type="button"
              onClick={handleSearch}
              disabled={loading}
              className={`${s.primaryBtn} px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-95 disabled:opacity-50`}
            >
              {loading ? (
                "Searching..."
              ) : (
                <>
                  <FaSearch />
                  <span>Verify</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Not Found State */}
        {searchStatus === "notfound" && (
          <div className={`${s.statusNotFound} max-w-xl mx-auto mt-6 p-5 sm:p-6 rounded-2xl text-center`}>
            <h3 className={`${s.headingAccent} font-bold text-lg`}>No Record Found</h3>
            <p className="text-xs sm:text-sm mt-2" style={{ color: "#4e3444" }}>
              We could not find any registered participant for Mom &amp; Me AI Biz Camp with this WhatsApp number.
            </p>
            <p className={`${s.subtext} text-[11px] sm:text-xs mt-1`}>
              Please verify that you entered the correct registered number.
            </p>
          </div>
        )}

        {/* Pending State */}
        {searchStatus === "pending" && (
          <div className={`${s.statusPending} max-w-xl mx-auto mt-6 p-5 sm:p-6 rounded-2xl text-center`}>
            <h3 className="font-bold text-lg" style={{ color: "#8f5800" }}>
              Approval Pending
            </h3>
            <p className="text-xs sm:text-sm mt-2" style={{ color: "#4e3444" }}>
              Your registration is found, but fee confirmation/approval is still pending.
            </p>
            <p className={`${s.subtext} text-[11px] sm:text-xs mt-1`}>
              Your Student Card and WhatsApp group link will appear after approval.
            </p>
          </div>
        )}

        {/* Rejected State */}
        {searchStatus === "rejected" && (
          <div className={`${s.statusRejected} max-w-xl mx-auto mt-6 p-5 sm:p-6 rounded-2xl text-center`}>
            <h3 className="font-bold text-lg" style={{ color: "#b42318" }}>
              Registration Rejected
            </h3>
            <p className="text-xs sm:text-sm mt-2" style={{ color: "#4e3444" }}>
              Please reach out to the Okhai Memon Jamat Social Welfare Committee for further assistance.
            </p>
          </div>
        )}
      </div>

      {/* Multiple Matches Picker (Siblings / Family) */}
      {results.length > 1 && !participant && (
        <div className="max-w-2xl mx-auto mb-8">
          <div className={`${s.pickerBox} p-5 sm:p-7 rounded-2xl`}>
            <h3 className={`${s.headingMain} text-xl sm:text-2xl font-bold tracking-tight mb-1 text-center sm:text-left`}>
              Multiple Students Found ({results.length})
            </h3>
            <p className={`${s.subtext} mb-5 text-xs sm:text-sm text-center sm:text-left`}>
              Please select a participant below to view and download their Student Card:
            </p>

            <div className="grid gap-3">
              {results.map((person, idx) => (
                <button
                  type="button"
                  key={person.studentId || idx}
                  onClick={() => {
                    setParticipant(person);
                    setUserImage(null);
                    toast.success(`Selected ${person.fullName}`);
                  }}
                  className={`${s.pickerItem} flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl transition-all group text-left cursor-pointer gap-2`}
                >
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <div
                      className={`${s.pickerAvatar} w-9 h-9 rounded-full flex items-center justify-center font-black transition shrink-0`}
                    >
                      <FaUserCheck />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`${s.headingMain} text-base sm:text-lg font-semibold transition truncate`}>
                        {person.fullName}
                      </div>
                      <div className={`${s.subtext} text-[11px] sm:text-xs truncate`}>
                        {person.fatherName && person.fatherName !== "-" ? `Guardian: ${person.fatherName} • ` : ""}
                        {person.mode}
                        {person.group ? ` • ${person.group}` : ""}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`${s.badgePill} text-xs font-mono font-semibold px-3 py-1 rounded-lg self-end sm:self-center`}
                  >
                    {person.studentId}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Participant Details & Official Student Card Display */}
      {participant && (
        <div className="space-y-6 sm:space-y-8">
          {results.length > 1 && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => {
                  setParticipant(null);
                  setUserImage(null);
                }}
                className={`${s.switchBtn} inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl transition cursor-pointer`}
              >
                <FaArrowLeft />
                <span>Switch Participant ({results.length})</span>
              </button>
            </div>
          )}

          {/* Top Student Header Bar */}
          <div
            className={`${s.headerBar} p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
              <div
                className={`${s.headerIcon} w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl shrink-0`}
              >
                <FaIdCard />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span
                    className={`${s.verifiedPill} text-[10px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full`}
                  >
                    Verified
                  </span>
                  <span
                    className={`${s.idPill} text-[10px] sm:text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full`}
                  >
                    {participant.studentId}
                  </span>
                </div>
                <h3 className={`${s.headingMain} text-xl sm:text-2xl font-bold tracking-tight mt-1`}>
                  {participant.fullName}
                </h3>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full md:w-auto">
              <label
                className={`${s.uploadBtn} flex-1 md:flex-initial px-4 sm:px-5 py-3 rounded-xl cursor-pointer transition font-semibold text-xs sm:text-sm flex items-center justify-center gap-2`}
              >
                <FaUpload className={`${s.uploadIcon} text-sm`} />
                <span>{userImage ? "Change Photo" : "Upload Photo"}</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleImageChange}
                  accept="image/jpeg,image/png,image/webp"
                />
              </label>

              <button
                type="button"
                onClick={downloadCard}
                className={`${s.primaryBtn} flex-1 md:flex-initial px-4 sm:px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-95`}
              >
                <FaDownload className="text-sm" />
                <span>Download Card</span>
              </button>
            </div>
          </div>

          {/* Grid: Left Info Column & Right Card Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Right Column (Live Card Preview) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center order-1 lg:order-2 w-full">
              <div className="mb-3 text-center">
                <span className={`${s.subtext} text-xs font-semibold uppercase tracking-[0.12em]`}>
                  Official Student Card Preview
                </span>
              </div>

              <div className="w-full flex justify-center overflow-x-auto py-2">
                <div
                  ref={cardRef}
                  style={{
                    width: "350px",
                    height: "500px",
                    background: "linear-gradient(to bottom, #3b1831, #291524, #1b0c18)",
                    borderColor: "rgba(189, 0, 102, 0.45)",
                  }}
                  className="w-[350px] h-[500px] rounded-[2.5rem] relative overflow-hidden text-white shadow-2xl border shrink-0"
                >
                  {/* Top skewed accent banner */}
                  <div
                    className="absolute top-0 left-0 w-full h-12 -skew-y-6 origin-top-left"
                    style={{ background: "linear-gradient(to right, #bd0066, #e11d74)" }}
                  />

                  {/* Ambient blur orbs */}
                  <div
                    className="absolute top-20 right-0 w-32 h-32 rounded-full blur-3xl opacity-30"
                    style={{ backgroundColor: "#bd0066" }}
                  />
                  <div
                    className="absolute bottom-24 left-0 w-32 h-32 rounded-full blur-3xl opacity-20"
                    style={{ backgroundColor: "#ffcd54" }}
                  />

                  {/* Card Main Body */}
                  <div className="relative z-10 pt-10 text-center px-6">
                    <p className="text-lg text-white font-bold uppercase tracking-[0.2em] mb-1">
                      THE OKHAI MEMON JAMAT
                    </p>

                    <p
                      className="text-[10px] font-bold uppercase tracking-[0.3em] mb-1"
                      style={{ color: "rgba(255, 255, 255, 0.65)" }}
                    >
                      PRESENTS
                    </p>

                    <h2 className="text-2xl font-black leading-tight uppercase text-white">
                      Mom &amp; Me
                      <br />
                      AI Biz Camp
                    </h2>

                    <p
                      className="text-[10px] tracking-[0.15em] font-bold uppercase mt-1"
                      style={{ color: "#ffcd54" }}
                    >
                      {participant.batch || "AI Biz Camp 2026"}
                    </p>

                    {/* Circular Photo */}
                    <div
                      className="mt-3 w-24 h-24 mx-auto rounded-full border-4 overflow-hidden shadow-xl"
                      style={{
                        backgroundColor: "#291524",
                        borderColor: "#ffcd54",
                        boxShadow: "0 10px 15px -3px rgba(189, 0, 102, 0.45)",
                      }}
                    >
                      <img
                        src={userImage || "/biz/bot.webp"}
                        crossOrigin="anonymous"
                        className="w-full h-full object-cover"
                        alt="dp"
                      />
                    </div>

                    {/* Student Info */}
                    <div className="mt-3 space-y-1">
                      <h3 className="text-xl font-black uppercase tracking-tight leading-snug max-w-[300px] mx-auto truncate text-white">
                        {participant.fullName}
                      </h3>

                      <p className="text-white font-extrabold text-lg tracking-widest font-mono uppercase">
                        {participant.studentId}
                      </p>

                      <p
                        className="text-sm font-black uppercase tracking-widest leading-none pt-0.5"
                        style={{ color: "#ffe2ed" }}
                      >
                        Student Card
                      </p>

                      <div className="pt-1 flex items-center justify-center gap-1.5 flex-wrap">
                        <span
                          className="inline-block text-[10px] font-black uppercase tracking-[0.15em] px-3 py-0.5 rounded-full border"
                          style={
                            participant.mode?.toLowerCase() === "online"
                              ? {
                                  backgroundColor: "rgba(238, 230, 255, 0.18)",
                                  borderColor: "rgba(238, 230, 255, 0.45)",
                                  color: "#eee6ff",
                                }
                              : {
                                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                                  borderColor: "rgba(52, 211, 153, 0.45)",
                                  color: "#a7f3d0",
                                }
                          }
                        >
                          {participant.mode || "Online"}
                        </span>

                        {participant.group && (
                          <span
                            className="inline-block text-[10px] font-black uppercase tracking-[0.15em] px-3 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: "rgba(189, 0, 102, 0.42)",
                              borderColor: "rgba(255, 226, 237, 0.55)",
                              color: "#ffe2ed",
                            }}
                          >
                            {participant.group}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Bar */}
                  <div
                    className="absolute bottom-0 w-full py-3.5 px-6 flex justify-between items-center text-white"
                    style={{ background: "linear-gradient(to right, #bd0066, #e11d74)" }}
                  >
                    <p className="text-base font-black uppercase tracking-tight">
                      Social Welfare Committee
                    </p>
                    <div className="w-5 h-5 rounded" style={{ backgroundColor: "#1b0c18" }} />
                  </div>
                </div>
              </div>

              {/* Download CTA below card */}
              <button
                type="button"
                onClick={downloadCard}
                className={`${s.primaryBtn} mt-4 sm:mt-6 w-full max-w-[350px] font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-95 text-sm`}
              >
                <FaDownload />
                <span>Download Student Card</span>
              </button>
            </div>

            {/* Left Column: Registration Summary */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6 order-2 lg:order-1 w-full">
              <div className={`${s.summaryCard} p-5 sm:p-6 rounded-2xl space-y-4`}>
                <h3 className={`${s.headingMain} text-base font-bold tracking-tight flex items-center gap-2`}>
                  <FaCheckCircle style={{ color: "#096545" }} className="shrink-0" /> Registration Summary
                </h3>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                  <div className={`${s.summaryTile} p-3 rounded-xl`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Student ID</span>
                    <span className={`${s.headingAccent} font-mono font-semibold text-xs sm:text-sm truncate block`}>
                      {participant.studentId}
                    </span>
                  </div>

                  <div className={`${s.summaryTile} p-3 rounded-xl`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Study Mode</span>
                    <span className="font-bold text-xs sm:text-sm block" style={{ color: "#096545" }}>
                      {participant.mode || "Online"}
                    </span>
                  </div>

                  <div className={`${s.summaryTile} p-3 rounded-xl col-span-2`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Camp / Course</span>
                    <span className={`${s.headingMain} font-bold text-xs sm:text-sm block truncate`}>
                      {participant.course}
                    </span>
                  </div>

                  <div className={`${s.summaryTile} p-3 rounded-xl`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Batch</span>
                    <span className={`${s.headingMain} font-bold text-xs sm:text-sm block truncate`}>
                      {participant.batch}
                    </span>
                  </div>

                  <div className={`${s.summaryTile} p-3 rounded-xl`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Group</span>
                    <span className={`${s.headingAccent} font-bold text-xs sm:text-sm block truncate`}>
                      {participant.group || "To be assigned"}
                    </span>
                  </div>

                  <div className={`${s.summaryTile} p-3 rounded-xl col-span-2`}>
                    <span className={`${s.subtext} block mb-0.5 text-[11px]`}>Area / City</span>
                    <span className={`${s.headingMain} font-medium text-xs block`}>
                      {participant.area && participant.area !== "-" ? `${participant.area}, ` : ""}
                      {participant.city || "Karachi"}
                    </span>
                  </div>
                </div>

                {/* Photo Upload Notice */}
                <div className={`${s.noticeBox} p-4 rounded-xl text-xs sm:text-[13px]`}>
                  <p className={`${s.headingAccent} font-bold mb-1`}>📸 Photo Personalization:</p>
                  <p className="leading-relaxed" style={{ color: "#4e3444" }}>
                    &ldquo;Upload Photo&rdquo; button par click karke apni picture lagayein, jo foran card par lag jayegi aur download mein save hogi.
                  </p>
                </div>

                {/* WhatsApp Group Link */}
                {participant.link ? (
                  <a
                    href={participant.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${s.whatsappBtn} w-full p-3.5 rounded-xl font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 active:scale-95`}
                  >
                    <FaWhatsapp className="text-base shrink-0" />
                    <span>Join {participant.group} Group on WhatsApp</span>
                  </a>
                ) : (
                  <div className={`${s.summaryTile} ${s.subtext} p-3 rounded-xl text-center text-[11px] sm:text-xs`}>
                    WhatsApp group invite link will appear here once assigned.
                  </div>
                )}

                {/* WhatsApp Community Link */}
                {participant.community && (
                  <a
                    href={participant.community}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${s.communityBtn} w-full p-3.5 rounded-xl font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 active:scale-95`}
                  >
                    <FaWhatsapp className="text-base shrink-0" />
                    <span>Join Mom &amp; Me AI Biz Camp Community</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
