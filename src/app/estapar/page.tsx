"use client";

import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { WorksFooter } from "@/components/works-footer";
import { CaseLink } from "@/components/case-link";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

type Img = { src: string; alt: string; width: number; height: number };

const imgDropdown: Img = {
  src: "/projects/estapar/estapar-nav-dropdown.webp",
  alt: "Estapar website: Solutions menu with audiences (companies, cities, drivers, brands) and services",
  width: 1440,
  height: 780,
};

const imgZulLanding: Img = {
  src: "/projects/estapar/estapar-zul-landing.webp",
  alt: "Estapar website: Zul+ landing page with the app in hand and a strip of user reviews",
  width: 1440,
  height: 1880,
};

const imgZulApp: Img = {
  src: "/projects/estapar/estapar-app-section.webp",
  alt: "Estapar website: Zul+ section with a driver hero and the app's feature cards",
  width: 1440,
  height: 2025,
};

const imgArticle: Img = {
  src: "/projects/estapar/estapar-article.webp",
  alt: "Estapar website: full article page with author, photo carousel, quote, video and newsletter",
  width: 1440,
  height: 6441,
};

const imgFooter: Img = {
  src: "/projects/estapar/estapar-footer.webp",
  alt: "Estapar website: Zul+ closing screen with the app on a phone, and the site footer",
  width: 2864,
  height: 3276,
};

const imgTagZulMonitor: Img = {
  src: "/projects/estapar/estapar-tag-zul-monitor.webp",
  alt: "Estapar website: Tag Zul+ landing page on a desktop monitor, with a driver beside a car",
  width: 1024,
  height: 576,
};

function GalleryImage({ img }: { img: Img }) {
  return (
    <div className="overflow-hidden w-full">
      <Image
        src={asset(img.src)}
        alt={img.alt}
        width={img.width}
        height={img.height}
        className="w-full h-auto"
        sizes="calc(100vw - 80px)"
      />
    </div>
  );
}

function TextBlock({ label, paragraphs }: { label?: string; paragraphs: readonly string[] }) {
  return (
    <div className="case-copy">
      {label && <span className="text-sm text-muted">{label}</span>}
      <div className={label ? "mt-6 max-w-xl space-y-6" : "max-w-xl space-y-6"}>
        {paragraphs.map((p) => (
          <p key={p} className="text-base leading-snug text-foreground/70">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

function EstaparContent() {
  const { lang } = useLang();
  const t = translations[lang];
  const c = t.pages.estapar;

  return (
    <div className="case-page animate-fade-in">
      <SiteHeader />

      <div className="case-meta px-[var(--inset)] pt-1 pb-4">
        <Link
          href="/works"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
        >
          {t.common.backToWorks}
        </Link>
      </div>

      <div className="case-meta px-[var(--inset)] border-t border-border py-4 flex flex-wrap items-baseline gap-x-10 gap-y-1">
        <span className="text-base text-foreground whitespace-nowrap">Estapar</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.categories["Product Design"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">2024</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.roles["Head of Design"]}</span>
      </div>

      <div className="case-copy">
        <div className="max-w-xl space-y-6">
          <p className="text-base leading-snug text-foreground/70">{c.desc1}</p>
          <p className="text-base leading-snug text-foreground/70">{c.desc2}</p>
          <p className="text-base leading-snug text-foreground/70">{c.role1}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 px-[var(--inset)]">
        <CaseLink href="https://www.estapar.com.br">{t.common.liveProject}</CaseLink>
      </div>

      <div>
        <Reveal className="case-media">
          <div>
            <video
              src={asset("/projects/estapar/estapar-website.mp4")}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto"
            />
          </div>
        </Reveal>

        {/* Navigation: the Solutions menu that organizes the service portfolio */}
        <TextBlock paragraphs={[c.nav1, c.nav2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgDropdown} />
          </div>
        </Reveal>

        {/* Visual update: Zul+ landing page, then the app section, one after the other */}
        <TextBlock paragraphs={[c.visual1, c.visual2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgZulLanding} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgZulApp} />
          </div>
        </Reveal>

        <TextBlock paragraphs={[c.brand1, c.brand2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgArticle} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgFooter} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgTagZulMonitor} />
          </div>
        </Reveal>
      </div>

      <WorksFooter current="Estapar" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}

export default function EstaparPage() {
  return <EstaparContent />;
}
