"use client";

import { CAMP } from "./campData";
import { confettiFrom } from "./fx";
import { useClues } from "./useClues";

const LINKS = { register: CAMP.registerLink, whatsapp: CAMP.whatsappLink };

export function CampLink({ to, className, children }) {
  return (
    <a href={LINKS[to]} target="_blank" rel="noopener" className={className} onClick={(e) => confettiFrom(e.currentTarget)}>
      {children}
    </a>
  );
}

const shareUrl = (page = "") =>
  "https://wa.me/?text=" + encodeURIComponent("Mom & Me AI Biz Camp! Idea se business tak." + page);

export function ShareLink({ className, children }) {
  return (
    <a
      href={shareUrl()}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={(e) => { e.currentTarget.href = shareUrl(" " + location.origin + location.pathname); }}
    >
      {children}
    </a>
  );
}

// Opens the "start over" dialog in RevealGame
export function ReplayButton({ className }) {
  const clues = useClues();
  if (!clues.length) return null;
  return (
    <button type="button" className={className} onClick={() => dispatchEvent(new Event("biz:replay"))}>
      Dobara khelo
    </button>
  );
}
