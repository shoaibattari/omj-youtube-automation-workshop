import { CAMP } from "./campData";

// Course outline list, used in the game and on the flyer
export default function Outline() {
  return (
    <ol className="mt-3 grid list-none gap-[9px]">
      {CAMP.courseOutline.map((t, i) => (
        <li key={t} className="flex items-center gap-3 rounded-[13px] border border-camp-edge bg-white px-[13px] py-[11px] font-bold">
          <b className="grid size-8 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#e5007d,#ff9500)] text-white">{i + 1}</b>
          {t}
        </li>
      ))}
    </ol>
  );
}
