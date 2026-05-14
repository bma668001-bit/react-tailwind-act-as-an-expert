"use client";

import { MouseEvent, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Award, Clapperboard, PenTool, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

type SoftwareLogo = {
  label: string;
  mark: string;
  className: string;
  delay: number;
};

type Skill = {
  title: string;
  tools: string[];
  description: string;
  className: string;
  contentClassName: string;
  Icon: typeof Sparkles;
  logos: SoftwareLogo[];
  primary?: boolean;
};

const primarySkills: Skill[] = [
  {
    title: "AI 创作力",
    tools: ["Midjourney", "Stable Diffusion", "GPT Image"],
    description: "从概念生成到商业级修图，建立可复制的 AI 视觉生产链路，让创意探索速度和画面完成度同步提升。",
    className: "md:col-span-3",
    contentClassName: "min-h-[420px]",
    Icon: Sparkles,
    primary: true,
    logos: [
      { label: "Midjourney", mark: "MJ", className: "right-10 top-10 size-28 xl:size-32", delay: 0 },
      { label: "Stable Diffusion", mark: "SD", className: "right-44 top-36 size-24 xl:size-28", delay: 0.3 },
      { label: "ChatGPT", mark: "GPT", className: "right-8 bottom-12 size-32 xl:size-36", delay: 0.6 }
    ]
  },
  {
    title: "传统设计基石",
    tools: ["Photoshop", "Illustrator", "CorelDRAW", "品牌视觉", "印刷物料"],
    description: "7 年广告设计经验沉淀，深耕品牌视觉、海报版式、活动物料、包装延展与印刷交付，把 AI 产出落到真实商业场景。",
    className: "md:col-span-3",
    contentClassName: "min-h-[420px]",
    Icon: PenTool,
    primary: true,
    logos: [
      { label: "Photoshop", mark: "Ps", className: "right-10 top-12 size-28 xl:size-32", delay: 0.12 },
      { label: "Illustrator", mark: "Ai", className: "right-48 top-36 size-24 xl:size-28", delay: 0.48 },
      { label: "CorelDRAW", mark: "CDR", className: "right-8 bottom-12 size-32 xl:size-36", delay: 0.78 }
    ]
  }
];

const motionSkill: Skill = {
  title: "动态影像",
  tools: ["剪映", "CapCut", "Premiere"],
  description: "为短视频、自媒体与活动传播制作节奏明确的动态视觉内容。",
  className: "md:col-span-2",
  contentClassName: "min-h-[220px]",
  Icon: Clapperboard,
  logos: [
    { label: "CapCut", mark: "CC", className: "right-10 top-8 size-20", delay: 0.15 },
    { label: "Premiere", mark: "Pr", className: "right-28 bottom-8 size-18", delay: 0.55 }
  ]
};

export function SkillsBento() {
  return (
    <section id="skills" className="mx-auto max-w-[1440px] px-6 py-44 md:px-10">
      <div className="mb-14">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/[0.38]">Skill Matrix</p>
        <h2 className="mt-3 max-w-4xl text-5xl font-semibold tracking-[-0.02em] text-white md:text-7xl">
          AI 创造力与传统设计功底并重。
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-6 xl:gap-10">
        {primarySkills.map((skill, index) => (
          <SkillCard key={skill.title} skill={skill} index={index} />
        ))}
        <SkillCard skill={motionSkill} index={2} compact />
        <StatsCard />
      </div>
    </section>
  );
}

function SkillCard({ skill, index, compact = false }: { skill: Skill; index: number; compact?: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const pullX = useMotionValue(0);
  const pullY = useMotionValue(0);
  const springX = useSpring(pullX, { stiffness: 90, damping: 24, mass: 0.6 });
  const springY = useSpring(pullY, { stiffness: 90, damping: 24, mass: 0.6 });
  const { title, tools, description, className, contentClassName, Icon, logos, primary } = skill;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (!primary) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    pullX.set(x * 0.035);
    pullY.set(y * 0.035);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    pullX.set(0);
    pullY.set(0);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <GlassCard
        className={primary ? "relative h-full overflow-visible shadow-[0_0_92px_rgba(168,85,247,0.24)]" : "h-full"}
        contentClassName={`group relative overflow-hidden transition-all duration-500 ease-in-out hover:bg-white/[0.085] ${contentClassName}`}
      >
        {primary && <div className="absolute -inset-8 -z-10 rounded-[36px] bg-purple-500/20 blur-3xl animate-pulse" />}
        <div className={`absolute right-4 top-4 rounded-full bg-white/[0.06] blur-3xl transition-all duration-500 ease-in-out ${primary ? "size-44 group-hover:bg-purple-300/[0.16]" : "size-28"}`} />

        <SoftwareCloud
          logos={logos}
          isHovered={isHovered}
          x={springX}
          y={springY}
          primary={!!primary}
        />

        <div className="absolute -right-8 bottom-6 flex gap-3 opacity-30 md:hidden" aria-hidden="true">
          {logos.slice(0, 2).map((logo) => (
            <div key={logo.label} className="grid size-16 place-items-center rounded-2xl border border-white/[0.12] bg-white/[0.08] text-sm font-semibold text-white backdrop-blur-xl">
              {logo.mark}
            </div>
          ))}
        </div>

        <div className={`relative z-10 flex h-full flex-col justify-between ${compact ? "max-w-[74%]" : "max-w-[68%] md:max-w-[58%]"}`}>
          <div className="flex items-start justify-between">
            <div className={`grid place-items-center rounded-2xl border border-white/[0.12] bg-white/[0.08] transition-all duration-500 ease-in-out ${primary ? "size-14 group-hover:border-purple-200/40 group-hover:shadow-[0_0_42px_rgba(168,85,247,0.38)]" : "size-11"}`}>
              <Icon className={primary ? "size-6 text-white" : "size-5 text-white/[0.82]"} />
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/[0.34]">0{index + 1}</span>
          </div>

          <div>
            <h3 className={`font-semibold tracking-[-0.02em] text-white ${primary ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
              {title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span key={tool} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/[0.62]">
                  {tool}
                </span>
              ))}
            </div>
            <p className={`mt-5 leading-7 text-white/[0.56] ${primary ? "text-base" : "text-sm"}`}>{description}</p>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}

function SoftwareCloud({
  logos,
  isHovered,
  x,
  y,
  primary
}: {
  logos: SoftwareLogo[];
  isHovered: boolean;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
  primary: boolean;
}) {
  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none absolute inset-0 hidden md:block"
      aria-hidden="true"
    >
      {logos.map((logo) => (
        <motion.div
          key={logo.label}
          animate={{
            y: primary ? [0, -10, 0] : [0, -4, 0],
            opacity: primary ? (isHovered ? 0.82 : 0.34) : 0.22,
            filter: primary && isHovered ? "drop-shadow(0 0 24px rgba(255,255,255,0.24))" : "drop-shadow(0 0 0 rgba(255,255,255,0))"
          }}
          transition={{
            y: {
              duration: primary ? 5.5 : 7,
              delay: logo.delay,
              repeat: Infinity,
              ease: "easeInOut"
            },
            opacity: { duration: 0.45 },
            filter: { duration: 0.45 }
          }}
          className={`absolute grid place-items-center rounded-[28px] border border-white/[0.16] bg-white/[0.08] text-white/[0.88] shadow-glass backdrop-blur-2xl transition-all duration-500 ease-in-out ${logo.className}`}
        >
          <span className="text-xl font-semibold tracking-[-0.04em] md:text-2xl">{logo.mark}</span>
          <span className="absolute bottom-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/[0.34]">
            {logo.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

function StatsCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="md:col-span-4"
    >
      <GlassCard contentClassName="relative min-h-[220px] overflow-hidden">
        <div className="absolute right-0 top-0 size-52 rounded-full bg-white/[0.06] blur-3xl" />
        <div className="relative flex h-full flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="grid size-11 place-items-center rounded-2xl border border-white/[0.12] bg-white/[0.08]">
              <Award className="size-5 text-white/[0.82]" />
            </div>
            <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">
              Design Philosophy
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/[0.56]">
              以商业目标定义画面，以审美判断筛选 AI 结果，把速度、质感和落地交付统一到同一套设计流程里。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-right">
            <div>
              <p className="text-4xl font-semibold tracking-[-0.04em] text-white">7+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/[0.42]">Years</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-[-0.04em] text-white">100+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/[0.42]">Projects</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}
