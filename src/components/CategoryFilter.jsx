import { FiGrid, FiDroplet, FiSmile, FiActivity, FiShield, FiArrowRight } from "react-icons/fi";

const categories = [
  { label: "All", icon: FiGrid },
  { label: "Hair", icon: FiDroplet },
  { label: "Skin", icon: FiSmile },
  { label: "Digestion", icon: FiActivity },
  { label: "Bones", icon: FiShield },
  { label: "Immunity", icon: FiShield },
  { label: "More", icon: FiArrowRight }
];

export default function CategoryFilter() {
  return (
    <div className="max-w-5xl mx-auto px-4 mt-10">
      <div className="flex justify-center gap-6 flex-wrap">
        {categories.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className="flex flex-col items-center gap-2 focus:outline-none"
          >
            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center border border-[#e6e2d2]">
              <Icon className="w-6 h-6 text-[#2D6640]" />
            </div>
            <span className="text-xs font-medium text-[#1F4D2B]">{label}</span>
          </button>
        ))}
      </div>

      {/* <div className="mt-6 flex justify-center">
        <div className="inline-flex items-center bg-black text-white text-xs rounded-full px-5 py-2 gap-3">
          <button className="opacity-70">&lt;</button>
          <span>1 / 63</span>
          <button className="opacity-70">&gt;</button>
        </div>
      </div> */}
    </div>
  );
}
