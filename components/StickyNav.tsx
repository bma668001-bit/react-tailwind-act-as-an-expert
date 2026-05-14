"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const navItems = [
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#Contact" }
];

export function StickyNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/[0.12] bg-black/[0.45] px-5 py-3 shadow-glass backdrop-blur-2xl md:px-6">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white">
          <span className="grid size-8 place-items-center rounded-full border border-white/[0.15] bg-white/10">
            <Sparkles className="size-4" />
          </span>
          马彬
        </a>
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/[0.62] transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#Contact"
          className="rounded-full border border-white/[0.15] bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          Book 预约
        </a>
      </nav>
    </motion.header>
  );
}
