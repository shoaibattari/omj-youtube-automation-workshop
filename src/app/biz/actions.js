"use server";

import { bizData, groups, communityLink } from "../data/bizData";

function normalizePhone(phone) {
  if (!phone) return "";
  let cleaned = String(phone).replace(/\D/g, "");
  if (cleaned.startsWith("0092")) cleaned = cleaned.slice(4);
  else if (cleaned.startsWith("92")) cleaned = cleaned.slice(2);
  if (cleaned.startsWith("0")) cleaned = cleaned.slice(1);
  return cleaned;
}

function invite(url) {
  return typeof url === "string" && /^https:\/\/chat\.whatsapp\.com\/[\w-]+(?:\?\S*)?$/.test(url) ? url : null;
}

function resolveGroupLink(groupName) {
  if (!groupName) return null;
  const target = String(groupName).trim().toLowerCase();
  const matchedKey = Object.keys(groups).find(k => k.toLowerCase() === target);
  return matchedKey ? invite(groups[matchedKey]) : null;
}

export async function checkRegistration(query) {
  const raw = String(query ?? "").trim();
  if (!raw) return [];

  const searchLower = raw.toLowerCase();
  const searchPhone = normalizePhone(raw);
  const validPhone = /^3\d{9}$/.test(searchPhone) || searchPhone.length >= 10 ? searchPhone : "";

  return bizData
    .filter(row => {
      const rowPhone =
        normalizePhone(row.normalizedPhone) ||
        normalizePhone(row.whatsaapNumber) ||
        normalizePhone(row.whatsappNumber);
      const candidates = [row.studentId, row.participantId, row.rollNumber]
        .filter(Boolean)
        .map(v => String(v).trim().toLowerCase());

      const phoneMatch = Boolean(validPhone && rowPhone && rowPhone === validPhone);
      const idMatch = candidates.includes(searchLower);

      return phoneMatch || idMatch;
    })
    .map(row => {
      const statusUpper = String(row.status || "").trim().toUpperCase();
      const approved = ["PAID", "APPROVED"].includes(statusUpper);
      const id = row.studentId || row.participantId || row.rollNumber;
      const group = row.group || "";
      const base = {
        id,
        studentId: id,
        name: row.fullName || "",
        fullName: row.fullName || "",
        fatherName: row.fatherName || "-",
        status: statusUpper || "PENDING",
        approved,
        mode: row.mode || "Online",
        course: row.course || "Mom & Me AI Biz Camp",
        batch: row.batch || "AI Biz Camp 2026",
        city: row.city || "Karachi",
        area: row.area || "-",
      };

      return approved
        ? {
            ...base,
            group,
            link: resolveGroupLink(group),
            community: invite(communityLink),
          }
        : base;
    });
}
