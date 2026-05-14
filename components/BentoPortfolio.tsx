"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Images, Loader2, Megaphone, ShoppingBag, WandSparkles, X } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

type PortfolioImage = {
  name: string;
  src: string;
};

type PortfolioCategory = {
  title: string;
  displayTitle: string;
  type: string;
  description: string;
  folder: string;
  imageCount: number;
  collageCount: number;
  className: string;
  visualClass: string;
  Icon: typeof CalendarDays;
};

const portfolioCategories: PortfolioCategory[] = [
  {
    title: "电商视觉",
    displayTitle: "E-COMMERCE VISUALS / 电商视觉",
    type: "E-commerce",
    description: "商品主图、详情页氛围与转化导向视觉，让产品更快进入购买语境。",
   folder: "business",
    imageCount: 34,
    collageCount: 7,
    className: "md:col-span-2 md:row-span-2",
    visualClass: "from-sky-300/24 via-white/10 to-white/6",
    Icon: ShoppingBag
  },
  {
    title: "自媒体封面",
    displayTitle: "SOCIAL COVER SYSTEM / 自媒体爆款封面",
    type: "Social Cover System",
    description: "面向点击率优化的标题层级、人物情绪与视觉钩子设计。",
    folder: "business",
    imageCount: 18,
    collageCount: 5,
    className: "md:col-span-2 md:row-span-2",
    visualClass: "from-amber-200/30 via-rose-300/12 to-white/8",
    Icon: Megaphone
  },
  {
    title: "商业设计合集",
    displayTitle: "BUSINESS DESIGN / 商业设计合集",
    type: "Business Design",
    description: "品牌视觉、活动物料、版式延展与广告设计的综合商业案例。",
    folder: "business",
    imageCount: 22,
    collageCount: 6,
    className: "md:col-span-2 md:row-span-1",
    visualClass: "from-fuchsia-300/28 via-purple-300/14 to-white/8",
    Icon: Images
  },
  {
    useEffect(() => {
  let isMounted = true;

  async function loadCollageSources() {
    const entries = await Promise.all(
      portfolioCategories.map(async (category) => {
        try {
          // 1. 这里是我们加的核心逻辑：根据 isMobile 判断后缀
          const processString = isMobile
            ? '/resize,w_400/quality,q_60'
            : '/quality,q_60';

          // 2. 拼接最终的文件夹路径
          // 注意：因为你刚才把数据里的后缀删了，所以这里 category.folder 只是 "business"
          const finalFolder = `${category.folder}/x-oss-process=image${processString}`;

          // 3. 传入拼接好的 finalFolder
          const images = await fetchCategoryImages(finalFolder);
          return [category.folder, images] as const;
        } catch {
          return [category.folder, []] as const;
        }
      })
    );

    if (isMounted) {
      setImageCache(Object.fromEntries(entries));
    }
  }

  loadCollageSources();

  return () => {
  
      if (event.key === "Escape") {
        closeGallery();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCategory]);

  async function fetchCategoryImages(folder: string) {
    const response = await fetch(`/api/portfolio-images?folder=${encodeURIComponent(folder)}`);
    if (!response.ok) throw new Error("Portfolio images failed to load.");
    const data = (await response.json()) as { images: PortfolioImage[] };
    return data.images;
  }

  async function openCategory(category: PortfolioCategory) {
    setSelectedCategory(category);
    setError(null);

    if (imageCache[category.folder]?.length) {
      return;
    }

    setIsLoading(true);
    try {
      const images = await fetchCategoryImages(category.folder);
      setImageCache((current) => ({ ...current, [category.folder]: images }));
    } catch {
      setError("没有加载到该分类的图片，请检查 public/portfolio 文件夹。");
    } finally {
      setIsLoading(false);
    }
  }

  function closeGallery() {
    setSelectedCategory(null);
    setError(null);
  }

  const galleryImages = selectedCategory ? imageCache[selectedCategory.folder] ?? [] : [];

  return (
    <section id="work" className="mx-auto max-w-[1440px] px-6 py-44 md:px-10">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/[0.38]">Portfolio Mapping</p>
          <h2 className="mt-3 max-w-4xl text-5xl font-semibold tracking-[-0.02em] text-white md:text-7xl">
            商业结果优先的沉浸式作品展示。
          </h2>
        </div>
        <p className="max-w-sm text-base leading-7 text-white/[0.48]">
          电商视觉与自媒体封面优先呈现，帮助招聘者更快看到可落地、可转化的商业能力。
        </p>
      </div>

      <div className="grid auto-rows-[276px] grid-cols-1 gap-8 md:grid-cols-4 xl:gap-10">
        {portfolioCategories.map((category, index) => {
          const collageImages = (imageCache[category.folder] ?? []).slice(0, category.collageCount);

          return (
            <motion.article
              key={category.folder}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={category.className}
            >
              <button
                type="button"
                onClick={() => openCategory(category)}
                className="block h-full w-full cursor-pointer text-left"
                aria-label={`打开${category.title}作品集`}
              >
                <GlassCard className="group h-full" contentClassName="overflow-hidden p-0">
                  <div className="relative h-full overflow-hidden rounded-[27px]">
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.visualClass}`} />
                    <ThumbnailCollage images={collageImages} title={category.title} />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/[0.18] to-black/[0.08] opacity-92 transition-all duration-500 ease-in-out group-hover:opacity-70" />
                    <div className="absolute inset-0 border border-white/[0.08]" />

                    <div className="absolute left-6 top-6 z-10 grid size-14 place-items-center rounded-2xl border border-white/[0.16] bg-black/[0.28] shadow-glass backdrop-blur-xl transition-all duration-500 ease-in-out group-hover:bg-white group-hover:text-black">
                      <category.Icon className="size-6" />
                    </div>

                    <div className="absolute right-6 top-6 z-10 rounded-full border border-white/10 bg-black/[0.35] px-4 py-1.5 text-sm font-semibold text-white/[0.78] shadow-glass backdrop-blur-xl">
                      {category.imageCount} 张
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/[0.12] bg-black/[0.34] p-6 backdrop-blur-[20px] transition-all duration-500 ease-in-out group-hover:bg-black/[0.12] group-hover:backdrop-blur-0 md:p-7">
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <span className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/[0.66]">
                          {category.type}
                        </span>
                        <WandSparkles className="size-4 text-white/[0.62]" />
                      </div>
                      <h3 className="text-3xl font-semibold tracking-[-0.02em] text-white md:text-4xl">
                        {category.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-6 text-white/[0.62] md:text-base md:leading-7">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </button>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/[0.62] p-3 backdrop-blur-[20px] md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCategory.title}作品瀑布流`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.13),transparent_34rem)]" />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto flex h-full max-w-[1440px] flex-col overflow-hidden rounded-[32px] border border-white/[0.14] bg-white/[0.08] shadow-glass backdrop-blur-2xl"
            >
              <div className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/[0.1] bg-black/[0.42] px-6 py-5 backdrop-blur-[20px] md:px-10">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/[0.42]">
                    {galleryImages.length || selectedCategory.imageCount} Works
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-white md:text-5xl">
                    {selectedCategory.displayTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeGallery}
                  className="sticky right-0 top-0 grid size-12 shrink-0 place-items-center rounded-full border border-white/[0.16] bg-black/[0.42] text-white shadow-glass backdrop-blur-[20px] transition-all duration-500 ease-in-out hover:bg-white hover:text-black"
                  aria-label="关闭作品瀑布流"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto scroll-smooth px-8 py-8 [overscroll-behavior:contain] [scrollbar-gutter:stable] md:px-10 md:py-10 xl:px-20">
                {isLoading && (
                  <div className="grid min-h-full place-items-center text-white/[0.62]">
                    <div className="text-center">
                      <Loader2 className="mx-auto mb-4 size-7 animate-spin" />
                      <p className="text-sm">正在加载作品...</p>
                    </div>
                  </div>
                )}

                {error && !isLoading && (
                  <div className="grid min-h-full place-items-center px-6 text-center text-white/[0.62]">
                    <p>{error}</p>
                  </div>
                )}

                {!!galleryImages.length && !isLoading && (
                  <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4 xl:gap-8">
                    {galleryImages.map((image, index) => (
                      <figure
                        key={image.src}
                        className="group relative mb-6 break-inside-avoid overflow-hidden rounded-[24px] border border-white/[0.12] bg-white/[0.06] shadow-[0_24px_80px_rgba(0,0,0,0.42)] transition-all duration-500 ease-in-out hover:-translate-y-2 hover:scale-[1.015] hover:border-white/[0.22] hover:shadow-[0_34px_110px_rgba(255,255,255,0.16)] xl:mb-8"
                      >
                        <img
                          src={image.src}
                          alt={`${selectedCategory.title} ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full rounded-[24px] object-cover transition-all duration-500 ease-in-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full border-t border-white/[0.1] bg-black/[0.34] px-4 py-3 opacity-0 backdrop-blur-[20px] transition-all duration-500 ease-in-out group-hover:translate-y-0 group-hover:opacity-100">
                          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-white/[0.72]">
                            <span>View Detail</span>
                            <WandSparkles className="size-3.5" />
                          </div>
                        </div>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ThumbnailCollage({ images, title }: { images: PortfolioImage[]; title: string }) {
  if (!images.length) {
    return (
      <div className="absolute inset-0 grid grid-cols-2 gap-3 p-5 opacity-70">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-[22px] bg-white/[0.09] shadow-glass" />
        ))}
      </div>
    );
  }



        return (
           <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-3 p-4">
    {images.map((image, index) => {
      // ... 你的 layout 逻辑 ...

      return (
        <div key={image.src} className={layout}>
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover rounded-2xl"
            loading="lazy"  // 
          />
        </div>
      );
    })}
  </div>
);
