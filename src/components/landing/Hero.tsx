"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AppleIcon, AndroidIcon } from "@/components/icons/PlatformIcons";

const heroSlides = [
  { type: "video" as const, src: "/hero-wash-video.mp4" },
  { type: "image" as const, src: "/insta-basic.jpg", alt: "Loopr specialist machine-polishing a hatchback" },
  { type: "image" as const, src: "/insta-pro.jpg", alt: "Loopr specialist wiping down a car dashboard" },
];

function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-3xl">
      {heroSlides.map((slide, i) =>
        slide.type === "video" ? (
          <video
            key={slide.src}
            src={slide.src}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className={`object-cover transition-opacity duration-700 ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        )
      )}
      <div className="absolute inset-x-0 top-4 z-10 flex justify-center gap-1.5">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div
      id="hero"
      className="relative overflow-hidden bg-ink px-6 py-14 text-white md:px-16 scroll-mt-20"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg,transparent 30%,rgba(237,166,39,.85) 48%,rgba(237,166,39,.15) 58%,transparent 62%),linear-gradient(115deg,transparent 55%,rgba(90,94,102,.6) 63%,transparent 72%)",
        }}
      />
      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="font-serif text-[40px] leading-[1.08] md:text-[48px]">
            Set it. Forget it.
            <br />
            <span className="text-gold">Drive clean.</span>
          </h1>
          <p className="mt-3.5 max-w-[480px] text-base text-muted-lighter">
            India&rsquo;s first hyperlocal car care marketplace built for gated
            societies — on-demand washes or a subscription on quiet auto-pilot.
          </p>
          <div className="mt-5 flex flex-wrap gap-3.5">
            <span className="flex cursor-default items-center gap-3 rounded-full bg-gold px-6 py-3 text-ink">
              <AppleIcon className="h-6 w-6 shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-bold">iOS app</span>
                <span className="text-[11px] font-semibold text-ink/70">Coming soon</span>
              </span>
            </span>
            <span className="flex cursor-default items-center gap-3 rounded-full border-[1.5px] border-white px-6 py-3 text-white">
              <AndroidIcon className="h-6 w-6 shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-bold">Android app</span>
                <span className="text-[11px] font-semibold text-white/70">Coming soon</span>
              </span>
            </span>
          </div>
        </div>
        <div className="relative">
          <HeroCarousel />
          <div className="absolute inset-x-5 -bottom-6 z-10 flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-[0_12px_30px_rgba(0,0,0,.3)]">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wide text-muted-light">
                Next scheduled wash
              </div>
              <div className="mt-0.5 font-serif text-[17px] text-ink">
                Tomorrow · 7:00 AM
              </div>
            </div>
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">
              Lp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
