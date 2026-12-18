// APNE LINKS AUR DETAILS YAHAN CHANGE KARO
export const CAMP = {
  registerLink: "https://forms.gle/RYKmwUrX3jXYHwkD8",
  whatsappLink: "https://chat.whatsapp.com/KhJLmWUw9zKDNyb1t3K430",
  trainer: {
    name: "Saba Vayani",
    role: "AI Expert & YouTube Automation Trainer",
    facebook: "https://www.facebook.com/SabaVayaniytai",
    instagram: "https://www.instagram.com/vayani.saba?jplx=MzI1dGZ0NDV3aWsx",
    bio: "Saba Vayani AI expert aur YouTube automation trainer hain. Wo hazaron students ko AI aur YouTube automation ki training de chuki hain. Is camp mein wo Mom aur bachon ko step by step guide karengi: business idea sochna, AI tools ko asaani se use karna, aur apne idea ko confidence ke saath present karna. Har session simple, practical aur interactive hoga.",
  },
  dates: "24 Dec 2026 – 3 Jan 2027",
  time: "6:30–8:30 PM PKT",
  venue: "Online",
  ages: "8–16 saal + Mom / female guardian",
  childFee: 999,
  guardianFee: 399,
  siblingOfferFrom: 2,
  classCount: "10",
  classDays: "5 to 6 days a week",
  courseOutline: ["Idea socho", "AI se banao", "Business pitch karo"],
  finale: { date: "", time: "", venue: "" }, // Mega Event ki details
};

const rs = (n) => "Rs. " + Number(n).toLocaleString("en-PK");
export const SOON = "Jald announce hoga";

// Display-ready text, shared by the game, camp pass and flyer
export const INFO = {
  dates: CAMP.dates,
  time: CAMP.time,
  venue: CAMP.venue,
  ages: CAMP.ages,
  childFee: rs(CAMP.childFee),
  guardianFee: rs(CAMP.guardianFee),
  classes: CAMP.classCount
    ? `${CAMP.classCount} classes${CAMP.classDays ? " · " + CAMP.classDays : ""}`
    : SOON,
  finale: [CAMP.finale.date, CAMP.finale.time, CAMP.finale.venue].filter(Boolean).join(" · ") || SOON,
  offer: `🎁 Sibling offer: ${CAMP.siblingOfferFrom} ya zyada bachay enroll karein, Mom bilkul FREE!`,
};
