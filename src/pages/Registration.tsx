import { CheckCircle, FileCheck, MapPin, Send } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SEO from "@/components/SEO";
import heroImage from "@/assets/hero-kontakt.jpg";

const canonical = "https://fahrschule-metropol.de/anmeldung";

const Registration = () => (
  <div className="min-h-screen">
    <SEO title="Fahrschule Anmeldung online | Fahrschule Metropol" description="Unverbindlich bei Fahrschule Metropol anmelden: Standort und Führerscheinklasse wählen und deine Anfrage direkt an das Standortteam senden." canonical={canonical} includeHreflang={false} />
    <section className="relative overflow-hidden bg-foreground py-24 text-background md:py-32"><img src={heroImage} alt="Fahrschule Metropol Anmeldung" className="absolute inset-0 h-full w-full object-cover opacity-25" fetchPriority="high" /><div className="absolute inset-0 hero-overlay" /><div className="container relative mx-auto max-w-5xl px-4 text-center"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Dein erster Schritt</p><h1 className="mt-5 font-display text-5xl font-extrabold md:text-7xl">Bereit für deinen <span className="text-primary">Führerschein?</span></h1><p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-background/65">Sende deine unverbindliche Anfrage. Wir melden uns, klären deine Unterlagen und besprechen die nächsten Schritte.</p></div></section>
    <section className="py-16 md:py-24"><div className="container mx-auto max-w-6xl px-4"><div className="mb-12 grid gap-5 md:grid-cols-3">{[
      { icon: MapPin, step: "01", title: "Standort & Klasse", text: "Wähle Hannover, Garbsen oder Bremen und deine gewünschte Führerscheinklasse." },
      { icon: FileCheck, step: "02", title: "Persönliche Beratung", text: "Wir klären Vorkenntnisse, erforderliche Unterlagen und den passenden Ausbildungsbeginn." },
      { icon: Send, step: "03", title: "Ausbildung planen", text: "Du erhältst die Informationen zu Vertrag, Preisen und den nächsten Unterrichtsterminen." },
    ].map((item) => <div key={item.step} className="rounded-3xl border border-border bg-card p-6"><div className="flex items-center justify-between"><item.icon className="h-6 w-6 text-primary" /><span className="font-display text-2xl font-extrabold text-muted-foreground/20">{item.step}</span></div><h2 className="mt-4 font-display text-xl font-bold">{item.title}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>)}</div>
      <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9"><div className="mb-7"><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary"><CheckCircle className="h-4 w-4" /> Unverbindliche Anfrage</p><h2 className="mt-3 font-display text-3xl font-extrabold">Anmeldung vorbereiten</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Mit diesem Formular sendest du eine unverbindliche Anfrage, noch keinen verbindlichen Ausbildungsvertrag. Pflichtfelder sind mit * markiert.</p></div><ContactForm /></div>
    </div></section>
  </div>
);

export default Registration;
