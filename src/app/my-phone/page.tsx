"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { WorksFooter } from "@/components/works-footer";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

function Still({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset(src)} alt={alt} className="case-media h-auto" />
  );
}

function Pair({ left, right }: { left: { src: string; alt: string }; right: { src: string; alt: string } }) {
  return (
    <div className="case-media">
      <div className="case-split grid grid-cols-1 lg:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(left.src)} alt={left.alt} className="h-auto w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset(right.src)} alt={right.alt} className="h-auto w-full" />
      </div>
    </div>
  );
}

export default function MyPhonePage() {
  const { lang } = useLang();
  const t = translations[lang];
  const c = t.pages.myPhone;

  return (
    <div className="animate-fade-in">
      <SiteHeader />

      <div className="px-[var(--inset)] pt-1 pb-4">
        <Link href="/works" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors">
          {t.common.backToWorks}
        </Link>
      </div>

      <div className="px-[var(--inset)] border-t border-border py-4 flex flex-wrap items-baseline gap-x-10 gap-y-1">
        <span className="text-base text-foreground whitespace-nowrap">My Phone</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.categories["Product Design"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">2026</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.roles["Designer"]}</span>
      </div>

      <div className="px-[var(--inset)] py-16">
        <div className="max-w-xl space-y-6">
          <p className="text-base leading-snug text-foreground/70">{c.desc1}</p>
          <p className="text-base leading-snug text-foreground/70">{c.desc2}</p>
          <p className="text-base leading-snug text-foreground/70">{c.desc3}</p>
          <p className="text-base leading-snug text-foreground/70">{c.credit}</p>
        </div>
      </div>

      <div>
        <div className="case-media">
          <video
            src={asset("/projects/my-phone/film.mp4")}
            autoPlay
            muted
            loop
            playsInline
            className="block h-auto w-full"
            aria-label="My Phone, the Omni module turning beside the body"
          />
        </div>

        <Still
          src="/projects/my-phone/object.webp"
          alt="My Phone with the Omni camera module set on the body and a mountain on the screen"
        />

        <Pair
          left={{ src: "/projects/my-phone/detail.webp", alt: "Close view of the Omni camera lens and the flash" }}
          right={{ src: "/projects/my-phone/modules.webp", alt: "Two Omni modules standing, one with the camera on the corner and one with the camera bar" }}
        />

        <Still
          src="/projects/my-phone/bodies.webp"
          alt="Two My Phone bodies side by side, the shorter one with the corner camera and the taller one with the camera bar"
        />

        <Pair
          left={{ src: "/projects/my-phone/mark.webp", alt: "My Phone mark on its construction grid" }}
          right={{ src: "/projects/my-phone/palette.webp", alt: "My Phone brand book: a grayscale primary palette and yellow, orange and purple signal colors" }}
        />

        <Still
          src="/projects/my-phone/site.webp"
          alt="My Phone site: New Camera Omni Features, with the product and a list of sections"
        />

        <Still
          src="/projects/my-phone/tablet.webp"
          alt="My Phone site on a tablet: The phone that last long forever"
        />

        <Still
          src="/projects/my-phone/door.webp"
          alt="The My Phone mark on a frosted glass door"
        />
      </div>

      <WorksFooter current="My Phone" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}
