import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ArrowUp, Linkedin, Menu, Minus, Pause, Play, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/kcc-logo.png";
import hero from "@/assets/hero-architecture.jpg";
import facilitator from "@/assets/facilitator.jpg";

const SITE_URL = "https://kennedyconsultingcoaching.com/";
const OG_IMAGE = "https://kennedyconsultingcoaching.com/og-image.jpg";
const SEO_TITLE = "Business English & Executive Communication Coaching | KCC";
const SEO_DESCRIPTION =
  "Tailored Business English coaching, executive communication and corporate workshops for professionals and multinational organizations worldwide.";
const AREA_SERVED = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Chile" },
  { "@type": "Place", name: "Latin America" },
  { "@type": "Place", name: "Worldwide" },
];
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}#organization`,
      name: "Kennedy Consulting & Coaching",
      alternateName: "KCC",
      url: SITE_URL,
      logo: `${SITE_URL}favicon.png`,
      image: OG_IMAGE,
      description:
        "Business communication consultancy specializing in Business English coaching, executive communication, corporate workshops and cross-cultural communication for professionals, executives and multinational organizations.",
      email: "kennedyconsultingcoaching@gmail.com",
      telephone: "+56973876381",
      address: { "@type": "PostalAddress", addressCountry: "US" },
      areaServed: AREA_SERVED,
      knowsLanguage: ["en", "es"],
      founder: { "@id": `${SITE_URL}#ian-kennedy` },
      sameAs: ["https://www.linkedin.com/company/kennedy-consulting-coaching/"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "kennedyconsultingcoaching@gmail.com",
        telephone: "+56973876381",
        availableLanguage: ["English", "Spanish"],
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#ian-kennedy`,
      name: "Ian Kennedy",
      jobTitle: "Founder, Communication Consultant & Facilitator",
      worksFor: { "@id": `${SITE_URL}#organization` },
      knowsLanguage: ["en", "es"],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "TEFL Certification" },
      sameAs: ["https://www.linkedin.com/in/ianpatrickkennedy"],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}#workshop`,
      name: "Communicating Clearly in English in Global Business Environments",
      serviceType: "Business English and executive communication workshop",
      description:
        "Interactive workshop, virtual or in-person, on professional communication in English for meetings, presentations, negotiations and stakeholder communication in international business.",
      provider: { "@id": `${SITE_URL}#organization` },
      areaServed: AREA_SERVED,
      availableLanguage: ["English", "Spanish"],
      audience: { "@type": "BusinessAudience", name: "Professionals, executives, corporate teams and multinational organizations" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Kennedy Consulting & Coaching",
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}#organization` },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO_TITLE },
      { name: "description", content: SEO_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Kennedy Consulting & Coaching" },
      { property: "og:title", content: SEO_TITLE },
      { property: "og:description", content: SEO_DESCRIPTION },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "es_ES" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Kennedy Consulting & Coaching — Business English & Executive Communication" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO_TITLE },
      { name: "twitter:description", content: SEO_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "Kennedy Consulting & Coaching — Business English & Executive Communication" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Landing,
});

// ── Types for returnObjects ───────────────────────────────────────────────────

type StatItem = { value: string; label: string[] };
type TileItem = { k: string; v: string };
type ChallengeItem = { n: string; t: string; d: string };
type ParticipantItem = { t: string; d: string };
type FAQItem = { q: string; a: string };
type TestimonialItem = { quote: string; name: string; title: string };

// ── Language toggle ───────────────────────────────────────────────────────────

function LangToggle() {
  const { i18n } = useTranslation();

  const setLang = (lang: string) => {
    void i18n.changeLanguage(lang);
    try {
      localStorage.setItem("kcc-lang", lang);
    } catch {}
  };

  const { t } = useTranslation();
  return (
    <div role="group" aria-label={t("a11y.language")} className="flex items-center gap-0.5 text-xs font-medium tracking-wider">
      <button
        type="button"
        onClick={() => setLang("en")}
        lang="en"
        aria-label="English"
        aria-pressed={i18n.language === "en"}
        className={`min-h-6 min-w-6 px-2 py-1 transition-colors ${
          i18n.language === "en" ? "text-gold" : "text-ivory/70 hover:text-ivory"
        }`}
      >
        EN
      </button>
      <span className="text-ivory/25" aria-hidden="true">|</span>
      <button
        type="button"
        onClick={() => setLang("es")}
        lang="es"
        aria-label="Español"
        aria-pressed={i18n.language === "es"}
        className={`min-h-6 min-w-6 px-2 py-1 transition-colors ${
          i18n.language === "es" ? "text-gold" : "text-ivory/70 hover:text-ivory"
        }`}
      >
        ES
      </button>
    </div>
  );
}

// ── Nav ───────────────────────────────────────────────────────────────────────

const links = ["workshop", "outcomes", "participants", "facilitator"] as const;

function Nav() {
  const { t } = useTranslation();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 24);
      const header = document.querySelector<HTMLElement>(".kcc-header");
      const probe = Math.max(header?.getBoundingClientRect().height ?? 88, 104) + 16;
      let current: string | null = null;
      document.querySelectorAll<HTMLElement>("main > section").forEach((section) => {
        const r = section.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = section.id || null;
      });
      setActive(current && (links as readonly string[]).includes(current) ? current : null);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        document.getElementById("kcc-menu-toggle")?.focus();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`kcc-header fixed top-0 left-0 right-0 z-40 transition-colors duration-200 motion-reduce:transition-none ${compact || menuOpen ? "bg-navy border-b border-gold/20" : ""}`}>
      <div className={`mx-auto max-w-7xl px-6 lg:px-12 flex items-center justify-between gap-3 transition-[padding] duration-200 motion-reduce:transition-none ${compact ? "py-4" : "py-6"}`}>
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex shrink-0 items-center gap-3">
          <img src={logo} alt="Kennedy Consulting & Coaching" className="h-10 w-10 rounded-sm" width={40} height={40} />
          <div className="hidden sm:block leading-tight">
            <div className="text-ivory text-sm font-medium tracking-wide">KENNEDY</div>
            <div className="text-ivory/60 text-[10px] tracking-[0.2em]">CONSULTING & COACHING</div>
          </div>
        </a>
        <nav aria-label={t("a11y.mainNav")} className="hidden xl:flex items-center gap-10 text-sm text-ivory/80">
          {links.map((link) => (
            <a key={link} href={`#${link}`} aria-current={active === link ? "location" : undefined} className={`hover:text-gold transition-colors duration-300 motion-reduce:transition-none ${active === link ? "text-gold" : ""}`}>{t(`nav.${link}`)}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <LangToggle />
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="hidden sm:block text-sm border border-ivory/30 text-ivory px-4 py-2 hover:bg-gold hover:text-navy hover:border-gold transition"
          >
            {t("nav.cta")}
          </a>
          <Button
            id="kcc-menu-toggle"
            variant="ghost"
            size="icon"
            className="xl:hidden size-10 text-ivory hover:bg-ivory/10 hover:text-gold rounded-sm"
            aria-label={t(menuOpen ? "a11y.closeMenu" : "a11y.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="kcc-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      <nav
        id="kcc-mobile-navigation"
        aria-label={t("a11y.mainNav")}
        hidden={!menuOpen}
        className="xl:hidden max-h-[calc(100dvh-88px)] overflow-y-auto border-t border-ivory/15 px-6 lg:px-12 py-4 text-sm text-ivory/80"
      >
        {links.map((link) => (
          <a key={link} href={`#${link}`} onClick={() => setMenuOpen(false)} aria-current={active === link ? "location" : undefined} className={`block py-3 hover:text-gold transition-colors duration-300 motion-reduce:transition-none ${active === link ? "text-gold" : ""}`}>
            {t(`nav.${link}`)}
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)} className="sm:hidden block py-3 text-gold">{t("nav.cta")}</a>
      </nav>
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  const { t } = useTranslation();
  const stats = t("hero.stats", { returnObjects: true }) as StatItem[];

  return (
    <section id="top" className="relative bg-navy-deep text-ivory overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt=""
          className="w-full h-full object-cover opacity-40"
          width={1600}
          height={1200}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12 pt-40 pb-28 lg:pt-52 lg:pb-40">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow text-gold">{t("hero.eyebrow")}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl text-ivory leading-[1.05]">
            {t("hero.title")} <em className="text-gold not-italic font-light italic">{t("hero.titleEm")}</em>
          </h1>
          <p className="mt-8 text-lg lg:text-xl text-ivory/70 max-w-2xl leading-relaxed font-light">
            {t("hero.subtitle")}
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-gold text-navy px-7 py-4 text-sm font-medium tracking-wide hover:bg-gold-soft transition"
            >
              {t("hero.btnPrimary")}
            </a>
            <a
              href="#workshop"
              className="border border-ivory/30 text-ivory px-7 py-4 text-sm font-medium tracking-wide hover:border-gold hover:text-gold transition"
            >
              {t("hero.btnSecondary")}
            </a>
          </div>

          <dl className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12 border-t border-ivory/15 pt-10">
            {stats.map((s) => (
              <Stat key={s.value} value={s.value} lines={s.label} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, lines }: { value: string; lines: string[] }) {
  return (
    <div>
      <dt className="text-2xl text-gold font-display">{value}</dt>
      <dd className="text-xs uppercase tracking-[0.15em] text-ivory/60 mt-2">
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </dd>
    </div>
  );
}

// ── Shared ────────────────────────────────────────────────────────────────────

function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: React.ReactNode; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-6">
        <span className="h-px w-8 bg-navy" />
        <span className="eyebrow text-navy/70">{eyebrow}</span>
      </div>
      <h2 className="text-3xl lg:text-5xl text-navy leading-[1.1]">{title}</h2>
      {intro && <p className="mt-6 text-lg text-muted-foreground leading-relaxed font-light">{intro}</p>}
    </div>
  );
}

function Tile({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-background p-6">
      <div className="eyebrow text-navy/60 mb-2">{k}</div>
      <div className="text-navy font-medium">{v}</div>
    </div>
  );
}

// ── Overview ──────────────────────────────────────────────────────────────────

function Overview() {
  const { t } = useTranslation();
  const tiles = t("overview.tiles", { returnObjects: true }) as TileItem[];

  return (
    <section id="workshop" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t("overview.eyebrow")}
              title={<>{t("overview.title")} <em className="italic font-light text-navy/70">{t("overview.titleEm")}</em></>}
            />
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <p className="text-lg text-muted-foreground leading-relaxed font-light">{t("overview.para1")}</p>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed font-light">{t("overview.para2")}</p>
            <div className="mt-12 grid sm:grid-cols-3 gap-px bg-border">
              {tiles.map((tile) => (
                <Tile key={tile.k} k={tile.k} v={tile.v} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Challenges ────────────────────────────────────────────────────────────────

function Challenges() {
  const { t } = useTranslation();
  const items = t("challenges.items", { returnObjects: true }) as ChallengeItem[];

  return (
    <section className="bg-navy text-ivory py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold">{t("challenges.eyebrow")}</span>
          </div>
          <h2 className="text-3xl lg:text-5xl text-ivory leading-[1.1]">{t("challenges.title")}</h2>
          <p className="mt-6 text-lg text-ivory/70 leading-relaxed font-light">{t("challenges.intro")}</p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ivory/10">
          {items.map((item) => (
            <div key={item.n} className="bg-navy p-8 lg:p-10 hover:bg-navy-deep transition group">
              <div className="text-gold font-display text-3xl mb-6">{item.n}</div>
              <h3 className="text-xl text-ivory mb-3 group-hover:text-gold transition">{item.t}</h3>
              <p className="text-ivory/65 leading-relaxed font-light text-sm">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Outcomes ──────────────────────────────────────────────────────────────────

function Outcomes() {
  const { t } = useTranslation();
  const items = t("outcomes.items", { returnObjects: true }) as string[];

  return (
    <section id="outcomes" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t("outcomes.eyebrow")}
              title={<>{t("outcomes.title")} <em className="italic font-light text-navy/70">{t("outcomes.titleEm")}</em></>}
              intro={t("outcomes.intro")}
            />
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-border border-t border-b border-border">
              {items.map((item, i) => (
                <li key={i} className="py-6 flex gap-6 items-start">
                  <span className="font-display text-gold-deep text-lg w-8 shrink-0" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-navy text-lg leading-relaxed font-light">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────

function Testimonials() {
  const { t } = useTranslation();
  const items = t("testimonials.items", { returnObjects: true }) as TestimonialItem[];

  const industries: Record<string, string> = {
    Marcelo: "Financial Services",
    Constanza: "Mining",
  };

  return (
    <section className="bg-navy text-ivory py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold">{t("testimonials.eyebrow")}</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-5xl text-ivory leading-[1.1]">
            {t("testimonials.title")} <em className="italic font-light text-gold">{t("testimonials.titleEm")}</em>
          </h2>
          <p className="mt-6 text-lg text-ivory/70 leading-relaxed font-light max-w-3xl mx-auto">
            {t("testimonials.intro")}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {items.map((item) => (
            <figure
              key={item.name}
              className="relative border border-gold/30 bg-navy-deep/40 p-10 lg:p-12 flex flex-col"
            >
              <span
                aria-hidden="true"
                className="font-display text-gold/70 text-7xl lg:text-8xl leading-none -mt-2 mb-4 select-none"
              >
                &ldquo;
              </span>
              <blockquote className="text-lg lg:text-xl text-ivory/85 italic font-light leading-relaxed flex-1">
                {item.quote}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-gold/20">
                <div className="text-ivory font-bold text-lg">{item.name}</div>
                <div className="mt-1.5 text-ivory/60 text-sm font-light">
                  {item.title}, {industries[item.name]}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

    </section>
  );
}

// ── Participants ──────────────────────────────────────────────────────────────

import participantHighPotential from "@/assets/participant-high-potential.jpg";
import participantManagers from "@/assets/participant-managers.jpg";
import participantHr from "@/assets/participant-hr.jpg";
import participantExecutives from "@/assets/participant-executives.jpg";

const participantImages = [
  participantHighPotential,
  participantManagers,
  participantHr,
  participantExecutives,
];

function Participants() {
  const { t } = useTranslation();
  const items = t("participants.items", { returnObjects: true }) as ParticipantItem[];

  return (
    <section id="participants" className="bg-secondary py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeader
          eyebrow={t("participants.eyebrow")}
          title={<>{t("participants.title")} <em className="italic font-light text-navy/70">{t("participants.titleEm")}</em></>}
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {items.map((item, i) => (
            <figure key={item.t} className="flex flex-col border border-navy/10 bg-background">
              <div className="aspect-[4/3] overflow-hidden bg-navy/5">
                <img
                  src={participantImages[i]}
                  alt=""
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-col p-7 lg:p-8 border-t-2 border-gold">
                <h3 className="text-xl text-navy mb-3">{item.t}</h3>
                <p className="text-muted-foreground font-light leading-relaxed text-sm">{item.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Facilitator ───────────────────────────────────────────────────────────────

function Facilitator() {
  const { t } = useTranslation();
  const tiles = t("facilitator.tiles", { returnObjects: true }) as TileItem[];

  return (
    <section id="facilitator" className="bg-background py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <img
                src={facilitator}
                alt="Ian Kennedy, Founder & Lead Facilitator"
                loading="lazy"
                width={1024}
                height={1280}
                className="w-full aspect-[4/5] object-cover grayscale"
              />
              <a
                href="https://www.linkedin.com/in/ianpatrickkennedy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("a11y.linkedin")}
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-navy hidden lg:flex items-center justify-center hover:bg-navy-deep transition"
              >
                <Linkedin className="text-white" size={32} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-navy" />
              <span className="eyebrow text-navy/70">{t("facilitator.eyebrow")}</span>
            </div>
            <h2 className="text-3xl lg:text-5xl text-navy leading-[1.1]">Ian Kennedy</h2>
            <p className="mt-3 text-muted-foreground text-lg font-light">{t("facilitator.subtitle")}</p>

            <p className="mt-8 text-navy/85 leading-relaxed font-light">
              {t("facilitator.para1")}
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-px bg-border">
              {tiles.map((tile) => (
                <Tile key={tile.k} k={tile.k} v={tile.v} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ ─────────────────────────────────────────────────────────────────────────

function FAQ() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as FAQItem[];
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]));

  const toggleItem = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section id="faq" className="bg-navy text-ivory py-24 lg:py-36">
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold" />
            <span className="eyebrow text-gold">{t("faq.eyebrow")}</span>
            <span className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-5xl text-ivory leading-[1.1]">
            {t("faq.title")}
          </h2>
          <p className="mt-6 text-lg text-ivory/70 leading-relaxed font-light max-w-2xl mx-auto">
            {t("faq.intro")}
          </p>
        </div>

        <div className="mt-16">
          {items.map((item, index) => {
            const isOpen = openItems.has(index);
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div key={index} className={index === 0 ? undefined : "border-t border-ivory/10"}>
                <h3 className="text-xl text-ivory">
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggleItem(index)}
                    className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-ivory transition-colors duration-200 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-navy motion-reduce:transition-none motion-reduce:duration-0"
                  >
                    <span>{item.q}</span>
                    <span className="relative size-6 shrink-0 text-gold" aria-hidden="true">
                      <Plus
                        className={`absolute inset-0 size-6 transition duration-300 ease-out motion-reduce:transition-none motion-reduce:duration-0 ${
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        }`}
                      />
                      <Minus
                        className={`absolute inset-0 size-6 transition duration-300 ease-out motion-reduce:transition-none motion-reduce:duration-0 ${
                          isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none motion-reduce:duration-0 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p
                      className={`pr-10 pb-8 text-ivory/65 leading-relaxed font-light transition-opacity duration-200 motion-reduce:transition-none motion-reduce:duration-0 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────

function CTA() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="bg-navy-deep text-ivory py-24 lg:py-36 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, var(--gold) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6 lg:px-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-8 bg-gold" />
          <span className="eyebrow text-gold">{t("cta.eyebrow")}</span>
          <span className="h-px w-8 bg-gold" />
        </div>
        <h2 className="text-4xl lg:text-6xl text-ivory leading-[1.05]">
          {t("cta.title")} <em className="italic font-light text-gold">{t("cta.titleEm")}</em>
        </h2>
        <p className="mt-8 text-lg lg:text-xl text-ivory/70 max-w-2xl mx-auto font-light leading-relaxed">
          {t("cta.intro")}
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:kennedyconsultingcoaching@gmail.com"
            className="bg-gold text-navy px-8 py-4 text-sm font-medium tracking-wide hover:bg-gold-soft transition"
          >
            {t("cta.btnEmail")}
          </a>
          <a
            href="https://wa.me/56973876381"
            className="border border-ivory/30 text-ivory px-8 py-4 text-sm font-medium tracking-wide hover:border-gold hover:text-gold transition"
          >
            {t("cta.btnWhatsApp")}
          </a>
        </div>

        <div className="mt-16 pt-10 border-t border-ivory/15 flex flex-col sm:flex-row justify-between items-start gap-8 sm:gap-4 text-left">
          <ContactBlock label={t("cta.email")} value="kennedyconsultingcoaching@gmail.com" nowrap />
          <ContactBlock label={t("cta.whatsapp")} value="+56 9 7387 6381" />
          <ContactBlock label={t("cta.linkedin")} value={<Linkedin size={20} aria-hidden="true" />} ariaLabel={t("a11y.linkedin")} href="https://www.linkedin.com/in/ianpatrickkennedy" center />
        </div>
      </div>
    </section>
  );
}

function ContactBlock({ label, value, href, nowrap, center, ariaLabel }: { label: string; value: React.ReactNode; href?: string; nowrap?: boolean; center?: boolean; ariaLabel?: string }) {
  const inner = <span className={`text-ivory hover:text-gold transition ${nowrap ? "whitespace-nowrap" : ""} ${center ? "block text-center" : ""}`}>{value}</span>;
  return (
    <div className={center ? "text-center w-full sm:w-auto" : ""}>
      <div className={`eyebrow text-gold/80 mb-2 ${center ? "text-center" : ""}`}>{label}</div>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className={center ? "inline-flex min-h-6 min-w-6 items-center justify-center" : ""}>
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-navy-deep text-ivory/60 border-t border-ivory/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-8 w-8 rounded-sm" width={32} height={32} />
          <span>© {new Date().getFullYear()} Kennedy Consulting & Coaching</span>
        </div>
        <div className="tracking-wide text-xs uppercase">{t("footer.tagline")}</div>
      </div>
    </footer>
  );
}

// ── Video ─────────────────────────────────────────────────────────────────────

function HeroVideo() {
  const { t } = useTranslation();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      video.pause();
      setPlaying(false);
    } else {
      void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="bg-navy-deep">
      <div className="relative w-full aspect-video overflow-hidden">
        <video
          ref={ref}
          src="/hero.mp4"
          poster={hero}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={toggle}
          aria-label={t(playing ? "a11y.pauseVideo" : "a11y.playVideo")}
          className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 grid size-11 place-items-center rounded-full bg-navy-deep/80 text-ivory border border-ivory/40 hover:bg-navy-deep hover:text-gold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

// ── Back to top ───────────────────────────────────────────────────────────────

function BackToTop() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroBottom = () => {
      const hero = document.getElementById("top");
      return hero
        ? hero.getBoundingClientRect().bottom + window.scrollY
        : window.innerHeight;
    };

    let limit = heroBottom();
    const onScroll = () => setVisible(window.scrollY > limit);
    const onResize = () => {
      limit = heroBottom();
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const toTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t("a11y.backToTop")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 grid size-12 place-items-center rounded-full bg-gold text-navy border border-navy/15 shadow-md shadow-navy/25 transition duration-300 ease-out hover:bg-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-ivory motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

function Landing() {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith("es") ? "es" : "en";
  }, [i18n.language]);
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-navy focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2 focus:ring-offset-ivory"
      >
        {t("a11y.skipToContent")}
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <HeroVideo />
        <Overview />
        <Challenges />
        <Outcomes />
        <Testimonials />
        <Participants />
        <Facilitator />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
