"use client";

import type { MouseEvent } from "react";
import { useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Check, Copy, MessageCircle, Phone, Sparkles } from "lucide-react";
import { BentoPortfolio } from "@/components/BentoPortfolio";
import { GlassCard } from "@/components/GlassCard";
import { SkillsBento } from "@/components/SkillsBento";
import { StickyNav } from "@/components/StickyNav";

export default function Home() {
  const [phoneCopied, setPhoneCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glassX = useSpring(mouseX, { stiffness: 60, damping: 24, mass: 0.6 });
  const glassY = useSpring(mouseY, { stiffness: 60, damping: 24, mass: 0.6 });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left - rect.width / 2) * 0.035);
    mouseY.set((event.clientY - rect.top - rect.height / 2) * 0.035);
  }

  async function copyPhoneNumber() {
    await navigator.clipboard.writeText("15882388369");
    setPhoneCopied(true);
    window.setTimeout(() => setPhoneCopied(false), 1600);
  }

  return (
    <main id="top" onMouseMove={handleMouseMove} className="relative min-h-screen overflow-hidden bg-black text-white">
      <motion.div
        style={{ x: glassX, y: glassY }}
        className="pointer-events-none fixed left-[calc(50%_-_18rem)] top-20 h-[36rem] w-[36rem] rounded-full bg-white/[0.055] blur-3xl"
      />
      <StickyNav />

      <section className="relative flex min-h-screen items-center px-4 pb-20 pt-32">
        <motion.div style={{ y: heroY }} className="mx-auto grid max-w-[1440px] gap-10 px-2 md:grid-cols-[1.12fr_0.88fr] md:items-center md:px-6 xl:gap-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-2 text-sm text-white/[0.66] shadow-glass backdrop-blur-xl"
            >
              <Sparkles className="size-4 text-white" />
              AI 驱动的视觉进化
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl text-6xl font-semibold leading-[0.92] tracking-[-0.02em] text-white md:text-8xl"
            >
              马彬 (Ma Bin)
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-2xl text-lg leading-8 text-white/[0.58]"
            >
              AI 驱动的视觉进化 | 7年资深广告设计师
              <br />
              深耕品牌视觉、AI 绘画与计算摄影。通过 Midjourney 与 Stable Diffusion 赋能传统设计，提升 300% 的创作效率。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90">
                查看作品
              </a>
              <a href="#skills" className="rounded-full border border-white/[0.14] bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white/[0.82] backdrop-blur-xl transition hover:bg-white/[0.1]">
                能力矩阵
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="animate-float"
          >
            <GlassCard>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_35%_20%,rgba(255,255,255,0.28),transparent_22%),linear-gradient(145deg,rgba(255,255,255,0.14),rgba(255,255,255,0.03))] p-4">
                <div className="relative h-full overflow-hidden rounded-[18px] border border-white/[0.12] bg-black/[0.32] backdrop-blur-md">
                  <img
                    src="/portfolio/photo.png"
                    alt="马彬个人照片"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_18%,rgba(255,255,255,0.22),transparent_18rem),linear-gradient(to_top,rgba(0,0,0,0.62),transparent_45%)]" />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/[0.12] bg-black/[0.26] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/[0.58] backdrop-blur-xl">
                      AI Graphic Designer
                    </span>
                    <span className="size-3 rounded-full bg-white shadow-[0_0_28px_rgba(255,255,255,0.9)]" />
                  </div>
                  <div className="absolute inset-x-4 bottom-4 rounded-[20px] border border-white/[0.12] bg-black/[0.32] p-4 shadow-glass backdrop-blur-[20px]">
                    <p className="text-3xl font-semibold tracking-[-0.02em] text-white">马彬</p>
                    <p className="mt-2 text-sm leading-6 text-white/[0.62]">
                      7年资深广告设计师 / AI 视觉创作者
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>

        <a href="#work" className="absolute bottom-8 left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full border border-white/[0.12] bg-white/[0.06] text-white/[0.66] backdrop-blur-xl">
          <ArrowDown className="size-5" />
        </a>
      </section>

      <SkillsBento />
      <BentoPortfolio />

      <section id="process" className="mx-auto grid max-w-[1440px] gap-8 px-6 py-44 md:grid-cols-3 md:px-10 xl:gap-10">
        {["品牌拆解", "AI 生成", "商业精修"].map((step, index) => (
          <GlassCard key={step}>
            <p className="text-sm font-medium text-white/[0.38]">0{index + 1}</p>
            <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em]">{step}</h3>
            <p className="mt-4 text-sm leading-6 text-white/[0.54]">
              {index === 0 && "梳理品牌调性、传播场景与素材边界，先建立清晰的视觉判断标准。"}
              {index === 1 && "通过 Midjourney、Stable Diffusion 与提示词系统快速探索多方向创意。"}
              {index === 2 && "结合传统设计软件完成修图、排版、延展与交付，保证商业可用性。"}
            </p>
          </GlassCard>
        ))}
      </section>

      <section id="Contact" className="mx-auto max-w-[1440px] px-6 py-44 md:px-10">
        <GlassCard contentClassName="relative overflow-hidden p-0">
          <div className="absolute -right-20 -top-24 size-80 rounded-full bg-white/[0.08] blur-3xl" />
          <div className="absolute -bottom-32 left-12 size-72 rounded-full bg-purple-300/[0.08] blur-3xl" />
          <div className="relative grid min-h-[520px] gap-10 p-8 md:grid-cols-[1.35fr_0.9fr] md:items-center md:p-14 xl:p-16">
            <div className="flex h-full flex-col justify-center">
              <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/[0.62] shadow-glass backdrop-blur-xl">
                <MessageCircle className="size-4 text-white" />
                Book a visual collaboration
              </div>

              <h2 className="text-6xl font-semibold leading-[0.92] tracking-[-0.02em] text-white md:text-8xl">
                马彬 (Ma Bin)
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/[0.56]">
                AI Graphic Designer / 7年资深广告设计师。欢迎联系我讨论品牌视觉、AI 创意、电商设计与广告物料合作。
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="tel:15882388369"
                  className="group inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-white/[0.08] px-5 py-3 text-lg font-semibold tracking-[-0.02em] text-white shadow-glass backdrop-blur-xl transition-all duration-500 ease-in-out hover:bg-white hover:text-black"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-white/[0.1] transition group-hover:bg-black/[0.08]">
                    <Phone className="size-5" />
                  </span>
                  15882388369
                </a>

                <div className="relative w-fit">
                  <button
                    type="button"
                    onClick={copyPhoneNumber}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white/[0.78] shadow-glass backdrop-blur-xl transition-all duration-500 ease-in-out hover:bg-white/[0.12] hover:text-white"
                  >
                    {phoneCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    Copy Phone Number
                  </button>
                  <span
                    className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 rounded-full border border-white/[0.12] bg-black/[0.72] px-3 py-1 text-xs font-semibold text-white shadow-glass backdrop-blur-xl transition-all duration-300 ${
                      phoneCopied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                    }`}
                  >
                    Success!
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="group relative rounded-[32px] border border-white/[0.16] bg-white/[0.08] p-5 shadow-[0_30px_120px_rgba(255,255,255,0.12)] backdrop-blur-[20px] transition-all duration-500 ease-in-out hover:scale-[1.045] hover:shadow-[0_40px_140px_rgba(140,120,255,0.22)]">
                <div className="absolute inset-0 rounded-[32px] bg-white/[0.04] blur-xl" />
                <img
                  src="/portfolio/QR%20code.png"
                  alt="马彬微信二维码"
                  loading="lazy"
                  decoding="async"
                  className="relative size-64 rounded-[24px] border border-white/[0.22] bg-white object-cover md:size-80"
                />
                <p className="relative mt-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/[0.42]">
                  Scan WeChat QR
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>
    </main>
  );
}
