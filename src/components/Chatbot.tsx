import { useState } from "react";
import { MessageCircle, RotateCcw, X } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const INITIAL_MSGS: Msg[] = [
  { from: "bot", text: "Bonjour 👋 Bienvenue chez Maroc Tirage à Rabat. Comment pouvons-nous vous aider ?" },
];

const ANSWERS: Record<string, string> = {
  "Impression numérique":
    "Maroc Tirage réalise vos impressions numériques à Rabat (plaquettes, rapports, supports commerciaux, finitions et reliures). Décrivez votre besoin dans le formulaire de devis.",
  "Tirage de plans":
    "Nous assurons le tirage de plans A2, A1, A0 et grands formats en continu (noir & couleur, pliage normalisé) pour architectes, BET et entreprises BTP.",
  Reprographie:
    "Reprographie, photocopie et montage de dossiers d'appels d'offres avec reliure. Pour un volume important, demandez un devis personnalisé.",
  "Voir nos réalisations":
    "Je vous redirige vers la galerie de nos réalisations récentes.",
  "Demander un devis":
    "Parfait ! Je vous emmène au formulaire de demande de devis.",
  "Horaires & Adresse":
    "📍 36, rue Oued Sebou, Rabat, Maroc\n🕒 Lun – Ven : 08h30 – 18h30 · Sam : 09h00 – 13h00\n📞 +212 537 77 12 77",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL_MSGS);

  const pick = (k: string) => {
    setMsgs((m) => [...m, { from: "user", text: k }, { from: "bot", text: ANSWERS[k] ?? "" }]);
    if (k === "Demander un devis") {
      setTimeout(() => {
        document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
      }, 650);
    } else if (k === "Voir nos réalisations") {
      setTimeout(() => {
        document.getElementById("realisations")?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
      }, 650);
    }
  };

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
      {open && (
        <div className="animate-rise mb-3 flex h-[470px] w-[min(92vw,370px)] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-paper">
            <div>
              <p className="font-bold">Maroc Tirage</p>
              <p className="label-mono opacity-60">Assistant · Rabat</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Réinitialiser la conversation"
                title="Nouvelle conversation"
                onClick={() => setMsgs(INITIAL_MSGS)}
                className="rounded p-1 opacity-75 transition hover:opacity-100"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button type="button" aria-label="Fermer" onClick={() => setOpen(false)} className="rounded p-1">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-sm ${
                  m.from === "bot" ? "bg-muted text-foreground" : "ml-auto bg-primary text-primary-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-border p-3">
            {Object.keys(ANSWERS).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => pick(k)}
                className="rounded-full border border-border px-3 py-1 text-xs font-medium transition hover:border-primary hover:text-primary"
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        type="button"
        aria-label="Ouvrir le chat"
        onClick={() => setOpen((o) => !o)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-xl transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
