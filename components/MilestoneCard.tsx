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

  const cardBg = isVoluntary ? "bg-white/10" : "bg-white/15";
  const iconBg = isVoluntary ? "bg-white/10" : "bg-white/20";
  const borderColor = emphasis === "now" ? "border-white/60" : isVoluntary ? "border-white/10" : "border-white/20";

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 8, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        whileHover={{
          rotateX: 3,
          rotateY: -4,
          translateZ: 10,
          scale: 1.02,
          transition: { duration: 0.2 },
        }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        style={{
          transformStyle: "preserve-3d",
          boxShadow: emphasis === "now"
            ? "0 2px 0 rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.35), 0 20px 60px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.25)"
            : "0 2px 0 rgba(0,0,0,0.3), 0 6px 16px rgba(0,0,0,0.25), 0 16px 40px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.15)",
        }}
        className={`relative ${cardBg} backdrop-blur-sm rounded-2xl p-6 border cursor-default ${borderColor} ${
          emphasis === "early" ? "opacity-80" : ""
        }`}
      >
        {/* Left accent bar */}
        <div
          className={`absolute left-0 top-4 bottom-4 w-1 rounded-full ${isVoluntary ? "bg-white/20" : "bg-white/40"}`}
          style={{ boxShadow: "1px 0 4px rgba(255,255,255,0.15)" }}
        />

        {emphasis === "now" && (
          <span
            className="absolute -top-3 left-6 bg-white text-[#C0392B] text-xs font-bold px-3 py-1 rounded-full tracking-wide uppercase"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
          >
            where I am now
          </span>
        )}
        {emphasis === "early" && (
          <span className="absolute -top-3 left-6 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full tracking-wide uppercase border border-white/30">
            my early career
          </span>
        )}

        <div className="flex items-start gap-4 pl-3">
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full ${iconBg} flex items-center justify-center`}
            style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)" }}
          >
            <Icon size={20} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            {meta && (
              <p className="text-xs font-medium text-white/60 tracking-wide uppercase mb-1">{meta}</p>
            )}
            <h3 className="font-[family-name:var(--font-display)] font-bold text-white text-lg leading-tight mb-3"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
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
    </div>
  );
}
