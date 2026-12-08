"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { WorksFooter } from "@/components/works-footer";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

const images = [
  { src: "/projects/my-phone/01-object.webp", alt: "My Phone: the Omni camera module set on the body, with a mountain on the screen" },
  { src: "/projects/my-phone/02-modules.webp", alt: "My Phone: two Omni modules standing, one with the camera on the corner and one with the camera bar" },
  { src: "/projects/my-phone/03-palette.webp", alt: "My Phone brand book: a grayscale primary palette and yellow, orange and purple signal colors" },
  { src: "/projects/my-phone/04-phones.webp", alt: "My Phone app on three phones: the product, Omni Camera, and camera features" },
  { src: "/projects/my-phone/05-tablet.webp", alt: "My Phone site on a tablet: The Definitive Case, with the product below the fold" },
  { src: "/projects/my-phone/06-site.webp", alt: "My Phone site: New Camera Omni Features, with the product and a list of sections" },
  { src: "/projects/my-phone/07-campaign.webp", alt: "My Phone campaign on a city billboard, the product beside a mountain photograph" },
];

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

      <div className="pb-6">
        {images.map((img) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={img.src} src={asset(img.src)} alt={img.alt} className="case-media h-auto" />
        ))}
      </div>

      <WorksFooter current="My Phone" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}
