"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { WorksFooter } from "@/components/works-footer";
import { CaseLink } from "@/components/case-link";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

function GalleryImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="overflow-hidden w-full">
      <Image
        src={asset(src)}
        alt={alt}
        width={width}
        height={height}
        className="w-full h-auto object-cover"
        sizes="100vw"
      />
    </div>
  );
}

type Img = { src: string; alt: string; width: number; height: number };

/** Investments carousel slides, in reading order. All 1600x843. */
const imgsInvest: readonly Img[] = [
  { src: "/projects/visual-design/vd_09.jpg", alt: "New UI Kit: investments carousel, automatic yield on the account balance", width: 1600, height: 843 },
  { src: "/projects/visual-design/vd_10.jpg", alt: "New UI Kit: investments carousel, savings jars with piggy banks", width: 1600, height: 843 },
  { src: "/projects/visual-design/vd_11.jpg", alt: "New UI Kit: investments carousel, fixed income with a calendar", width: 1600, height: 843 },
  { src: "/projects/visual-design/vd_12.jpg", alt: "New UI Kit: investments carousel, investment funds with a glass of coins", width: 1600, height: 843 },
  { src: "/projects/visual-design/vd_13.jpg", alt: "New UI Kit: investments carousel, crypto market with a stack of coins", width: 1600, height: 843 },
];

/** Auto-scrolling strip. Plays when on screen so mobile Safari actually starts the loop. */
function InvestmentsMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="overflow-hidden">
      <div
        className="flex w-max animate-marquee"
        style={{ animationPlayState: playing ? "running" : "paused" }}
      >
        {[0, 1].map((dup) =>
          imgsInvest.map((img) => (
            <div
              key={`${dup}-${img.src}`}
              className="mr-[var(--inset)] h-[9.683rem] shrink-0 lg:h-[22.011rem]"
              style={{ aspectRatio: `${img.width} / ${img.height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(img.src)}
                alt={img.alt}
                className="h-full w-auto object-cover"
              />
            </div>
          )),
        )}
      </div>
    </div>
  );
}

function VisualDesignContent() {
  const { lang } = useLang();
  const t = translations[lang];
  const vd = t.pages.visualDesign;

  return (
    <div className="case-page animate-fade-in">
      <SiteHeader />

      <div className="case-meta px-[var(--inset)] pt-1 pb-4">
        <Link
          href="/mercado-pago"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
        >
          {t.common.backToMP}
        </Link>
      </div>

      <div className="case-meta px-[var(--inset)] border-t border-border py-4 flex flex-wrap items-baseline gap-x-10 gap-y-1">
        <span className="text-base text-foreground whitespace-nowrap">New UI Kit</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.categories["Creative"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">2026</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.roles["Design Manager"]}</span>
      </div>

      <div className="case-copy">
        <div className="max-w-xl space-y-6">
          <p className="text-base leading-snug text-foreground/70">{vd.intro1}</p>
          <p className="text-base leading-snug text-foreground/70">{vd.intro2}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 px-[var(--inset)]">
        <CaseLink href="https://www.mercadopago.com.br/conta">{t.common.liveProject}</CaseLink>
      </div>

      <div>
        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_02.png"
              alt="Visual Design: Mercado Pago visual"
              width={1920}
              height={1227}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_04.png"
              alt="Visual Design: Mercado Pago visual"
              width={1920}
              height={1227}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_06.png"
              alt="Visual Design: Mercado Pago visual"
              width={2880}
              height={1841}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_07.png"
              alt="Visual Design: Mercado Pago visual"
              width={1920}
              height={1080}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_08.png"
              alt="Visual Design: Mercado Pago visual"
              width={1920}
              height={1080}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_14.png"
              alt="New UI Kit: campaign screen, money that yields every day and is always available"
              width={2000}
              height={1338}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_15.png"
              alt="New UI Kit: Conta Negócio, sell and manage your business with Point devices, a card, and management tools"
              width={654}
              height={1024}
            />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage
              src="/projects/visual-design/vd_16.png"
              alt="New UI Kit: Você tem tudo para ganhar com Mercado Pago"
              width={1024}
              height={540}
            />
          </div>
        </Reveal>

        {/* Investments carousel. Slides are 35% smaller; on mobile the strip keeps the inset frame so a slide still fits. */}
        <Reveal className="case-media case-marquee" y={0}>
          <InvestmentsMarquee />
        </Reveal>
      </div>

      <WorksFooter current="Mercado Pago" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}

export default function VisualDesignPage() {
  return <VisualDesignContent />;
}
