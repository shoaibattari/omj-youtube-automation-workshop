"use client";

import { useState, useRef } from "react";
import Link from "next/link";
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
  FaLaptop,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import Footer from "../../components/Footer";
import { advanceBatchData } from "../../data/advanceBatchData";

export default function AdvanceBatchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [participant, setParticipant] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userImage, setUserImage] = useState(null);
  const [searchStatus, setSearchStatus] = useState(null);

  const cardRef = useRef(null);

  const normalizePhone = (phone) => {
    if (!phone) return "";
    let cleaned = phone.toString().replace(/\D/g, "");
    if (cleaned.startsWith("92")) cleaned = cleaned.slice(2);
    if (cleaned.startsWith("0")) cleaned = cleaned.slice(1);
    return cleaned;
  };

  const handleSearch = () => {
    const raw = query.trim();
    if (!raw) {
      toast.error("Please enter your registered WhatsApp Number");
      return;
    }

    setLoading(true);
    setParticipant(null);
    setResults([]);
    setSearchStatus(null);

    try {
      const qPhone = normalizePhone(raw);

      if (!qPhone) {
        setSearchStatus("notfound");
        toast.error("Please enter a valid WhatsApp Number");
        return;
      }

      const matched = advanceBatchData.filter((student) => {
        const studentPhoneNorm = normalizePhone(student.whatsaapNumber || student.normalizedPhone);
        return studentPhoneNorm === qPhone;
      });

      if (matched.length === 0) {
        setSearchStatus("notfound");
        toast.error("No registered student found for this WhatsApp number.");
        return;
      }

      setSearchStatus("found");
      setResults(matched);

      if (matched.length === 1) {
        setParticipant(matched[0]);
        toast.success(`Welcome, ${matched[0].fullName}!`);
      } else {
        toast.info(`${matched.length} matching students found. Please select your profile.`);
      }
    } catch (err) {
      toast.error("Error searching student database");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImage(reader.result);
        toast.success("Photo updated! You can now download your card.");
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;

    const loadingToast = toast.loading("Generating high-quality Student Card...");

    try {
      const options = {
        pixelRatio: 2.5,
        cacheBust: false,
        backgroundColor: "#0a0a1a",
      };

      setTimeout(async () => {
        try {
          const dataUrl = await toPng(cardRef.current, options);
          const link = document.createElement("a");
          const safeName = (participant?.fullName || "Student").replace(/\s+/g, "_");
          link.download = `${safeName}_Advance_Student_Card.png`;
          link.href = dataUrl;
          link.click();

          toast.update(loadingToast, {
            render: "Student Card Downloaded Successfully!",
            type: "success",
            isLoading: false,
            autoClose: 2500,
          });
        } catch (error) {
          toast.update(loadingToast, {
            render: "Failed to download card. Please try again.",
            type: "error",
            isLoading: false,
            autoClose: 3000,
          });
        }
      }, 300);
    } catch (err) {
      toast.dismiss(loadingToast);
    }
  };

  return (
    <div className="min-h-screen bg-[#070714] text-white selection:bg-purple-600 selection:text-white font-sans flex flex-col justify-between">
      <main className="pt-8 sm:pt-12 md:pt-16 pb-16 px-3 sm:px-4 max-w-7xl mx-auto w-full">
        {/* Top Header Badge */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-950/40 text-purple-300 text-[10px] sm:text-xs font-bold tracking-widest uppercase shadow-md text-center">
            <span>OMJ • YouTube Automation Batch 2 Advance</span>
          </div>
        </div>

        {/* Hero Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 rounded-full border border-purple-500/40 bg-purple-950/60 text-purple-300 text-[11px] sm:text-xs md:text-sm font-bold tracking-widest uppercase shadow-lg">
            <FaGraduationCap className="text-purple-400 shrink-0" />
            <span className="truncate text-wrap">The Okhai Memon Jamat • Social Welfare Committee</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight">
            Advance Tactics of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400">
              YouTube Automation
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-xl mx-auto font-normal px-2">
            Enter your registered WhatsApp number to verify your admission and generate your official{" "}
            <strong className="text-purple-300">Batch 2 Advance</strong> Student ID Card.
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto pt-2 sm:pt-4">
            <div className="flex flex-col sm:flex-row gap-2 p-1.5 sm:p-2 bg-slate-900/90 rounded-2xl sm:rounded-3xl border-2 border-purple-500/30 shadow-2xl shadow-purple-950/50 backdrop-blur">
              <input
                type="text"
                placeholder="Enter Registered WhatsApp Number"
                className="flex-1 p-3.5 sm:p-4 bg-transparent outline-none text-white font-bold placeholder-slate-500 text-sm md:text-base text-center sm:text-left"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
              />

              <button
                onClick={handleSearch}
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {loading ? "Searching..." : (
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
            <div className="max-w-xl mx-auto mt-6 bg-red-950/40 border-2 border-red-500/50 text-red-200 p-5 sm:p-6 rounded-2xl sm:rounded-3xl text-center shadow-xl">
              <h3 className="font-black text-lg sm:text-xl text-red-400 uppercase">❌ No Record Found</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2">
                We could not find any registered student for Batch 2 Advance with this WhatsApp number.
              </p>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Please verify that you entered the correct registered number.
              </p>

              <a
                href="https://forms.gle/VxZofKWVZfd6mTAy6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-purple-600/30 transition-all cursor-pointer active:scale-95"
              >
                <FaGraduationCap />
                <span>Register Now</span>
              </a>
            </div>
          )}
        </div>

        {/* Multiple Matches Picker */}
        {results.length > 1 && !participant && (
          <div className="max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="bg-slate-900/90 p-5 sm:p-8 rounded-3xl sm:rounded-4xl border-2 border-purple-500/40 shadow-2xl backdrop-blur">
              <h2 className="text-xl sm:text-2xl font-black text-white mb-2 uppercase italic text-center sm:text-left">
                Multiple Students Found ({results.length})
              </h2>
              <p className="text-slate-400 mb-5 text-xs sm:text-sm text-center sm:text-left">
                Please select your name below to view and generate your student card:
              </p>

              <div className="grid gap-3">
                {results.map((person, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setParticipant(person);
                      toast.success(`Selected ${person.fullName}`);
                    }}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-950/70 hover:bg-purple-950/40 border border-slate-800 hover:border-purple-500/50 rounded-xl sm:rounded-2xl transition-all group text-left cursor-pointer gap-2"
                  >
                    <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                      <div className="w-9 h-9 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center font-black group-hover:bg-purple-600 group-hover:text-white transition shrink-0">
                        <FaUserCheck />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-base sm:text-lg font-bold text-white group-hover:text-purple-300 transition truncate">
                          {person.fullName}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-400 truncate">
                          S/O / D/O: {person.fatherName} • {person.mode}
                        </div>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-black text-purple-400 bg-purple-950/60 px-3 py-1 rounded-lg sm:rounded-xl border border-purple-500/30 self-end sm:self-center">
                      {person.studentId}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Participant Details & Student Card Display */}
        {participant && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            {/* Top Student Header Bar */}
            <div className="bg-gradient-to-r from-purple-950/70 via-slate-900 to-slate-950 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border-2 border-purple-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xl sm:text-2xl shadow-lg shrink-0">
                  <FaIdCard />
                </div>
                <div>
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                      Verified
                    </span>
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-purple-300 bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-500/30">
                      {participant.studentId}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white uppercase mt-1">
                    {participant.fullName}
                  </h2>
                  {/* <p className="text-xs text-slate-400">
                    S/O / D/O: {participant.fatherName} • Mode: <span className="text-purple-300 font-bold">{participant.mode}</span>
                  </p> */}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full md:w-auto">
                <label className="flex-1 md:flex-initial bg-slate-800 hover:bg-purple-900/60 text-white px-4 sm:px-5 py-3 rounded-xl sm:rounded-2xl cursor-pointer transition font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-700 hover:border-purple-500/50 shadow">
                  <FaUpload className="text-purple-400 text-sm" />
                  <span>{userImage ? "Change Photo" : "Upload Photo"}</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleImageChange}
                    accept="image/*"
                  />
                </label>

                <button
                  onClick={downloadCard}
                  className="flex-1 md:flex-initial bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white px-4 sm:px-6 py-3 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-purple-600/30 transition cursor-pointer active:scale-95"
                >
                  <FaDownload className="text-sm" />
                  <span>Download Card</span>
                </button>
              </div>
            </div>

            {/* Grid: Left Info Column & Right Card Column */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Right Column (Live Card Preview) - Shows on top on mobile, on right on desktop */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center order-1 lg:order-2 w-full">
                <div className="mb-3 text-center">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Official Student Card Preview
                  </span>
                </div>

                {/* THE STUDENT CARD CONTAINER - Scaled responsively on small phones */}
                <div className="w-full flex justify-center overflow-x-auto py-2">
                  <div
                    ref={cardRef}
                    style={{ width: "350px", height: "500px" }}
                    className="w-[350px] h-[500px] bg-gradient-to-b from-[#1a1a3e] via-[#0d0d2b] to-[#0a0a1a] rounded-[2.5rem] relative overflow-hidden text-white shadow-2xl border border-purple-500/20 shrink-0"
                  >
                    {/* Top skewed purple banner */}
                    <div
                      className="absolute top-0 left-0 w-full h-12 -skew-y-6 origin-top-left"
                      style={{ background: "linear-gradient(to right, #9333ea, #7e22ce)" }}
                    />

                    {/* Ambient blur orbs */}
                    <div
                      className="absolute top-20 right-0 w-32 h-32 rounded-full blur-3xl opacity-25"
                      style={{ backgroundColor: "#9333ea" }}
                    />
                    <div
                      className="absolute bottom-24 left-0 w-32 h-32 rounded-full blur-3xl opacity-15"
                      style={{ backgroundColor: "#7e22ce" }}
                    />

                    {/* Card Main Body */}
                    <div className="relative z-10 pt-10 text-center px-6">
                      <p className="text-lg text-white font-bold uppercase tracking-[0.2em] mb-1">
                        THE OKHAI MEMON JAMAT
                      </p>

                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 mb-1">
                        PRESENTS
                      </p>

                      <h2 className="text-2xl font-black leading-tight uppercase text-white">
                        Advance Tactics of
                        <br />
                        YouTube Automation
                      </h2>

                      <p className="text-[10px] tracking-[0.15em] font-bold uppercase mt-1 text-white/90">
                        Batch 2 Advance
                      </p>

                      {/* Circular Photo */}
                      <div
                        className="mt-3 w-24 h-24 mx-auto rounded-full border-4 overflow-hidden bg-[#0d0d2b] shadow-xl"
                        style={{
                          borderColor: "#9333ea",
                          boxShadow: "0 10px 15px -3px rgba(147, 51, 234, 0.4)",
                        }}
                      >
                        <img
                          src={userImage || "/avatar.png"}
                          crossOrigin="anonymous"
                          className="w-full h-full object-cover"
                          alt="dp"
                        />
                      </div>

                      {/* Student Info */}
                      <div className="mt-3 space-y-1">
                        <h3 className="text-xl font-black uppercase tracking-tight leading-snug max-w-[300px] mx-auto truncate text-white">
                          {participant.fullName}{" "}
                          {/* {participant.gender?.toLowerCase() === "female"
                            ? participant.maritalStatus?.toLowerCase() === "married"
                              ? "W/O"
                              : "D/O"
                            : "S/O"}{" "}
                          {participant.fatherName} */}
                        </h3>

                        <p className="text-white font-extrabold text-lg tracking-widest font-mono uppercase">
                          {participant.studentId}
                        </p>

                        <p className="text-sm font-black text-purple-200 uppercase tracking-widest leading-none pt-0.5">
                          Student Card
                        </p>

                        <div className="pt-1">
                          <span
                            className={`inline-block text-[10px] font-black uppercase tracking-[0.15em] px-3.5 py-0.5 rounded-full border ${participant.mode?.toLowerCase() === "online"
                              ? "bg-blue-500/20 border-blue-400/40 text-blue-300"
                              : "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
                              }`}
                          >
                            {participant.mode || "Onsite"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Bottom Bar */}
                    <div
                      className="absolute bottom-0 w-full py-3.5 px-6 flex justify-between items-center text-white"
                      style={{ background: "linear-gradient(to right, #9333ea, #7e22ce)" }}
                    >
                      <p className="text-base font-black uppercase tracking-tight">
                        Social Welfare Committee
                      </p>
                      <div className="w-5 h-5 bg-[#0a0a1a] rounded" />
                    </div>
                  </div>
                </div>

                {/* Download CTA below card */}
                <button
                  onClick={downloadCard}
                  className="mt-4 sm:mt-6 w-full max-w-[350px] bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black py-3.5 sm:py-4 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 shadow-2xl shadow-purple-600/40 transition-all cursor-pointer active:scale-95 text-xs sm:text-sm uppercase tracking-wider"
                >
                  <FaDownload />
                  <span>Download Student Card</span>
                </button>
              </div>

              {/* Left Column: Information Summary - Order 2 on mobile */}
              <div className="lg:col-span-5 space-y-5 sm:space-y-6 order-2 lg:order-1 w-full">
                <div className="bg-slate-900/80 p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-xl space-y-4">
                  <h3 className="text-sm sm:text-base font-black uppercase text-purple-400 tracking-wider flex items-center gap-2">
                    <FaCheckCircle className="text-emerald-400 shrink-0" /> Registration Summary
                  </h3>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Student ID</span>
                      <span className="font-mono font-black text-purple-300 text-xs sm:text-sm truncate block">
                        {participant.studentId}
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Study Mode</span>
                      <span className="font-bold text-emerald-300 text-xs sm:text-sm block">
                        {participant.mode || "Onsite"}
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80 col-span-2">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Course</span>
                      <span className="font-bold text-white text-xs sm:text-sm block truncate">
                        {participant.course}
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80 col-span-2">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Batch</span>
                      <span className="font-bold text-white text-xs sm:text-sm block">
                        Batch 2 Advance
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">WhatsApp No</span>
                      <span className="font-bold text-white text-[11px] sm:text-xs truncate block">
                        {participant.whatsaapNumber || "-"}
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Last Batch Roll</span>
                      <span className="font-mono font-bold text-amber-300 text-[11px] sm:text-xs truncate block">
                        {participant.lastBatchRoll || "-"}
                      </span>
                    </div>

                    <div className="bg-slate-950/70 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border border-slate-800/80 col-span-2">
                      <span className="text-slate-400 block mb-0.5 text-[11px]">Area / City</span>
                      <span className="font-medium text-slate-300 text-xs block">
                        {participant.area ? `${participant.area}, ` : ""}{participant.city || "Karachi"}
                      </span>
                    </div>
                  </div>

                  {/* Photo Upload Notice */}
                  <div className="bg-purple-950/30 border border-purple-500/30 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs text-purple-200">
                    <p className="font-bold mb-1">📸 Photo Personalization:</p>
                    <p className="text-slate-300 leading-relaxed">
                      &ldquo;Upload Photo&rdquo; button par click karke apni picture lagayein, jo foran card par lag jayegi aur download mein save hogi.
                    </p>
                  </div>

                  {/* WhatsApp Community Button */}
                  <a
                    href="https://chat.whatsapp.com/LA3BoouQUXlC4xcXfkpfjs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white p-3 sm:p-3.5 rounded-xl sm:rounded-2xl font-bold text-[11px] sm:text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 active:scale-95"
                  >
                    <FaWhatsapp className="text-base shrink-0" />
                    <span>B2 ADVANCE STUDENTS CLASSROOM COMMUNITY JOIN</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
