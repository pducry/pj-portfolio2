"use client";

import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { WorksFooter } from "@/components/works-footer";
import { asset } from "@/lib/asset";
import { useLang } from "@/components/language-provider";
import { translations } from "@/lib/translations";

type Img = { src: string; alt: string; width: number; height: number };

const imgHero: Img = {
  src: "/projects/descomplica/descomplica-1.jpg",
  alt: "Descomplica brand campaign: portrait framing the camera with both hands under orange and green light",
  width: 2400,
  height: 1600,
};

const imgStudio: Img = {
  src: "/projects/descomplica/descomplica-2.jpg",
  alt: "Descomplica brand campaign: student in a wheelchair studying on a laptop under purple light",
  width: 2400,
  height: 1600,
};

const imgStreetWall: Img = {
  src: "/projects/descomplica/descomplica-3.jpg",
  alt: "Descomplica brand campaign: student balancing on a wall in the city, looking at a phone",
  width: 1600,
  height: 2400,
};

const imgStreetRamp: Img = {
  src: "/projects/descomplica/descomplica-4.jpg",
  alt: "Descomplica brand campaign: student with yellow backpack and headphones walking down a ramp with a phone",
  width: 1600,
  height: 2400,
};

const imgNight: Img = {
  src: "/projects/descomplica/descomplica-5.jpg",
  alt: "Descomplica brand campaign: student smiling at a phone on a neon-lit subway platform",
  width: 2400,
  height: 1600,
};

const imgGuidelines: Img = {
  src: "/projects/descomplica/descomplica-6.webp",
  alt: "Descomplica brand guidelines: typography and color usage boards in green, black and white",
  width: 1920,
  height: 1080,
};

const imgPin: Img = {
  src: "/projects/descomplica/descomplica-7.webp",
  alt: "Descomplica brand: pin button with the layered d symbol",
  width: 1920,
  height: 1080,
};

const imgIllustration: Img = {
  src: "/projects/descomplica/descomplica-8.webp",
  alt: "Descomplica brand illustration: student with a laptop on an orange background",
  width: 2433,
  height: 1432,
};

const imgBillboard: Img = {
  src: "/projects/descomplica/descomplica-13.webp",
  alt: "Descomplica campaign: digital street billboard for computer engineering, a student walking past a green JCDecaux screen",
  width: 2000,
  height: 1120,
};

const imgPosters: Img = {
  src: "/projects/descomplica/descomplica-9.webp",
  alt: "Descomplica campaign: three ENEM 2020 posters, study for ENEM without leaving home",
  width: 2000,
  height: 1120,
};

const imgPlantao: Img = {
  src: "/projects/descomplica/descomplica-12.webp",
  alt: "Descomplica campaign: Plantão comic-style explosion graphic in green, orange and black",
  width: 1355,
  height: 755,
};

const imgDesignSystem: Img = {
  src: "/projects/descomplica/descomplica-10.webp",
  alt: "Desco System: design principle cards for consistency, clarity, beauty and efficiency",
  width: 2500,
  height: 1874,
};

const imgPlatform: Img = {
  src: "/projects/descomplica/descomplica-11.webp",
  alt: "Descomplica platform: student watching a recorded class on a laptop in a cafe",
  width: 2121,
  height: 1414,
};

function GalleryImage({ img, priority = false }: { img: Img; priority?: boolean }) {
  return (
    <div className="overflow-hidden w-full">
      <Image
        src={asset(img.src)}
        alt={img.alt}
        width={img.width}
        height={img.height}
        className="w-full h-auto object-cover"
        sizes="100vw"
        priority={priority}
      />
    </div>
  );
}

function TextBlock({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="case-copy">
      <div className="max-w-xl space-y-6">
        {paragraphs.map((p) => (
          <p key={p} className="text-base leading-snug text-foreground/70">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

function DescomplicaContent() {
  const { lang } = useLang();
  const t = translations[lang];
  const c = t.pages.descomplica;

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
        <span className="text-base text-foreground whitespace-nowrap">Descomplica</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.categories["Branding"]}</span>
        <span className="text-sm text-muted whitespace-nowrap">2022</span>
        <span className="text-sm text-muted whitespace-nowrap">{t.roles["Design Manager"]}</span>
      </div>

      <div className="case-copy">
        <div className="max-w-xl space-y-6">
          <p className="text-base leading-snug text-foreground/70">{c.desc1}</p>
          <p className="text-base leading-snug text-foreground/70">{c.desc2}</p>
        </div>
      </div>

      <div>
        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgHero} priority />
          </div>
        </Reveal>

        <TextBlock paragraphs={[c.brand1, c.brand2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgStudio} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgGuidelines} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgPin} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgIllustration} />
          </div>
        </Reveal>

        <TextBlock paragraphs={[c.campaign1, c.campaign2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgStreetWall} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgStreetRamp} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgBillboard} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgPosters} />
          </div>
        </Reveal>

        <TextBlock paragraphs={[c.system1, c.system2]} />

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgDesignSystem} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgPlatform} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgNight} />
          </div>
        </Reveal>

        <Reveal className="case-media">
          <div>
            <GalleryImage img={imgPlantao} />
          </div>
        </Reveal>
      </div>

      <WorksFooter current="Descomplica" />

      <p className="px-[var(--inset)] pb-8 text-sm text-muted">{t.copyright}</p>
    </div>
  );
}

export default function DescomplicaPage() {
  return <DescomplicaContent />;
}
