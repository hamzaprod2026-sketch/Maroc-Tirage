import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Layers,
  MapPin,
  Menu,
  Phone,
  Printer,
  Ruler,
  X,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import plans from "@/assets/plans.jpg";
import { Chatbot } from "@/components/Chatbot";
import { RealisationsSection } from "@/components/RealisationsSection";

const TITLE = "Maroc Tirage — Impression, tirage de plans & reprographie à Rabat";
const DESC =
  "Maroc Tirage, prestataire d'impression numérique, de tirage de plans et de reprographie à Rabat depuis 2001. Demandez votre devis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "+212 537 77 12 77";
const TEL = "tel:+212537771277";
const ADDRESS = "36, rue Oued Sebou, Rabat, Maroc";
const HOURS = "Lun – Ven : 08h30 – 18h30 · Sam : 09h00 – 13h00";

const SERVICES = [
  {
    icon: Printer,
    n: "01",
    t: "Impression numérique",
    d: "Documents, supports de communication et impressions professionnelles pour entreprises et particuliers.",
  },
  {
    icon: Ruler,
    n: "02",
    t: "Tirage de plans",
    d: "Reproduction de plans et documents techniques pour l'architecture, l'ingénierie et le BTP.",
  },
  {
    icon: Copy,
    n: "03",
    t: "Reprographie & photocopie",
    d: "Copie et reproduction de vos documents, du dossier ponctuel aux volumes plus importants.",
  },
  {
    icon: Layers,
    n: "04",
    t: "Offset, sérigraphie & affiches",
    d: "Impression d'affiches et travaux en offset ou sérigraphie selon la nature de votre projet.",
  },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) =>
            e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target)),
        ),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function QuoteButton({
  children = "Demander un devis",
  dark = false,
}: {
  children?: ReactNode;
  dark?: boolean;
}) {
  return (
    <a
      href="#devis"
      className={`group inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold transition ${
        dark
          ? "bg-paper text-ink hover:bg-primary hover:text-primary-foreground"
          : "bg-primary text-primary-foreground hover:bg-ink"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </a>
  );
}

function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="label-mono flex items-center gap-3 text-muted-foreground">
      <span className="text-primary">{n}</span>
      <span className="h-px w-10 bg-border" />
      {children}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Accueil", "#accueil"],
    ["Services", "#services"],
    ["À propos", "#a-propos"],
    ["Réalisations", "#realisations"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#accueil" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center bg-ink text-sm font-black text-paper">
            MT
          </span>
          <span className="text-lg font-extrabold tracking-tight">
            Maroc<span className="text-primary">Tirage</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <QuoteButton />
        </div>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-5 py-4 md:hidden">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="py-2 text-lg font-semibold"
            >
              {l}
            </a>
          ))}
          <div className="pt-3">
            <QuoteButton />
          </div>
        </nav>
      )}
    </header>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };
  const field =
    "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base outline-none transition placeholder:text-muted-foreground/60 focus:border-primary";
  if (sent)
    return (
      <div className="animate-rise flex flex-col items-start gap-4 py-12">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check />
        </span>
        <h3 className="text-2xl font-bold">Merci, votre demande est bien notée.</h3>
        <p className="text-muted-foreground">
          Notre équipe à Rabat vous répondra rapidement. Pour un traitement urgent, appelez-nous au{" "}
          <a href={TEL} className="font-semibold text-foreground underline">
            {PHONE}
          </a>
          .
        </p>
        <button onClick={() => setSent(false)} className="label-mono text-primary">
          Nouvelle demande →
        </button>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <label className="block">
        <span className="label-mono text-muted-foreground">Nom *</span>
        <input required name="nom" maxLength={100} className={field} placeholder="Votre nom" />
      </label>
      <label className="block">
        <span className="label-mono text-muted-foreground">Entreprise</span>
        <input name="entreprise" maxLength={100} className={field} placeholder="Cabinet, BET, société..." />
      </label>
      <label className="block">
        <span className="label-mono text-muted-foreground">Téléphone *</span>
        <input required type="tel" name="tel" maxLength={30} className={field} placeholder="+212 …" />
      </label>
      <label className="block">
        <span className="label-mono text-muted-foreground">E-mail *</span>
        <input
          required
          type="email"
          name="email"
          maxLength={255}
          className={field}
          placeholder="vous@exemple.ma"
        />
      </label>
      <label className="block">
        <span className="label-mono text-muted-foreground">Type de prestation *</span>
        <select required name="type" defaultValue="" className={field}>
          <option value="" disabled>
            Choisir une prestation
          </option>
          {SERVICES.map((s) => (
            <option key={s.t}>{s.t}</option>
          ))}
          <option>Autre</option>
        </select>
      </label>
      <label className="block">
        <span className="label-mono text-muted-foreground">Format & quantité estimée</span>
        <input
          name="format"
          maxLength={120}
          className={field}
          placeholder="Ex. 15 plans A0 + reliure A4"
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="label-mono text-muted-foreground">Message & délais *</span>
        <textarea
          required
          name="message"
          rows={4}
          maxLength={2000}
          className={field}
          placeholder="Précisez vos finitions (couleur/N&B, pliage, reliure, délai souhaité)…"
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 font-semibold text-primary-foreground transition hover:bg-ink sm:w-auto"
        >
          Envoyer ma demande de devis{" "}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      {/* HERO */}
      <section id="accueil" className="relative overflow-hidden grid-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 md:px-8 lg:grid-cols-12 lg:pb-28 lg:pt-24">
          <div className="animate-rise lg:col-span-6">
            <p className="label-mono mb-6 flex items-center gap-3 text-muted-foreground">
              <span className="h-2 w-2 bg-primary" /> Rabat · Depuis 2001
            </p>
            <h1 className="text-[2.6rem] font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Impression, tirage de plans <span className="text-primary">&</span> reprographie à
              Rabat
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Vos besoins d'impression, de plans et de reprographie à Rabat, réunis chez un même
              prestataire. Impression numérique, documents techniques, photocopie, affiches, offset et
              sérigraphie.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <QuoteButton />
              <a
                href="#realisations"
                className="inline-flex items-center gap-2 rounded-sm border border-foreground px-6 py-3.5 text-sm font-semibold transition hover:bg-foreground hover:text-background"
              >
                Voir nos travaux
              </a>
            </div>
          </div>
          <div className="animate-rise relative lg:col-span-6" style={{ animationDelay: "0.15s" }}>
            <div className="crop-marks">
              <img
                src={hero}
                alt="Documents imprimés, plans techniques et nuancier couleur"
                width={1600}
                height={1200}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 bg-ink px-5 py-4 text-paper shadow-xl sm:left-8">
              <p className="label-mono opacity-60">Spécialités</p>
              <p className="mt-1 font-bold">Impression · Plans · Reprographie</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-16 border-t border-border py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel n="01">Nos services</SectionLabel>
              <h2 className="mt-5 max-w-2xl text-4xl font-black tracking-tight md:text-5xl">
                Quatre métiers, un seul interlocuteur.
              </h2>
            </div>
            <QuoteButton>Obtenir un devis</QuoteButton>
          </div>
          <div className="mt-14 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <a
                key={s.t}
                href="#devis"
                className="reveal group relative flex min-h-[300px] flex-col border-b border-r border-border bg-card p-7 transition hover:bg-ink hover:text-paper"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start justify-between">
                  <s.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                  <span className="label-mono opacity-50">{s.n}</span>
                </div>
                <h3 className="mt-auto text-xl font-bold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">{s.d}</p>
                <span className="label-mono mt-6 flex items-center gap-1 text-primary">
                  Devis{" "}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="relative overflow-hidden bg-ink py-24 text-paper grid-paper-dark">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div className="reveal relative">
            <img
              src={plans}
              alt="Plans d'architecture imprimés"
              loading="lazy"
              width={1408}
              height={1008}
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="label-mono absolute left-3 top-3 bg-primary px-2 py-1 text-primary-foreground">
              Documents techniques
            </span>
          </div>
          <div className="reveal">
            <p className="label-mono flex items-center gap-3 opacity-60">
              <span className="text-primary">02</span> <span className="h-px w-10 bg-paper/30" />{" "}
              Architecture · Ingénierie · BTP
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight md:text-5xl">
              Tirage de plans & documents techniques
            </h2>
            <p className="mt-6 text-lg leading-relaxed opacity-75">
              Architectes, bureaux d'études, entreprises du bâtiment et maîtres d'ouvrage : confiez à
              Maroc Tirage la reproduction de vos plans et dossiers techniques, au cœur de Rabat.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Plans d'architecture (A2, A1, A0 et grands formats)",
                "Documents d'ingénierie et plans d'exécution",
                "Dossiers de chantier, pliage normalisé et appels d'offres",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3 border-b border-paper/15 pb-3">
                  <span className="h-1.5 w-1.5 bg-primary" /> {x}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm opacity-50">
              Formats et finitions : précisez votre besoin, nous vous répondons.
            </p>
            <div className="mt-8">
              <QuoteButton dark>Demander un devis plans</QuoteButton>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="a-propos" className="scroll-mt-16 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel n="03">À propos</SectionLabel>
            <p className="mt-8 text-[7rem] font-black leading-none tracking-tighter text-primary md:text-[10rem]">
              2001
            </p>
            <p className="label-mono text-muted-foreground">Année de création</p>
          </div>
          <div className="reveal lg:col-span-7 lg:pt-16">
            <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Un prestataire d'impression et de reprographie installé à Rabat.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Maroc Tirage est une entreprise basée à Rabat, spécialisée dans l'impression
              numérique, le tirage de plans et la reprographie. Nous accompagnons professionnels et
              particuliers pour leurs documents, leurs plans techniques et leurs supports imprimés —
              photocopie, affiches, offset et sérigraphie.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-3">
              {[
                ["Lieu", "Rabat, Maroc"],
                ["Métiers", "Impression · Plans · Repro"],
                ["Contact", PHONE],
              ].map(([k, v]) => (
                <div key={k} className="bg-background p-5">
                  <p className="label-mono text-muted-foreground">{k}</p>
                  <p className="mt-2 font-semibold">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY / RÉALISATIONS (04) */}
      <RealisationsSection />

      {/* QUOTE FORM */}
      <section id="devis" className="scroll-mt-16 py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <SectionLabel n="05">Demande de devis</SectionLabel>
            <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight md:text-5xl">
              Parlez-nous de votre projet.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Quelques informations suffisent. Vous préférez parler directement ? Appelez-nous.
            </p>
            <a
              href={TEL}
              className="mt-8 inline-flex items-center gap-3 text-2xl font-bold transition hover:text-primary"
            >
              <Phone className="h-6 w-6 text-primary" /> {PHONE}
            </a>
          </div>
          <div className="reveal crop-marks bg-card p-6 shadow-sm md:p-10 lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-16 border-t border-border">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="reveal border-border p-8 md:border-r md:p-14">
            <SectionLabel n="06">Contact</SectionLabel>
            <div className="mt-10 space-y-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="label-mono text-muted-foreground">Adresse</p>
                  <p className="mt-1 text-xl font-semibold">{ADDRESS}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="label-mono text-muted-foreground">Téléphone</p>
                  <a href={TEL} className="mt-1 block text-xl font-semibold hover:text-primary">
                    {PHONE}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="label-mono text-muted-foreground">Horaires d'ouverture</p>
                  <p className="mt-1 text-base font-medium">{HOURS}</p>
                </div>
              </div>
            </div>
          </div>
          <iframe
            title="Plan d'accès Maroc Tirage"
            className="h-80 w-full grayscale md:h-full"
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent("36 rue Oued Sebou Rabat Maroc")}&output=embed`}
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
          <h2 className="reveal max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-5xl">
            Un projet d'impression ou de reprographie ?
          </h2>
          <a
            href="#devis"
            className="group inline-flex items-center gap-2 rounded-sm bg-ink px-8 py-4 font-semibold text-paper transition hover:bg-paper hover:text-ink"
          >
            Demander un devis{" "}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink pb-28 pt-16 text-paper md:pb-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
          <div className="md:col-span-2">
            <p className="text-2xl font-extrabold">
              Maroc<span className="text-primary">Tirage</span>
            </p>
            <p className="mt-3 max-w-sm text-sm opacity-60">
              Impression numérique, tirage de plans et reprographie à Rabat depuis 2001.
            </p>
          </div>
          <div>
            <p className="label-mono opacity-50">Services</p>
            <ul className="mt-4 space-y-2 text-sm opacity-80">
              {SERVICES.map((s) => (
                <li key={s.t}>{s.t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-mono opacity-50">Contact</p>
            <p className="mt-4 text-sm opacity-80">{ADDRESS}</p>
            <a href={TEL} className="mt-2 block text-sm opacity-80 hover:text-primary">
              {PHONE}
            </a>
            <p className="mt-2 text-xs opacity-60">{HOURS}</p>
          </div>
        </div>
        <div className="label-mono mx-auto mt-12 max-w-7xl border-t border-paper/15 px-5 pt-6 opacity-40 md:px-8">
          © {new Date().getFullYear()} Maroc Tirage · Rabat
        </div>
      </footer>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-background md:hidden">
        <a href={TEL} className="flex items-center justify-center gap-2 py-4 font-semibold">
          <Phone className="h-4 w-4 text-primary" /> Appeler
        </a>
        <a
          href="#devis"
          className="flex items-center justify-center gap-2 bg-primary py-4 font-semibold text-primary-foreground"
        >
          Demander un devis
        </a>
      </div>

      <Chatbot />
    </div>
  );
}
