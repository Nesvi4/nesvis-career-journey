"use client";
import { motion } from "framer-motion";
import {
  Megaphone, TrendingUp, Code, Palette, GraduationCap,
  Compass, Rocket, Search, Settings, Sparkles, BookOpen,
  Users, Heart,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Megaphone, TrendingUp, Code, Palette, GraduationCap,
  Compass, Rocket, Search, Settings, Sparkles, BookOpen,
  Users, Heart,
};

interface MilestoneCardProps {
  iconName: string;
  title: string;
  meta?: string;
  bullets?: string[];
  emphasis?: "early" | "now";
  variant?: "work" | "voluntary" | "about" | "skills";
  children?: React.ReactNode;
}

export function MilestoneCard({
  iconName,
  title,
  meta,
  bullets,
  emphasis,
  variant = "work",
  children,
}: MilestoneCardProps) {
  const Icon = ICON_MAP[iconName] ?? Sparkles;

  const isVoluntary = variant === "voluntary";

  const cardBg = isVoluntary ? "bg-white/10 backdrop-blur-sm" : "bg-white/15 backdrop-blur-sm";
  const iconBg = isVoluntary ? "bg-white/10" : "bg-white/20";
  const iconColor = "text-white";
  const borderColor =
    emphasis === "now"
      ? "border-white/60"
      : isVoluntary
      ? "border-white/10"
      : "border-white/20";

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: -3, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
      className={`relative ${cardBg} rounded-2xl p-6 shadow-md border transition-all ${borderColor} ${
        emphasis === "now"
          ? "shadow-[0_0_30px_rgba(192,57,43,0.2)] scale-[1.02]"
          : emphasis === "early"
          ? "opacity-80"
          : ""
      }`}
    >
      {/* Left accent bar */}
      <div className={`absolute left-0 top-4 bottom-4 w-1 rounded-full ${isVoluntary ? "bg-[#7A4A45]/30" : "bg-[#C0392B]/60"}`} />

      {emphasis === "now" && (
        <span className="absolute -top-3 left-6 bg-[#C0392B] text-[#FAF7F2] text-xs font-bold px-3 py-1 rounded-full tracking-wide uppercase">
          where I am now
        </span>
      )}
      {emphasis === "early" && (
        <span className="absolute -top-3 left-6 bg-[#F0E6E2] text-[#7A4A45] text-xs font-semibold px-3 py-1 rounded-full tracking-wide uppercase">
          my early career
        </span>
      )}
      <div className="flex items-start gap-4 pl-3">
        <div className={`flex-shrink-0 w-10 h-10 rounded-full ${iconBg} flex items-center justify-center`}>
          <Icon size={20} className={iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          {meta && (
            <p className="text-xs font-medium text-white/60 tracking-wide uppercase mb-1">{meta}</p>
          )}
          <h3 className="font-[family-name:var(--font-display)] font-bold text-white text-lg leading-tight mb-3">
            {title}
          </h3>
          {bullets && bullets.length > 0 && (
            <ul className="space-y-1.5">
              {bullets.map((b, i) => (
                <li key={i} className="text-sm text-white/80 leading-relaxed flex gap-2">
                  <span className="text-white/50 mt-1 flex-shrink-0">·</span>
                  {b}
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
      </div>
    </motion.div>
  );
}
