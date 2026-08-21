import { Bird } from "lucide-react";

const sizes = {
  sm: { text: "text-sm", gap: "gap-1.5", icon: 16, pad: "p-1" },
  md: { text: "text-lg", gap: "gap-2", icon: 20, pad: "p-1.5" },
  lg: { text: "text-2xl", gap: "gap-3", icon: 28, pad: "p-2" },
};

export default function BrandMark({ size = "md", dark = false }) {
  const s = sizes[size] || sizes.md;

  return (
    <div
      className={`flex items-center ${s.gap} font-extrabold tracking-tight ${
        dark ? "text-white" : "text-[#14532d]"
      }`}
    >
      <span
        className={`grid place-items-center rounded-full bg-[#14532d] text-white ${s.pad}`}
      >
        <Bird size={s.icon} strokeWidth={2.2} />
      </span>
      <span className={`leading-none ${s.text}`}>
        Supreme <span className="text-amber-500">Chicken</span> Farm
      </span>
    </div>
  );
}
