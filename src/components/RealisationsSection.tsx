import { useState } from "react";
import { ArrowUpRight, Layers, MapPin, Ruler, X } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import plansImg from "@/assets/plans.jpg";

export type RealisationCategory =
  | "Tous"
  | "Tirage de plans"
  | "Impression numérique"
  | "Reprographie"
  | "Offset & Affiches";

export interface RealisationItem {
  id: string;
  num: string;
  title: string;
  category: Exclude<RealisationCategory, "Tous">;
  clientType: string;
  format: string;
  finish: string;
  summary: string;
  image: string;
  featured?: boolean;
}

const CATEGORIES: RealisationCategory[] = [
  "Tous",
  "Tirage de plans",
  "Impression numérique",
  "Reprographie",
  "Offset & Affiches",
];

const REALISATIONS: RealisationItem[] = [
  {
    id: "dce-architecture-rabat",
    num: "04.1",
    title: "Dossier complet de plans DCE & exécution",
    category: "Tirage de plans",
    clientType: "Cabinet d'architecture · Rabat",
    format: "Formats A0, A1 & A2 · Tracé noir et couleur haute précision",
    finish: "Pliage normalisé A4 avec bande de classement et cartouche visible",
    summary:
      "Reproduction de plans architecturaux et techniques pour un ensemble immobilier à Rabat, avec respect strict des échelles et livraison rapide par lots.",
    image: plansImg,
    featured: true,
  },
  {
    id: "supports-communication-pro",
    num: "04.2",
    title: "Supports de communication & nuanciers couleur",
    category: "Impression numérique",
    clientType: "Agence & Entreprise · Rabat-Salé",
    format: "A4 / A3+ · Papiers couchés et texturés 170g à 350g",
    finish: "Coupe au massicot de précision, rainage et pelliculage mat",
    summary:
      "Impression numérique haute définition de plaquettes commerciales, fiches techniques et supports événementiels avec contrôle colorimétrique.",
    image: heroImg,
  },
  {
    id: "dossiers-appels-offres-btp",
    num: "04.3",
    title: "Dossiers d'appels d'offres & mémoires techniques",
    category: "Reprographie",
    clientType: "Bureau d'études techniques (BET) · Agdal",
    format: "A4 recto-verso · Cahiers multi-exemplaires",
    finish: "Reliure spirale métallique / thermique, intercalaires et couverture transparente",
    summary:
      "Reprographie en série de dossiers de soumission et rapports d'ingénierie avec assemblage ordonné et contrôle page par page avant dépôt.",
    image: heroImg,
  },
  {
    id: "plans-reseaux-vrds",
    num: "04.4",
    title: "Plans topographiques & réseaux VRD",
    category: "Tirage de plans",
    clientType: "Entreprise BTP & Génie civil · Témara",
    format: "Tirage grand format en continu (largeur jusqu'à 914 mm)",
    finish: "Papier 90g haute résistance adapté aux consultations sur chantier",
    summary:
      "Tirage de plans de masse, profils en long et schémas techniques destinés aux équipes terrain et réunions de coordination de chantier.",
    image: plansImg,
  },
  {
    id: "affiches-grands-tirages",
    num: "04.5",
    title: "Affiches promotionnelles & tirages grand volume",
    category: "Offset & Affiches",
    clientType: "Institution & Organisateur d'événements · Rabat",
    format: "A2, A1 & 70×100 cm · Quadrichromie",
    finish: "Rendu contrasté, séchage rapide et conditionnement à plat ou en tube",
    summary:
      "Production d'affiches et d'imprimés en offset et grand format alliant régularité d'encrage et délais maîtrisés.",
    image: heroImg,
    featured: true,
  },
  {
    id: "archivage-plans-anciens",
    num: "04.6",
    title: "Duplication & remise au propre de plans techniques",
    category: "Reprographie",
    clientType: "Maître d'ouvrage · Quartier Hassan",
    format: "A1 / A0 · Duplication à l'identique",
    finish: "Nettoyage des contrastes et pliage atelier",
    summary:
      "Reproduction fidèle de dossiers existants pour archivage interne et transmission aux entreprises intervenantes.",
    image: plansImg,
  },
];

export function RealisationsSection() {
  const [activeCategory, setActiveCategory] = useState<RealisationCategory>("Tous");
  const [selected, setSelected] = useState<RealisationItem | null>(null);

  const items =
    activeCategory === "Tous"
      ? REALISATIONS
      : REALISATIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="realisations" className="scroll-mt-16 border-t border-border bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="label-mono flex items-center gap-3 text-muted-foreground">
              <span className="text-primary">04</span>
              <span className="h-px w-10 bg-border" />
              Réalisations
            </div>
            <h2 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">Nos travaux</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Exemples de tirages de plans, dossiers d'appels d'offres, impressions numériques et affiches réalisés dans notre atelier à Rabat.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer nos travaux par catégorie">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className={`group flex cursor-pointer flex-col border border-border bg-card transition hover:border-ink ${
                item.featured && activeCategory === "Tous" ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="label-mono bg-ink/90 px-2.5 py-1 text-paper">{item.category}</span>
                  <span className="label-mono bg-background/90 px-2 py-1 text-foreground">{item.num}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="label-mono text-primary">{item.clientType}</p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight transition group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">{item.format.split("·")[0].trim()}</span>
                  <span className="label-mono inline-flex items-center gap-1 text-foreground group-hover:text-primary">
                    Détails <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="animate-rise w-full max-w-2xl overflow-hidden border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-muted">
              <img src={selected.image} alt={selected.title} className="h-full w-full object-cover" />
              <button
                type="button"
                aria-label="Fermer l'aperçu"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-ink text-paper transition hover:bg-primary"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="label-mono absolute bottom-3 left-3 bg-primary px-2.5 py-1 text-primary-foreground">
                {selected.category}
              </span>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>{selected.clientType}</span>
              </div>
              <h3 className="mt-2 text-2xl font-black tracking-tight">{selected.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{selected.summary}</p>

              <div className="mt-6 grid gap-3 border-y border-border py-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="label-mono text-muted-foreground">Formats</p>
                    <p className="mt-1 text-xs font-medium">{selected.format}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="label-mono text-muted-foreground">Façonnage</p>
                    <p className="mt-1 text-xs font-medium">{selected.finish}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-sm border border-border px-4 py-2.5 text-xs font-semibold hover:bg-muted"
                >
                  Fermer
                </button>
                <a
                  href="#devis"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:bg-ink"
                >
                  Demander un devis similaire <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
