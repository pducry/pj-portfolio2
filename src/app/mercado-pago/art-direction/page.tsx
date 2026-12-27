"use client";

import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { WorksFooter } from "@/components/works-footer";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

function GalleryImage({
  src,
  alt,
  width = 1920,
  height = 1080,
  fillCell = false,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** In two-column rows: stretch to the cell height and crop, so both images align. */
  fillCell?: boolean;
  sizes?: string;
}) {
  return (
    <div className={fillCell ? "overflow-hidden w-full h-full" : "overflow-hidden w-full"}>
      <Image
        src={asset(src)}
        alt={alt}
        width={width}
        height={height}
        className={fillCell ? "w-full h-full object-cover" : "w-full h-auto object-cover"}
        sizes={sizes}
      />
    </div>
  );
}

function ArtDirectionContent() {
  const { lang } = useLang();
  const t = translations[lang];
  const ad = t.pages.artDirection;

  return (
    <div className="case-page animate-fade-in">
      <SiteHeader />

      {/* Back */}
      <div className="case-meta px-[var(--inset)] pt-1 pb-4">
        <Link
          href="/mercado-pago"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
        >
          {t.common.backToMP}
        </Link>
      </div>

      {/* Title + meta */}
      <div className="case-meta px-[var(--inset)] border-t border-border py-4 flex flex-wrap items-baseline gap-x-10 gap-y-1">
        <span className="text-base text-foreground whitespace-nowrap">{t.projectNames["Art Direction"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.categories["Creative"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">2025–2026</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.roles["Design Manager"]}</span>
      </div>

      {/* Intro */}
      <div className="case-copy">
        <div className="max-w-xl space-y-6">
          <p className="text-base leading-snug text-foreground/70">{ad.intro1}</p>
          <p className="text-base leading-snug text-foreground/70">{ad.intro2}</p>
        </div>
      </div>

      {/* Gallery: rhythm: full / 2col / 2col / 2col / 2col / 2col / full / full / 3col / text / video */}
      <div>

        {/* 7: full width hero */}
        <Reveal className="case-media">
          <div>
            <GalleryImage src="/projects/art-direction/ad_07.png" alt="Art Direction: Portrait yellow shirt" />
          </div>
        </Reveal>

        {/* 1+2: two columns */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 lg:grid-cols-2">
            <div>
              <GalleryImage src="/projects/art-direction/ad_01.png" alt="Art Direction: NFC payment" fillCell />
            </div>
            <div>
              <GalleryImage src="/projects/art-direction/ad_02.png" alt="Art Direction: Card on plate" fillCell />
            </div>
          </div>
        </Reveal>

        {/* 4+5: two columns */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 lg:grid-cols-2">
            <div>
              <GalleryImage src="/projects/art-direction/ad_04.png" alt="Art Direction: Phone on towel" fillCell />
            </div>
            <div>
              <GalleryImage src="/projects/art-direction/ad_05.png" alt="Art Direction: Laptop lifestyle" fillCell />
            </div>
          </div>
        </Reveal>

        {/* 6+15: paired campaign portraits */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 lg:grid-cols-2">
            <div className="aspect-video lg:aspect-square">
              <GalleryImage src="/projects/art-direction/ad_06.png" alt="Art Direction: Delivery boxes" width={1672} height={941} fillCell />
            </div>
            <div className="aspect-square">
              <GalleryImage src="/projects/art-direction/ad_15.jpg" alt="Woman celebrating while holding a yellow phone with a Mercado Pago card" width={1094} height={1096} fillCell />
            </div>
          </div>
        </Reveal>

        {/* 9+10: two columns */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 lg:grid-cols-2">
            <div>
              <GalleryImage src="/projects/art-direction/ad_09.jpg" alt="Art Direction: Card pulled from a handbag" width={1384} height={1032} fillCell />
            </div>
            <div>
              <GalleryImage src="/projects/art-direction/ad_10.jpg" alt="Art Direction: Phone on a packed suitcase" width={1299} height={969} fillCell />
            </div>
          </div>
        </Reveal>

        {/* 11+12: two columns */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 lg:grid-cols-2">
            <div>
              <GalleryImage src="/projects/art-direction/ad_11.jpg" alt="Art Direction: Laptop at the airport window" width={1372} height={959} fillCell />
            </div>
            <div>
              <GalleryImage src="/projects/art-direction/ad_12.jpg" alt="Art Direction: App in hand inside a car" width={1380} height={964} fillCell />
            </div>
          </div>
        </Reveal>

        {/* 14: full width campaign graphic */}
        <Reveal className="case-media">
          <div>
            <GalleryImage src="/projects/art-direction/ad_14.png" alt="Art Direction: Mercado Pago digital account landing hero" width={2632} height={1482} />
          </div>
        </Reveal>

        {/* 16+17: full-width campaign image collections */}
        <Reveal className="case-media">
          <div>
            <GalleryImage src="/projects/art-direction/ad_16.jpg" alt="Mercado Pago campaign collage with portraits, lifestyle scenes and an investment app" width={2535} height={1164} />
          </div>
        </Reveal>
        <Reveal className="case-media">
          <div>
            <GalleryImage src="/projects/art-direction/ad_17.jpg" alt="Mercado Pago campaign collage with payments, a video call and everyday moments" width={2537} height={1160} />
          </div>
        </Reveal>

        {/* 18+19+20: exclusive three-column phone mockups */}
        <Reveal className="case-media">
          <div className="case-split grid grid-cols-1 md:grid-cols-3">
            <div>
              <GalleryImage
                src="/projects/art-direction/ad_18.jpg"
                alt="Mercado Pago phone: instant loans campaign, two people carrying a yellow sofa across a crosswalk"
                width={853}
                height={1024}
                fillCell
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div>
              <GalleryImage
                src="/projects/art-direction/ad_19.png"
                alt="Mercado Pago phone: life insurance, a father holding a sleeping baby"
                width={3000}
                height={3600}
                fillCell
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div>
              <GalleryImage
                src="/projects/art-direction/ad_20.jpg"
                alt="Mercado Pago phone: savings pots, a hand holding a phone over an open suitcase"
                width={853}
                height={1024}
                fillCell
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </Reveal>

        {/* Image generator: rationale, sits right above the Media Platform video */}
        <div className="case-copy">
          <span className="text-sm text-muted">{ad.toolLabel}</span>
          <div className="mt-6 max-w-xl space-y-6">
            <p className="text-base leading-snug text-foreground/70">{ad.tool1}</p>
            <p className="text-base leading-snug text-foreground/70">{ad.tool2}</p>
            <p className="text-base leading-snug text-foreground/70">{ad.tool3}</p>
          </div>
        </div>

        {/* Media Platform: image generator tool walkthrough video */}
        <Reveal className="case-media">
          <div>
            <video
              src={asset("/projects/art-direction/ad-media-platform.mp4")}
              autoPlay
              muted
              loop
              playsInline
              className="block h-auto w-full"
            />
          </div>
        </Reveal>

      </div>

      <WorksFooter current="Mercado Pago" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}

export default function ArtDirectionPage() {
  return <ArtDirectionContent />;
}
