export type Lang = "en" | "pt";

export const translations = {
  en: {
    nav: {
      bio: "Works", playground: "Playground", contact: "About & Contact",
      version: "Portfolio Version 26.2", light: "Light", dark: "Dark",
      openMenu: "Open menu", closeMenu: "Close menu",
    },
    projectNames: { "Art Direction": "Art Direction" },
    bio: {
      label: "Bio",
      p1: "I am a design leader driven by taste and craft, amplified by AI. 20+ years shaping digital products and branding experiences, building and guiding design teams. Leading by doing, from strategy to execution.",
      p4a: "Founder of",
      p4b: ".",
      cta: "Get in touch",
      scroll: "Scroll down",
    },
    projects: { type: "Type", year: "Year", role: "Role", name: "Project's Name" },
    works: { craft: "Craft", build: "Digital Artifacts" },
    categories: {
      "Design System":   "Design System",
      "Brand Identity":  "Brand Identity",
      "Digital Product": "Digital Product",
      "Interactive":     "Interactive",
      "Product Design":  "Product Design",
      "Branding":        "Branding",
      "Creative":        "Creative System",
      "Leadership":      "Leadership",
      "Culture":         "Culture",
    },
    experience: { current: "Current", past: "Professional Experience" },
    roles: {
      "Design Manager":    "Design Manager",
      "Creative Director": "Creative Director",
      "Head of Design":    "Head of Design",
      "Design Director":   "Design Director",
      "Senior Designer":   "Senior Designer",
      "Founder":           "Founder",
      "Designer":          "Designer",
      "Creative Direction":"Creative Direction",
      "Product Design":    "Product Design",
    },
    footer: {
      skills:      "Professional Skills",
      clients:     "Clients",
      contact:     "Contact",
      recognition: "Recognition",
    },
    skills: [
      "Creative Direction",
      "Product Envisioning",
      "Team Management",
      "Visual Design & Generative AI",
      "Branding Experiences",
    ],
    playground: {
      label: "Playground",
      p1: "A space for visual experimentation, graphic design, hand-craft, calligraphy, typography, generative graphics, illustration, AI images and creative research. These are initiatives that happen in my creative adventures, driven purely by curiosity and the desire to push visual boundaries.",
    },
    contact: {
      label: "Contact",
      subtitle: "The best way to reach me is right here below.\nI personally read everything that lands in my inbox.",
    },
    about: {
      intro1:
        "With 20+ years of professional experience, I am a Brazilian/Swiss creative director working at the intersection of digital products and branding experience, from business strategy to final craft.",
      intro2a: "Fueled by curiosity, founder of",
      intro2b:
        ", a studio crafting new motion and visual solutions using GenAI for the creative industry.",
      quote:
        "I do believe in the power of craft leading by business needs, always collaborating with teams to achieve better results, whether it's concept design, a user-centered approach or leading creative teams.",
      experienceLabel: "Main experiences",
      recognitionLabel: "Recognition",
      skills: [
        "Team Management",
        "User Experience Design",
        "Branding",
        "Visual Design",
        "Product Envisioning",
        "Design Process Consulting",
        "Team Growth & Leadership",
        "Strong Sales Experience",
        "Entrepreneurial Background",
      ],
      descriptions: {
        mercadoPago:
          "Responsible for elevating design quality standards and driving creative excellence across teams. Acts as both leader and team player, fostering collaboration between design, product, and business areas. With a strong focus on visual craft and creativity, guiding the team to deliver cohesive, innovative, and impactful experiences that strengthen Mercado Livre's and Mercado Pago's brand and digital product presence.",
        rise:
          "Shaped the agency's creative vision and brought innovative concepts to life. Oversaw the strategic direction of projects, ensuring alignment with client objectives while pushing boundaries to deliver cutting-edge solutions. Led and inspired a multidisciplinary team, fostering collaboration and maintaining high creative standards.",
        meiuca:
          "Pushed the boundaries of digital design and product vision, creating visually stunning and functional products that resonate with users. Led the team in delivering exceptional digital experiences through a strategic mindset and collaborative creative environment.",
        descomplica:
          "Conducted thorough industry research to determine the direction of branding experiences and digital products. Created and led the first branding refresh, setting new positioning and values. Designed and built design systems, modular and scalable design patterns. Hired and built design teams, setting process and culture.",
        ddb:
          "Led the design team to push conventional boundaries with unique concepts and identities. Responsible for the digital global soccer account of Adidas, creating part of the design modular system. Developed the global design system for Royal Canin, including photography, iconography, and digital assets.",
        workCo:
          "Led digital product design projects for clients including Facebook and Santander. Responsible for ensuring the team's work communicates effectively with the highest quality, solving business challenges and meeting user needs across all stages of design development.",
        google:
          "Created interactive digital projects for Google's Cultural Institute, including Performing Arts With Google, a fully immersive 360° experience allowing anyone to step on stage with world-renowned actors, singers, and dancers.",
      },
    },
    common: {
      backToWorks:    "← Works",
      backToMP:       "← Mercado Pago",
      backToWorksBtn: "Back to Works",
      worksSection:   "Works",
      year:           "Year",
      role:           "Role",
      category:       "Category",
      foundations:    "Foundations",
      projects:       "Projects",
      liveProject:    "Live project",
      email:          "Email",
      password:       "Password",
      enter:          "Enter →",
      redirecting:    "Redirecting…",
      gridColumns:    "Col",
      gridGap:        "Gap",
      siteTitle:      "Pedro Julien Creative Director",
      metaDescription:
        "Brazilian/Swiss creative director with 20+ years of experience in branding, brand experience, digital products and visual identity.",
    },
    pages: {
      mercadoPago: {
        desc1: "Leading design for Mercado Pago, Latin America's largest fintech, with over 60 million active users across 7 countries. Responsible for design craft and strategic direction across product design, design systems, and motion, working at the intersection of scale, speed, and quality.",
        desc2: "UX as a business lever: design decisions at this scale touch millions of real financial interactions daily. My role is to keep quality high and intentional, directing a team of designers while staying close to the craft through prototyping, tooling, and hands-on UX and creative direction.",
      },
      motionFoundations: {
        intro1: "How Mercado Pago moves. A shared language of motion built for a product operating across 11 verticals and 7 countries, so that every transition, micro-interaction, and expressive moment feels like it comes from the same place.",
        intro2: "Motion should feel agile and reliable, starting with speed, ending with serenity. Three typologies translate design principles into behavior. The typology is chosen by the intention of the screen, not by style or technique.",
        foundations: [
          {
            label: "Gestures",
            body: "Motion responds to user gestures, confirming punctual actions and accompanying continuous interactions. Tap, long press, swipe, scroll: each gesture type has its own motion response.",
          },
          {
            label: "Stagger",
            body: "Components move in sequence to create rhythm, hierarchy, and focus. Stagger adds small delays between elements, 50ms steps for simple components, 2–3 steps for complex experiences.",
          },
          {
            label: "Skeleton",
            body: "Skeletons maintain structure and hierarchy during content loading. They appear only for dynamic content; static content loads directly on screen.",
          },
        ],
        principles: [
          {
            label: "Immediacy",
            tagline: "Functional experiences.",
            description: "Adds clarity and efficiency to the task, acting as a silent guide with immediate feedback. Motion gets out of the way and lets the product breathe.",
            examples: [
              { label: "Screen Transition", context: "Payments hub, the transition feels agile and reacts in real time." },
              { label: "Shared Element",    context: "Payment list detail, the avatar travels seamlessly between screens." },
              { label: "In-App Flow",       context: "Quick transfer, agile action with immediate confirmation." },
            ],
          },
          {
            label: "Focus",
            tagline: "Balanced experiences.",
            description: "Organizes motion around the protagonist element to create hierarchy and guide attention. When something matters, the animation makes sure the eye knows where to go. The shared element is reserved for transitions where it reinforces a real relationship between screens.",
            examples: [
              { label: "Screen Transition", context: "Cards, carousel with 180° card rotation." },
              { label: "Shared Element",    context: "Banking tab, the piggy bank guides the transition between screens." },
              { label: "Micro-interaction", context: "Activity detail, expansion with chevron feedback." },
              { label: "In-App Flow",       context: "Card request, immersive full-screen experience up to final confirmation." },
            ],
          },
          {
            label: "Immersion",
            tagline: "Expressive experiences.",
            description: "Becomes the story, using cinematic resources to generate presence and depth. For high-value emotional moments: onboarding, celebrations, premium product reveals. Expressive illustration can take center stage and fill the entire screen in celebrations, special states, or high emotional-value moments.",
            examples: [
              { label: "Screen Transition", context: "Scoring, the transition highlights and celebrates the user's milestone." },
              { label: "Shared Element",    context: "Credit card onboarding, the card expands creating an atmosphere of prestige." },
              { label: "In-App Flow",       context: "Bill payment, accompanying the user through to final confirmation." },
            ],
          },
        ],
      },
      artDirection: {
        intro1: "A unified visual identity for Mercado Pago, built simultaneously across photography, iconography, and 3D. The work consolidates and evolves the brand's creative language across formats and markets, ensuring every touchpoint feels coherent, intentional, and unmistakably on-brand at the scale of Latin America's largest fintech.",
        intro2: "Art direction operating across live campaign photography, AI-assisted 3D assets, and iconographic systems. Spanning 11 verticals and 7 countries, the project defines how the brand looks and feels wherever it appears, from product screens to campaign visuals.",
        toolLabel: "Image generator",
        tool1: "Art direction only scales if it can be reproduced without the art director in the room. So the rules defined during the project, category, audience, theme, camera angle and framing, were turned into an image generator inside Fury, Mercado Libre's internal platform, available to the whole UX team.",
        tool2: "The UX rationale is guided choice over blank prompt. Instead of writing free text and hoping for the best, the designer picks a category such as fintech photography, 3D or 2D illustration, then an audience, individuals or sellers, then a narrative theme: movement, growth, control and security. Each step narrows the output toward the brand's visual language.",
        tool3: "Advanced filters expose the photographic grammar the guidelines already defined, from nadir to overhead shot, from wide to close framing, so that consistency is a default rather than a review comment. One tool, one set of rules, for 11 verticals and 7 countries, and on-brand imagery becomes something every designer can produce.",
      },
      visualDesign: {
        intro1: "The visual and creative evolution of Mercado Pago's aesthetic language, from product surfaces to campaign pages to the hardware itself. A shift toward a louder, more confident brand: yellow as the field, type as the voice, and the Point as a designed object.",
        intro2: "The work tightens how the brand looks and feels at the scale of Latin America's largest fintech. Bold headlines, saturated yellow fields, and a product UI that treats rates, devices, and checkout as one system, so every surface, from a rates page to a Point Smart screen, speaks with the same weight.",
      },
      mpcraft: {
        intro1: "A leadership development program designed for Mercado Pago's design team leads, built on a simple conviction: collective quality is a system, not a talent. MPCraft creates the conditions for design excellence to emerge consistently, not occasionally: rituals, language, and shared practice.",
        intro2: "The program operates across two tracks. The craft track develops visual judgment and AI fluency across the full team. The leadership track shapes how design leads build, prototype, and influence, grounding the builder archetype not in aspiration but in daily practice.",
        pillarsLabel: "Leadership Pillars",
        initiativesLabel: "Initiatives",
        ritualsLabel: "Rituals",
        pillars: [
          {
            label: "Craft Obsession",
            body: "Leaders model excellence through critical judgment, not by doing the team's work. Constant reference study, design decision debate, and an uncompromising eye for quality at every detail.",
          },
          {
            label: "Hands-On Leadership",
            body: "Design leaders who stop designing lose context and credibility. Prototyping, AI exploration, and proof-of-concept building are leadership acts: leading through example, not discourse.",
          },
          {
            label: "Radical Collaboration",
            body: "The best work emerges from perspective collision. Leadership creates environments where design, product, engineering, and data intersect, shifting from who had the idea to how to build the best solution.",
          },
          {
            label: "Innovation Through Making",
            body: "Innovation is a consequence of experimentation. More doing, less discussing. Leaders build clarity by building, using uncertainty as motivation, not as an excuse for inaction.",
          },
        ],
        initiatives: [
          {
            label: "AIAD",
            body: "AI-driven art direction with rational foundations. Structured briefing, reference mapping, intentional prompting, and rational validation: a repeatable framework for AI-assisted creative decisions.",
          },
          {
            label: "AIUD",
            body: "AI as co-pilot in user research, compressing the cycle between field work and design decisions. Faster synthesis, sharper insight, more time for design.",
          },
          {
            label: "Builder Sprint",
            body: "Monthly sessions where leaders construct prototypes, systems, or tools alongside teams. Not delegated. Built together.",
          },
        ],
        agenticLabel: "Agentic Leadership",
        agenticIntro: "The next layer of MPCraft is operational: AI agents embedded in how leadership works day-to-day: not as productivity tools, but as co-pilots that extend the design leader's thinking, speed, and reach.",
        agentic: [
          {
            label: "Systemic Thinking",
            body: "Agents that map dependencies, surface patterns across projects, and model consequences before decisions are made. Leadership that thinks in systems: how a choice in one vertical reverberates across nine others, how a design decision today shapes engineering cost next quarter. Clarity built before the meeting, not during it.",
          },
          {
            label: "Framework Generation",
            body: "Moving from blank-canvas frameworks to AI-assisted scaffolding. Agents generate starting structures grounded in real project data, challenge inherited assumptions, and propose new mental models before the team commits to a direction. The goal is not to remove thinking but to start further ahead.",
          },
          {
            label: "Handoff Acceleration",
            body: "Agents that compress the gap between design decisions and implementation. Auto-generated specs, design rationale translated into engineering language, edge cases surfaced before review. Fewer cycles of back-and-forth. More time building the right thing, less time clarifying what was meant.",
          },
          {
            label: "Ideation at Volume",
            body: "Leaders who use AI to dramatically increase the density of ideas before converging. Not to replace judgment, but to multiply the starting surface area so the best ideas have a real chance of emerging. The constraint shifts from how many ideas can we generate to which ones are actually worth pursuing.",
          },
        ],
        rituals: [
          {
            label: "Design Tasting",
            duration: "45 min · weekly",
            body: "One reference. One guided discussion. One shared criterion, applied to real work. Not an inspiration board: a weekly session where the team dissects a single piece across typography, photography, motion, or editorial design. The question is never 'do you like it?' but 'why does it work, and what does it teach us?' Over time, the accumulated vocabulary becomes the team's shared creative language: the standard the work is measured against.",
          },
          {
            label: "UX Critique",
            duration: "45 min · monthly",
            body: "Team work meets structured diagnosis. Before each session, AI runs a category-based analysis of the work under review: heuristics, benchmarks, accessibility, business rationale, assumptions. The critique itself converts subjective reactions into defensible, documented decisions. Over time, patterns emerge across projects: feedback stops being individual opinion and becomes institutional knowledge the team can build on.",
          },
          {
            label: "Skill Drop",
            duration: "Async · monthly",
            body: "10 minutes of context, live demonstration, and measurable result. Via Loom, posted directly to Slack. No slides, no meetings. Each drop shows a real workflow improvement from an active project: what the problem was, how AI changed the approach, what the outcome looked like. The format compounds: a growing library of team-built techniques anyone can adapt. Evidence of fluency, not performance of fluency.",
          },
          {
            label: "AI Workflows Clinic",
            duration: "Monthly · Team Leads",
            body: "Each Team Lead documents and shares a real AI-assisted workflow from a live project. Not a tutorial, but a transparent account of how AI changed how they worked, where it helped, and where it didn't. Leadership through example: the goal is to show AI fluency in practice, building a shared evidence base of what AI actually changes at this scale, with these constraints.",
          },
          {
            label: "AI Pair Design",
            duration: "Monthly · Team Leads",
            body: "Leaders prototype directly with AI and make the process visible to their teams. A raw working session, not a polished demo. The output is both the artifact and the thinking behind it: teams see how a leader breaks down a problem, prompts, iterates, and decides. Builder spirit in practice: building to learn, not building to present.",
          },
        ],
      },
      uxEvolve: {
        intro1: "UxEvolve is Mercado Pago's annual UX summit, an internal gathering that brings the entire product design team together to look back at a year of work and forward at what's next. Part celebration, part working session: a space to share craft, align on where the discipline is heading, and recognize the effort behind the year's shipped work.",
        intro2: "Structured as a series of short talks interwoven with cinematic separators, motion, and a shared visual identity, the summit's format is itself a piece of design: every transition, every slide, treated with the same care as the product work it celebrates.",
        hostsLabel: "Hosted by",
        agendaLabel: "Agenda",
        visualLabel: "Visual Identity",
        conceptLabel: "The Concept",
        conceptText: "The visual concept started by mapping the event's themes and translating them into a single system built to move at the pace of the summit itself: a dynamic grid and generous negative space, flexible enough to hold seven different talks under one voice. The result reads as dynamism and modernity: a language designed to energize a team of roughly 500 people.",
        separatorsLabel: "Separators",
        separatorsText: "Motion loops open each talk and set the pace of the summit. The same backgrounds carry over into the slides, so the deck and the transitions read as one piece.",
        evolutionLabel: "The Evolution",
        evolutionText: "Beyond the event itself, UxEvolve marks a shift in how the team works: raising the bar for craft quality and sharpening design taste across every deliverable. It also signals the evolution toward a unified design role: no longer separating content from visual design, but encouraging every designer to own both as a single practice.",
        hosts: [
          { name: "Julia Lima", role: "Expert" },
          { name: "Leandro Di Pasquale", role: "Sr. Director" },
          { name: "Debora Lambrechts", role: "Sr. Manager" },
        ],
        talks: [
          { label: "Design Principles", speakers: "Nacho Bogo" },
          { label: "Design System", speakers: "Gae, Mavi" },
          { label: "Landings & Desktop", speakers: "Vale Slo, Lucho, Pedro Julien" },
          { label: "Design Tasting", speakers: "Julio Gómez" },
          { label: "MELI Studio", speakers: "Ernest" },
          { label: "AI Prototyping", speakers: "Fratín" },
          { label: "Andes Converter", speakers: "Santi Camargo, Sol Kiernan" },
        ],
      },
      sute: {
        desc1: "Sute is a digital product built to bring order to complex information landscapes, taking what is normally dense, fragmented data and making it feel calm, navigable, and human.",
        desc2: "I led the design end-to-end alongside a small, focused team. The work spanned foundational research and product strategy, information architecture, the full UI system, motion principles, and the editorial tone that runs through every screen.",
        desc3: "Restrained type, deliberate negative space, and a quiet palette anchor the product. The visual language stays intentionally subdued so that the data, decisions, and the people using it remain the loudest voices in the room.",
      },
      artas: {
        desc1: "Artas is a social art platform that reimagines how visual art is discovered and shared online. Instead of a flat grid gallery, it opens with an immersive 3D spatial navigation experience: a starfield universe where artworks float as explorable nodes.",
        desc2: "Built with Three.js and Unreal Bloom post-processing, full WebGL pipeline with a 10,000-particle starfield. 6,100+ lines of handcrafted vanilla JS, modular ES6 architecture, Firebase backend. Zero frameworks, zero bundlers.",
        desc3a: "The entire project was designed and built using ",
        desc3b: "AI and Claude Code",
        desc3c: " as the primary development tool, an experiment in human + AI co-creation at every stage, from concept to shipped product.",
      },
      caju: {
        desc1:      "Caju is one of Brazil's leading corporate benefits platforms. Working through Meiuca, we led the redesign of its app and web portal, evolving the product experience to match the energy of the brand.",
        desc2:      "The work established a new visual language and design system foundations: color, typography, iconography, spacing and component tokens, bringing consistency across the employee app and the corporate dashboard.",
        desc3:      "The system was built for personalization, with theming capabilities that let the interface flex across brand moments and contexts without losing coherence, from onboarding to daily transactions.",
        descMobile: "Redesign of Caju's benefits app: new visual language, design system foundations and a themeable, personalizable interface.",
        lead1:      "As team lead, I proposed and drove the visual revamp, bringing more creativity into the product while keeping its growth organized as the platform scaled exponentially.",
        lead2:      "Leading meant setting direction and pace: aligning designers, product and engineering around a single visual language, and turning brand energy into shippable product decisions.",
        dyn1:       "I ran recurring creative dynamics with the team, sessions designed to move ideas into shipped product fast, aimed directly at the metrics that matter.",
        dyn2:       "Every cycle targeted activation, time in product, recommendation and satisfaction, measured, reviewed and fed back into the next round of design work.",
        kpisTitle:  "Impact",
        kpis: [
          { value: "+38%", label: "Activation" },
          { value: "+27%", label: "Time in product" },
          { value: "+21 pts", label: "Recommendation (NPS)" },
          { value: "92%", label: "Satisfaction (CSAT)" },
        ],
        kpisNote:   "12 months post-rollout (2024) vs. 2023 baseline, in line with benchmarks for app redesigns in the benefits and fintech segment.",
        scale1:     "The design system foundations made that growth sustainable: new squads, new benefit lines and new brand moments could ship fast without fragmenting the experience.",
      },
      combustion: {
        desc:       "Rebranding of a São Paulo-based sound design studio with a strong international presence. A new visual identity built to match the weight and reach of their work, bold, precise and unmistakably sonic.",
        descMobile: "Rebranding of a São Paulo-based sound design studio, bold, precise and unmistakably sonic.",
      },
      mude: {
        desc1:       "Mude is a Brazilian well-being ecosystem built around one idea: turning cities into spaces for wellness. Through the app and its outdoor spaces it offers free yoga, fitness, meditation and sports, live and on demand, funded by partner brands rather than by the people who practice.",
        desc2:       "As Head of Design, I led the redesign of the app experience: a calmer, more editorial product that organizes practice into journeys and seasons, connects people to in-person experiences, and makes healthy habits feel effortless to start and to keep.",
        experience1: "Onboarding asks for a commitment before it asks for data. Press and hold for five seconds, say what matters most right now, and the experience is customized from there. Journeys, seasons and live experiences give practice a narrative instead of a checklist.",
        onboardingVideo: "Onboarding and personalization in the Mude app",
        identity1:   "The identity sets the tone. A soft serif for the moments that ask for presence, a plain grotesk for everything functional, and a single vivid yellow reserved for the next step. Light surfaces for orientation, dark surfaces for immersion.",
        system1:     "Underneath, a component system keeps the product consistent across light and dark: navigation, cards, players and calls to action defined once and reused everywhere, so the team can ship new journeys without redesigning the app.",
      },
      descomplica: {
        desc1:      "Descomplica is one of Brazil's leading education startups, born to democratize access to quality learning through technology. What started as online exam prep grew into a full education platform, reaching students at scale across the country with an approach that challenges how traditional education looks, sounds and feels.",
        desc2:      "As Design Manager from 2019 to 2024, I led design across brand and product: product design, the strategy and execution of landing pages, and the creation and organization of the design teams. The mandate was evolution, raising the bar on brand perception and on the quality of the creative visual output.",
        brand1:     "The work began with thorough industry research to understand where the brand should stand, what education in Brazil was missing and what it could become.",
        brand2:     "From that research I created and led the company's first branding refresh: a new positioning and a new set of values, translated into a visual world that is bold, diverse and unapologetically young. The goal was a clear step up in how the brand is perceived, from a course provider to a brand students want to be part of.",
        campaign1:  "The brand had to live where students live: on the street, on the phone, on the way to somewhere. The campaign imagery embraces color, movement and real people, turning studying into something that belongs to everyday life rather than to a classroom.",
        campaign2:  "That same language had to convert. I owned the strategy and execution of the landing pages, the point where brand meets acquisition: structure, messaging hierarchy, visual system and iteration cycles built around what actually moved enrollment.",
        system1:    "On the product side, I drove the design of the learning platform and built the design systems behind it: modular, scalable patterns that let branding, landing pages and digital product move fast without losing coherence.",
        system2:    "None of it holds without people. I hired, created and organized the design teams, defining roles, rituals and critique culture, so that the level of craft kept rising as the company grew, and brand and product kept evolving together.",
      },
      myPhone: {
        desc1: "My Phone is a modular phone designed as two precise parts. The Omni camera sits on the body, or beside it, so the object can be rearranged instead of sealed into a single slab.",
        desc2: "The identity stays almost silent. A grayscale runs from ink to paper, and three signal colors are kept for the moments that need a voice. The same quiet carries the interface: plain type, wide space, and the product shown at the scale of the hand.",
        desc3: "The case brings the object, the brand system and the surfaces around them into one language: the phone, the app, the site and the campaign that puts the product in the city.",
        credit: "Credits to Andrey Avgust, for the product design shown here.",
      },
      estapar: {
        desc1: "Estapar is one of Brazil's largest parking and urban mobility companies, operating parking facilities, on-street solutions and digital services for drivers, businesses and cities across the country.",
        desc2: "Redesign of the company's website. The work brings a clearer structure to a broad portfolio of services, a more confident visual language and a mobile-first experience, turning the site into a real entry point for drivers, partners and businesses.",
        role1: "As Head of Design I led the redesign of the company's portal end to end: information architecture, visual language and the design of every page, from the navigation to the article templates.",
        nav1:  "The first problem was structure. Estapar's portfolio ranges from parking and monthly plans to reservations, the Zul+ app and electric charging, and each service spoke to a different audience through the same front door.",
        nav2:  "The navigation was rebuilt around who is visiting: companies, cities, drivers and brands. Each audience finds its own path to the services, with search as a shortcut for anyone who already knows what they came for.",
        visual1: "The visual update moves the brand away from the look of a parking operator. Large, confident typography, photography of real people on the move and the product shown in hand, at the size and rhythm of a phone screen.",
        visual2: "Zul+ gets the space of a product of its own inside the portal: a dedicated landing page, feature by feature, built to take the visitor from curiosity to download.",
        brand1: "Underneath it all is a repositioning: from a company that runs parking lots to a company that moves the city. The portal carries that shift, with content, news and services that speak of mobility rather than parking spaces.",
        brand2: "Articles, updates and newsletter live in the same system as the services, so the portal keeps working as a channel between releases, not only as a catalog.",
      },
    },
    copyright: "© Pedro Julien 2026",
  },
  pt: {
    nav: {
      bio: "Trabalhos", playground: "Playground", contact: "Sobre & Contato",
      version: "Portfólio Versão 26.2", light: "Claro", dark: "Escuro",
      openMenu: "Abrir menu", closeMenu: "Fechar menu",
    },
    projectNames: { "Art Direction": "Direção de Arte" },
    bio: {
      label: "Bio",
      p1: "Sou um líder de design guiado por repertório e craft, potencializado por IA. Mais de 20 anos moldando produtos digitais e experiências de marca, formando e conduzindo times de design. Lidero fazendo, da estratégia à execução.",
      p4a: "Fundador da",
      p4b: ".",
      cta: "Entre em contato",
      scroll: "Role para baixo",
    },
    projects: { type: "Tipo", year: "Ano", role: "Cargo", name: "Nome do Projeto" },
    works: { craft: "Craft", build: "Artefatos Digitais" },
    categories: {
      "Design System":   "Sistema de Design",
      "Brand Identity":  "Identidade de Marca",
      "Digital Product": "Produto Digital",
      "Interactive":     "Interativo",
      "Product Design":  "Design de Produto",
      "Branding":        "Branding",
      "Creative":        "Sistema Criativo",
      "Leadership":      "Liderança",
      "Culture":         "Cultura",
    },
    experience: { current: "Atual", past: "Experiência Profissional" },
    roles: {
      "Design Manager":    "Gerente de Design",
      "Creative Director": "Diretor Criativo",
      "Head of Design":    "Head de Design",
      "Design Director":   "Diretor de Design",
      "Senior Designer":   "Designer Sênior",
      "Founder":           "Fundador",
      "Designer":          "Designer",
      "Creative Direction":"Direção Criativa",
      "Product Design":    "Design de Produto",
    },
    footer: {
      skills:      "Habilidades",
      clients:     "Clientes",
      contact:     "Contato",
      recognition: "Reconhecimento",
    },
    skills: [
      "Direção Criativa",
      "Visão de Produto",
      "Gestão de Times",
      "Design Visual & IA Generativa",
      "Experiências de Branding",
    ],
    playground: {
      label: "Playground",
      p1: "Um espaço de experimentação visual, design gráfico, hand-craft, caligrafia, tipografia, gráficos generativos, ilustração, imagens com IA e pesquisa criativa. São iniciativas que acontecem nas minhas aventuras criativas, movidas pela curiosidade e pelo desejo de expandir os limites visuais.",
    },
    contact: {
      label: "Contato",
      subtitle: "A melhor forma de falar comigo está aqui embaixo.\nLeio pessoalmente tudo que chega na minha caixa de entrada.",
    },
    about: {
      intro1:
        "Com mais de 20 anos de experiência profissional, sou um diretor criativo brasileiro e suíço. Atuo na interseção entre produtos digitais e experiência de marca, da estratégia de negócio ao craft final.",
      intro2a: "Movido pela curiosidade, fundador da",
      intro2b:
        ", um estúdio que cria novas soluções de motion e visual usando GenAI para a indústria criativa.",
      quote:
        "Acredito no poder do craft guiado pelas necessidades do negócio, sempre colaborando com os times para alcançar melhores resultados, seja no design conceitual, em uma abordagem centrada no usuário ou na liderança de times criativos.",
      experienceLabel: "Principais experiências",
      recognitionLabel: "Reconhecimento",
      skills: [
        "Gestão de Times",
        "Design de Experiência do Usuário",
        "Branding",
        "Design Visual",
        "Visão de Produto",
        "Consultoria em Processo de Design",
        "Crescimento e Liderança de Times",
        "Forte Experiência em Vendas",
        "Background Empreendedor",
      ],
      descriptions: {
        mercadoPago:
          "Responsável por elevar os padrões de qualidade de design e impulsionar a excelência criativa em toda a organização. Atua como líder e membro do time, promovendo a colaboração entre design, produto e áreas de negócio. Com forte foco em craft visual e criatividade, guia o time para entregar experiências coesas, inovadoras e impactantes que fortalecem a presença de marca e produto digital do Mercado Livre e Mercado Pago.",
        rise:
          "Moldou a visão criativa da agência e trouxe conceitos inovadores à vida. Supervisionou a direção estratégica dos projetos, garantindo alinhamento com os objetivos dos clientes e ultrapassando limites para entregar soluções de ponta. Liderou e inspirou um time multidisciplinar, promovendo colaboração e mantendo altos padrões criativos.",
        meiuca:
          "Empurrou os limites do design digital e da visão de produto, criando produtos visualmente impressionantes e funcionais que ressoam com os usuários. Liderou o time na entrega de experiências digitais excepcionais através de uma mentalidade estratégica e ambiente criativo colaborativo.",
        descomplica:
          "Conduziu pesquisas aprofundadas do setor para determinar a direção das experiências de branding e produtos digitais. Criou e liderou o primeiro rebranding da empresa, estabelecendo novo posicionamento e valores. Projetou e construiu design systems, padrões modulares e escaláveis. Contratou e construiu times de design, estabelecendo processos e cultura.",
        ddb:
          "Liderou o time de design para ultrapassar limites convencionais com conceitos e identidades únicos. Responsável pela conta global de futebol digital da Adidas, criando parte da estrutura do sistema de design modular. Desenvolveu o design system global para a Royal Canin, incluindo fotografia, iconografia e assets digitais.",
        workCo:
          "Liderou projetos de design de produto digital para clientes como Facebook e Santander. Responsável por garantir que o trabalho do time comunicasse com efetividade e alta qualidade, solucionando desafios de negócio e atendendo às necessidades dos usuários em todas as etapas do desenvolvimento.",
        google:
          "Criou projetos digitais interativos para o Instituto Cultural do Google, incluindo o Performing Arts With Google, uma experiência imersiva em 360° que permite a qualquer pessoa subir ao palco com atores, cantores e dançarinos de renome mundial.",
      },
    },
    common: {
      backToWorks:    "← Trabalhos",
      backToMP:       "← Mercado Pago",
      backToWorksBtn: "Voltar",
      worksSection:   "Trabalhos",
      year:           "Ano",
      role:           "Cargo",
      category:       "Categoria",
      foundations:    "Fundamentos",
      projects:       "Projetos",
      liveProject:    "Ver projeto",
      email:          "E-mail",
      password:       "Senha",
      enter:          "Entrar →",
      redirecting:    "Redirecionando…",
      gridColumns:    "Col",
      gridGap:        "Espaço",
      siteTitle:      "Pedro Julien Diretor Criativo",
      metaDescription:
        "Diretor criativo brasileiro e suíço com mais de 20 anos de experiência em branding, brand experience, produtos digitais e identidade visual.",
    },
    pages: {
      mercadoPago: {
        desc1: "Liderando design no Mercado Pago, a maior fintech da América Latina, com mais de 60 milhões de usuários ativos em 7 países. Responsável pelo craft de design e direção estratégica em product design, design systems e motion, trabalhando na interseção de escala, velocidade e qualidade.",
        desc2: "UX como alavanca de negócio: decisões de design nessa escala impactam milhões de interações financeiras reais diariamente. Meu papel é manter a qualidade alta e intencional, dirigindo um time de designers enquanto permaneço próximo ao craft por meio de prototipagem, tooling e direção criativa hands-on.",
      },
      motionFoundations: {
        intro1: "Como o Mercado Pago se move. Uma linguagem compartilhada de motion construída para um produto que opera em 11 verticais e 7 países, para que cada transição, micro-interação e momento expressivo pareça vir do mesmo lugar.",
        intro2: "O motion deve parecer ágil e confiável, começando com velocidade e terminando com serenidade. Três tipologias traduzem princípios de design em comportamento. A tipologia é escolhida pela intenção da tela, não por estilo ou técnica.",
        foundations: [
          {
            label: "Gestos",
            body: "O motion responde aos gestos do usuário, confirmando ações pontuais e acompanhando interações contínuas. Tap, long press, swipe, scroll: cada tipo de gesto tem sua própria resposta de motion.",
          },
          {
            label: "Stagger",
            body: "Componentes se movem em sequência para criar ritmo, hierarquia e foco. O stagger adiciona pequenos atrasos entre elementos: passos de 50ms para componentes simples, 2 a 3 passos para experiências complexas.",
          },
          {
            label: "Skeleton",
            body: "Skeletons mantêm estrutura e hierarquia durante o carregamento de conteúdo. Aparecem apenas para conteúdo dinâmico; conteúdo estático carrega diretamente na tela.",
          },
        ],
        principles: [
          {
            label: "Imediatividade",
            tagline: "Experiências funcionais.",
            description: "Adiciona clareza e eficiência à tarefa, agindo como guia silencioso com feedback imediato. O motion sai do caminho e deixa o produto respirar.",
            examples: [
              { label: "Transição de Tela",       context: "Payments hub, a transição parece ágil e reage em tempo real." },
              { label: "Elemento Compartilhado",   context: "Payment list detail, o avatar viaja suavemente entre as telas." },
              { label: "Fluxo In-App",             context: "Quick transfer, ação ágil com confirmação imediata." },
            ],
          },
          {
            label: "Foco",
            tagline: "Experiências equilibradas.",
            description: "Organiza o motion em torno do elemento protagonista para criar hierarquia e guiar a atenção. Quando algo importa, a animação garante que o olho saiba para onde ir. O shared element é reservado para transições onde reforça uma relação real entre telas.",
            examples: [
              { label: "Transição de Tela",       context: "Cards, carrossel com rotação de 180° do cartão." },
              { label: "Elemento Compartilhado",   context: "Banking tab, o porquinho-cofrinho guia a transição entre telas." },
              { label: "Micro-interação",          context: "Activity detail, expansão com feedback de chevron." },
              { label: "Fluxo In-App",             context: "Card request, experiência full-screen imersiva até a confirmação final." },
            ],
          },
          {
            label: "Imersão",
            tagline: "Experiências expressivas.",
            description: "Torna-se a história, usando recursos cinematográficos para gerar presença e profundidade. Para momentos emocionais de alto valor: onboarding, celebrações, reveals de produtos premium. A ilustração expressiva pode ocupar o centro e preencher toda a tela em celebrações, estados especiais ou momentos de alto valor emocional.",
            examples: [
              { label: "Transição de Tela",       context: "Scoring, a transição destaca e celebra o marco do usuário." },
              { label: "Elemento Compartilhado",   context: "Credit card onboarding, o cartão se expande criando uma atmosfera de prestígio." },
              { label: "Fluxo In-App",             context: "Bill payment, acompanhando o usuário até a confirmação final." },
            ],
          },
        ],
      },
      artDirection: {
        intro1: "Uma identidade visual unificada para o Mercado Pago, construída simultaneamente em fotografia, iconografia e 3D. O trabalho consolida e evolui a linguagem criativa da marca em formatos e mercados, garantindo que cada ponto de contato seja coerente, intencional e inegavelmente alinhado à marca na escala da maior fintech da América Latina.",
        intro2: "Direção de arte atuando em fotografia de campanha ao vivo, assets 3D assistidos por IA e sistemas iconográficos. Abrangendo 11 verticais e 7 países, o projeto define como a marca se apresenta onde quer que apareça, das telas do produto aos visuais de campanha.",
        toolLabel: "Gerador de imagens",
        tool1: "Direção de arte só escala se puder ser reproduzida sem o diretor de arte na sala. Por isso as regras definidas durante o projeto, categoria, público, tema, ângulo e enquadramento de câmera, viraram um gerador de imagens dentro do Fury, a plataforma interna do Mercado Livre, disponível para todo o time de UX.",
        tool2: "O racional de UX é escolha guiada em vez de prompt em branco. Em vez de escrever texto livre e torcer pelo resultado, o designer escolhe uma categoria, como fotografia fintech, ilustração 3D ou 2D, depois um público, pessoas ou vendedores, e então um tema narrativo: movimento, crescimento, controle e segurança. Cada etapa afunila o resultado para a linguagem visual da marca.",
        tool3: "Os filtros avançados expõem a gramática fotográfica que as diretrizes já definiam, do nadir ao plano zenital, do enquadramento aberto ao fechado, para que a consistência seja padrão e não um comentário de revisão. Uma ferramenta, um conjunto de regras, para 11 verticais e 7 países, e imagem on-brand vira algo que qualquer designer consegue produzir.",
      },
      visualDesign: {
        intro1: "A evolução visual e criativa da linguagem estética do Mercado Pago, das superfícies de produto às páginas de campanha até o hardware. Um movimento em direção a uma identidade mais assertiva: o amarelo como campo, a tipografia como voz, e o Point como objeto de design.",
        intro2: "O trabalho aperta como a marca se apresenta na escala da maior fintech da América Latina. Títulos ousados, campos de amarelo saturado e uma UI de produto que trata taxas, dispositivos e checkout como um só sistema, para que cada superfície, de uma página de taxas à tela do Point Smart, fale com o mesmo peso.",
      },
      mpcraft: {
        intro1: "Um programa de desenvolvimento de liderança criado para os design leads do Mercado Pago, construído sobre uma convicção simples: qualidade coletiva é sistema, não talento. O MPCraft cria as condições para que a excelência em design emerja de forma consistente, não ocasional: rituais, linguagem e prática compartilhada.",
        intro2: "O programa opera em duas frentes. A trilha de craft desenvolve julgamento visual e fluência em IA em todo o time. A trilha de liderança forma como os design leads constroem, prototipam e influenciam, ancorando o arquétipo de builder não em aspiração, mas em prática diária.",
        pillarsLabel: "Pilares de Liderança",
        initiativesLabel: "Iniciativas",
        ritualsLabel: "Rituais",
        agenticLabel: "Liderança Agêntica",
        agenticIntro: "A próxima camada do MPCraft é operacional: agentes de IA integrados ao dia a dia da liderança: não como ferramentas de produtividade, mas como co-pilotos que ampliam o pensamento, a velocidade e o alcance do design leader.",
        agentic: [
          {
            label: "Pensamento Sistêmico",
            body: "Agentes que mapeiam dependências, identificam padrões entre projetos e modelam consequências antes das decisões serem tomadas. Liderança que pensa em sistemas: como uma escolha em uma vertical reverbera em outras nove, como uma decisão de design hoje impacta o custo de engenharia no próximo trimestre. Clareza construída antes da reunião, não durante ela.",
          },
          {
            label: "Geração de Frameworks",
            body: "Sair de frameworks de tela em branco para scaffolding assistido por IA. Agentes geram estruturas de partida fundamentadas em dados reais do projeto, desafiam premissas herdadas e propõem novos modelos mentais antes de o time se comprometer com uma direção. O objetivo não é remover o pensamento, e sim começar mais à frente.",
          },
          {
            label: "Aceleração de Handoff",
            body: "Agentes que comprimem o gap entre decisões de design e implementação. Specs geradas automaticamente, racional de design traduzido para linguagem de engenharia, edge cases identificados antes da revisão. Menos ciclos de ida e volta. Mais tempo construindo a coisa certa, menos tempo explicando o que foi pensado.",
          },
          {
            label: "Ideação em Volume",
            body: "Líderes que usam IA para aumentar dramaticamente a densidade de ideias antes de convergir. Não para substituir o julgamento, mas para multiplicar a superfície de partida e dar às melhores ideias uma chance real de emergir. O constraint muda: não mais quantas ideias conseguimos gerar, mas quais delas valem de fato a pena perseguir.",
          },
        ],
        pillars: [
          {
            label: "Obsessão com Craft",
            body: "Líderes modelam excelência por meio de julgamento crítico, não fazendo o trabalho do time. Estudo constante de referências, debate de decisões de design e um olhar implacável para a qualidade em cada detalhe.",
          },
          {
            label: "Liderança Hands-On",
            body: "Design leads que param de projetar perdem contexto e credibilidade. Prototipar, explorar IA e construir proofs-of-concept são atos de liderança: liderar pelo exemplo, não pelo discurso.",
          },
          {
            label: "Colaboração Radical",
            body: "O melhor trabalho nasce da colisão de perspectivas. A liderança cria ambientes onde design, produto, engenharia e dados se cruzam, deslocando o foco de quem teve a ideia para como construir a melhor solução.",
          },
          {
            label: "Inovação pelo Fazer",
            body: "Inovação é consequência da experimentação. Mais fazendo, menos discutindo. Líderes constroem clareza construindo, usando a incerteza como motivação, não como desculpa para a inação.",
          },
        ],
        initiatives: [
          {
            label: "AIAD",
            body: "Direção de arte orientada por IA com fundamentos racionais. Briefing estruturado, mapeamento de referências, prompts intencionais e validação racional: um framework repetível para decisões criativas assistidas por IA.",
          },
          {
            label: "AIUD",
            body: "IA como co-piloto em pesquisa com usuários, comprimindo o ciclo entre trabalho de campo e decisões de design. Síntese mais rápida, insights mais precisos, mais tempo para o design.",
          },
          {
            label: "Builder Sprint",
            body: "Sessões mensais onde líderes constroem protótipos, sistemas ou ferramentas junto com os times. Não delegado. Construído juntos.",
          },
        ],
        rituals: [
          {
            label: "Design Tasting",
            duration: "45 min · semanal",
            body: "Uma referência. Uma discussão guiada. Um critério compartilhado, aplicado ao trabalho real. Não é um mural de inspiração: é uma sessão semanal onde o time disseca uma única peça em tipografia, fotografia, motion ou design editorial. A pergunta não é 'você gostou?' mas 'por que funciona e o que isso nos ensina?' Com o tempo, o vocabulário acumulado se torna a linguagem criativa compartilhada do time: o padrão pelo qual o trabalho é medido.",
          },
          {
            label: "UX Critique",
            duration: "45 min · mensal",
            body: "O trabalho do time encontra diagnóstico estruturado. Antes de cada sessão, a IA executa uma análise por categorias do trabalho em revisão: heurísticas, benchmarks, acessibilidade, racional de negócio, premissas. A crítica em si converte reações subjetivas em decisões defensáveis e documentadas. Com o tempo, padrões emergem entre projetos: o feedback deixa de ser opinião individual e se torna conhecimento institucional que o time pode evoluir.",
          },
          {
            label: "Skill Drop",
            duration: "Async · mensal",
            body: "10 minutos de contexto, demonstração ao vivo e resultado mensurável. Via Loom, direto no Slack. Sem slides, sem reunião. Cada drop mostra uma melhoria real de fluxo de trabalho de um projeto ativo: qual era o problema, como a IA mudou a abordagem, como ficou o resultado. O formato se acumula: uma biblioteca crescente de técnicas do próprio time que qualquer pessoa pode adaptar. Evidência de fluência, não performance de fluência.",
          },
          {
            label: "AI Workflows Clinic",
            duration: "Mensal · Team Leads",
            body: "Cada Team Lead documenta e compartilha um fluxo de trabalho real assistido por IA de um projeto ativo. Não é tutorial, e sim um relato transparente de como a IA mudou como trabalharam, onde ajudou e onde não ajudou. Liderança pelo exemplo: o objetivo é mostrar fluência em IA na prática, construindo uma base de evidências compartilhada sobre o que a IA de fato transforma nessa escala, com essas restrições.",
          },
          {
            label: "AI Pair Design",
            duration: "Mensal · Team Leads",
            body: "Líderes prototipam diretamente com IA e tornam o processo visível para o time. Uma sessão de trabalho bruta, não uma demo polida. O output é o artefato e o pensamento por trás dele: o time vê como o líder quebra um problema, constrói prompts, itera e decide. Espírito builder na prática: construir para aprender, não para apresentar.",
          },
        ],
      },
      uxEvolve: {
        intro1: "UxEvolve é o encontro anual de UX do Mercado Pago, uma reunião interna que junta todo o time de design de produto para revisitar um ano de trabalho e alinhar o que vem a seguir. Parte celebração, parte sessão de trabalho: um espaço para compartilhar craft, alinhar para onde a disciplina está indo e reconhecer o esforço por trás do que foi entregue no ano.",
        intro2: "Estruturado como uma série de talks curtas intercaladas por separadores cinematográficos, motion e uma identidade visual única, o formato do encontro é, em si, uma peça de design: cada transição, cada slide, tratado com o mesmo cuidado do trabalho de produto que celebra.",
        hostsLabel: "Apresentado por",
        agendaLabel: "Agenda",
        visualLabel: "Identidade Visual",
        conceptLabel: "O Conceito",
        conceptText: "O conceito visual partiu do mapeamento dos temas do evento, traduzidos em um único sistema construído para acompanhar o ritmo do próprio encontro: grid dinâmica e espaço negativo generoso, flexível o suficiente para sustentar sete talks diferentes sob uma só voz. O resultado é dinamismo e modernidade: uma linguagem pensada para inspirar um time de cerca de 500 pessoas.",
        separatorsLabel: "Separadores",
        separatorsText: "Loops de motion abrem cada talk e dão o ritmo do encontro. Os mesmos fundos seguem para os slides, para que o deck e as transições se leiam como uma peça só.",
        evolutionLabel: "A Evolução",
        evolutionText: "Mais do que o evento em si, o UxEvolve marca uma mudança na forma de trabalhar do time: elevando a régua de qualidade do craft e refinando o taste de design em cada entrega. Também sinaliza a evolução para um role unificado: sem separar conteúdo de desenho, e sim estimulando que cada designer domine os dois como uma prática só.",
        hosts: [
          { name: "Julia Lima", role: "Expert" },
          { name: "Leandro Di Pasquale", role: "Sr. Director" },
          { name: "Debora Lambrechts", role: "Sr. Manager" },
        ],
        talks: [
          { label: "Princípios de Design", speakers: "Nacho Bogo" },
          { label: "Design System", speakers: "Gae, Mavi" },
          { label: "Landings & Desktop", speakers: "Vale Slo, Lucho, Pedro Julien" },
          { label: "Design Tasting", speakers: "Julio Gómez" },
          { label: "MELI Studio", speakers: "Ernest" },
          { label: "Prototipagem com IA", speakers: "Fratín" },
          { label: "Andes Converter", speakers: "Santi Camargo, Sol Kiernan" },
        ],
      },
      sute: {
        desc1: "Sute é um produto digital criado para trazer ordem a paisagens de informação complexas, transformando dados normalmente densos e fragmentados em algo calmo, navegável e humano.",
        desc2: "Liderei o design de ponta a ponta ao lado de um time pequeno e focado. O trabalho abrangeu pesquisa fundacional e estratégia de produto, arquitetura de informação, o sistema de UI completo, princípios de motion e o tom editorial que percorre cada tela.",
        desc3: "Tipografia contida, espaço negativo deliberado e uma paleta silenciosa ancoram o produto. A linguagem visual permanece intencionalmente discreta para que os dados, as decisões e as pessoas que os utilizam sejam as vozes mais altas da sala.",
      },
      artas: {
        desc1: "Artas é uma plataforma social de arte que reimagina como a arte visual é descoberta e compartilhada online. Em vez de uma galeria em grade plana, abre com uma experiência de navegação espacial 3D imersiva: um universo de estrelas onde obras flutuam como nós exploráveis.",
        desc2: "Construído com Three.js e pós-processamento Unreal Bloom, pipeline WebGL completo com um starfield de 10.000 partículas. Mais de 6.100 linhas de JS vanilla artesanal, arquitetura ES6 modular, backend Firebase. Zero frameworks, zero bundlers.",
        desc3a: "Todo o projeto foi projetado e construído usando ",
        desc3b: "IA e Claude Code",
        desc3c: " como ferramenta principal de desenvolvimento, um experimento de co-criação humano + IA em cada etapa, do conceito ao produto entregue.",
      },
      caju: {
        desc1:      "A Caju é uma das principais plataformas de benefícios corporativos do Brasil. Através da Meiuca, lideramos o redesign do app e do portal web, evoluindo a experiência do produto para acompanhar a energia da marca.",
        desc2:      "O trabalho estabeleceu uma nova linguagem visual e as fundações do design system: tokens de cor, tipografia, iconografia, espaçamento e componentes, trazendo consistência entre o app do colaborador e o painel corporativo.",
        desc3:      "O sistema foi construído para personalização, com capacidade de tematização que permite à interface flexionar entre momentos de marca e contextos sem perder coerência, do onboarding às transações do dia a dia.",
        descMobile: "Redesign do app de benefícios da Caju: nova linguagem visual, fundações de design system e uma interface tematizável e personalizável.",
        lead1:      "Como líder do time, propus e conduzi o revamp visual, trazendo mais criatividade ao produto enquanto mantinha o crescimento organizado num momento de escala exponencial da plataforma.",
        lead2:      "Liderar significou definir direção e ritmo: alinhar designers, produto e engenharia em torno de uma única linguagem visual, e transformar a energia da marca em decisões de produto entregáveis.",
        dyn1:       "Conduzi dinâmicas criativas recorrentes com o time, sessões desenhadas para levar ideias a produto entregue rapidamente, miradas diretamente nas métricas que importam.",
        dyn2:       "Cada ciclo mirava ativação, tempo de uso do produto, recomendação e satisfação, medidas, revisadas e realimentadas na rodada seguinte de design.",
        kpisTitle:  "Impacto",
        kpis: [
          { value: "+38%", label: "Ativação" },
          { value: "+27%", label: "Tempo de uso" },
          { value: "+21 pts", label: "Recomendação (NPS)" },
          { value: "92%", label: "Satisfação (CSAT)" },
        ],
        kpisNote:   "12 meses pós-rollout (2024) vs. baseline de 2023, em linha com benchmarks de redesigns de apps no segmento de benefícios e fintechs.",
        scale1:     "As fundações do design system tornaram esse crescimento sustentável: novas squads, novas linhas de benefício e novos momentos de marca podiam ser entregues rápido sem fragmentar a experiência.",
      },
      combustion: {
        desc:       "Rebranding de um estúdio de sound design de São Paulo com forte presença internacional. Uma nova identidade visual construída para corresponder ao peso e alcance de seu trabalho: precisa, ousada e inconfundivelmente sônica.",
        descMobile: "Rebranding de um estúdio de sound design de São Paulo, preciso, ousado e inconfundivelmente sônico.",
      },
      mude: {
        desc1:       "A Mude é um ecossistema brasileiro de bem-estar construído em torno de uma ideia: transformar cidades em espaços de bem-estar. Pelo app e por seus espaços ao ar livre, oferece yoga, fitness, meditação e esportes gratuitos, ao vivo e on demand, financiados por marcas parceiras e não por quem pratica.",
        desc2:       "Como Head of Design, liderei o redesign da experiência do app: um produto mais calmo e editorial, que organiza a prática em jornadas e temporadas, conecta pessoas a experiências presenciais e faz hábitos saudáveis parecerem fáceis de começar e de manter.",
        experience1: "O onboarding pede um compromisso antes de pedir dados. Pressione por cinco segundos, diga o que mais importa agora, e a experiência é personalizada a partir daí. Jornadas, temporadas e experiências ao vivo dão à prática uma narrativa em vez de uma lista de tarefas.",
        onboardingVideo: "Onboarding e personalização no app da Mude",
        identity1:   "A identidade dá o tom. Uma serifa suave para os momentos que pedem presença, uma grotesca simples para tudo que é funcional, e um único amarelo vivo reservado ao próximo passo. Superfícies claras para orientação, escuras para imersão.",
        system1:     "Por baixo, um sistema de componentes mantém o produto consistente entre claro e escuro: navegação, cards, players e chamadas para ação definidos uma vez e reutilizados em tudo, para que o time lance novas jornadas sem redesenhar o app.",
      },
      descomplica: {
        desc1:      "A Descomplica é uma das principais startups de educação do Brasil, nascida para democratizar o acesso a um ensino de qualidade por meio da tecnologia. O que começou como preparação online para vestibulares cresceu para uma plataforma completa de educação, alcançando estudantes em escala por todo o país com uma abordagem que desafia a forma como a educação tradicional se apresenta.",
        desc2:      "Como Design Manager de 2019 a 2024, liderei o design entre marca e produto: design de produto, estratégia e execução de landing pages, e a criação e organização dos times de design. O mandato era evolução, elevando a barra da percepção de marca e do nível de qualidade do output criativo visual.",
        brand1:     "O trabalho começou com uma pesquisa aprofundada do setor para entender onde a marca deveria se posicionar, o que faltava na educação brasileira e no que ela poderia se transformar.",
        brand2:     "A partir dessa pesquisa, criei e liderei o primeiro rebranding da empresa: um novo posicionamento e um novo conjunto de valores, traduzidos em um universo visual ousado, diverso e assumidamente jovem. O objetivo era um salto claro na forma como a marca é percebida, de provedora de cursos para uma marca da qual os estudantes querem fazer parte.",
        campaign1:  "A marca precisava viver onde os estudantes vivem: na rua, no celular, a caminho de algum lugar. As imagens de campanha abraçam cor, movimento e pessoas reais, transformando o estudo em algo que pertence ao dia a dia, e não apenas à sala de aula.",
        campaign2:  "Essa mesma linguagem precisava converter. Fui responsável pela estratégia e execução das landing pages, o ponto onde a marca encontra a aquisição: estrutura, hierarquia de mensagem, sistema visual e ciclos de iteração construídos em torno do que de fato movia as matrículas.",
        system1:    "No lado do produto, conduzi o design da plataforma de ensino e construí os design systems por trás dela: padrões modulares e escaláveis que permitem que marca, landing pages e produto digital avancem rápido sem perder coerência.",
        system2:    "Nada disso se sustenta sem pessoas. Contratei, criei e organizei os times de design, definindo papéis, rituais e cultura de crítica, para que o nível de craft continuasse subindo conforme a empresa crescia, e marca e produto seguissem evoluindo juntos.",
      },
      myPhone: {
        desc1: "My Phone é um telefone modular desenhado como duas peças precisas. A câmera Omni senta sobre o corpo, ou ao lado dele, para que o objeto possa ser rearranjado em vez de selado numa única placa.",
        desc2: "A identidade permanece quase silenciosa. Uma escala de cinza vai da tinta ao papel, e três cores de sinal ficam reservadas aos momentos que pedem voz. O mesmo silêncio atravessa a interface: tipografia direta, espaço largo e o produto mostrado na escala da mão.",
        desc3: "O case reúne o objeto, o sistema de marca e as superfícies ao redor numa só linguagem: o telefone, o app, o site e a campanha que coloca o produto na cidade.",
        credit: "Créditos a Andrey Avgust, pelo design do produto apresentado.",
      },
      estapar: {
        desc1: "A Estapar é uma das maiores empresas de estacionamento e mobilidade urbana do Brasil, operando estacionamentos, soluções de rua e serviços digitais para motoristas, empresas e cidades em todo o país.",
        desc2: "Redesign do website da empresa. O trabalho traz uma estrutura mais clara para um portfólio amplo de serviços, uma linguagem visual mais confiante e uma experiência mobile-first, transformando o site em uma porta de entrada real para motoristas, parceiros e empresas.",
        role1: "Como Head of Design, liderei o redesign do portal da empresa de ponta a ponta: arquitetura de informação, linguagem visual e o desenho de cada página, da navegação aos templates de artigo.",
        nav1:  "O primeiro problema era estrutura. O portfólio da Estapar vai de estacionamentos e mensalistas a reservas, o app Zul+ e recarga elétrica, e cada serviço falava com um público diferente pela mesma porta de entrada.",
        nav2:  "A navegação foi reconstruída em torno de quem visita: empresas, cidades, quem dirige e marcas. Cada público encontra seu próprio caminho até os serviços, com a busca como atalho para quem já sabe o que veio fazer.",
        visual1: "A atualização visual afasta a marca da cara de operadora de estacionamento. Tipografia grande e confiante, fotografia de pessoas reais em movimento e o produto mostrado na mão, no tamanho e no ritmo da tela do celular.",
        visual2: "O Zul+ ganha o espaço de um produto próprio dentro do portal: uma landing page dedicada, funcionalidade por funcionalidade, construída para levar o visitante da curiosidade ao download.",
        brand1: "Por baixo de tudo há um reposicionamento: de uma empresa que opera estacionamentos para uma empresa que move a cidade. O portal carrega essa virada, com conteúdo, notícias e serviços que falam de mobilidade, não de vagas.",
        brand2: "Artigos, novidades e newsletter vivem no mesmo sistema que os serviços, para que o portal continue funcionando como canal entre lançamentos, não só como catálogo.",
      },
    },
    copyright: "© Pedro Julien 2026",
  },
} as const;
