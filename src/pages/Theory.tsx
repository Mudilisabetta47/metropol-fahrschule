import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarCheck, CheckCircle, MapPin } from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-klassen.jpg";

const canonical = "https://fahrschule-metropol.de/theorieunterricht";

const Theory = () => (
  <div className="min-h-screen">
    <SEO title="Theorieunterricht in Hannover, Garbsen & Bremen | Metropol" description="Theorieunterricht für deinen Führerschein: Ablauf, Unterrichtsstoff, Lernmaterial und aktuelle Termine an deinem Metropol Standort." canonical={canonical} includeHreflang={false} jsonLd={{ "@context": "https://schema.org", "@type": "Service", name: "Theorieunterricht für die Fahrerlaubnis", provider: { "@id": "https://fahrschule-metropol.de/#organization" }, areaServed: ["Hannover", "Garbsen", "Bremen"], url: canonical }} />
    <section className="relative overflow-hidden bg-foreground py-28 text-background md:py-36">
      <img src={heroImage} alt="Fahrschule Metropol Theorieausbildung" className="absolute inset-0 h-full w-full object-cover opacity-25" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/55" />
      <div className="container relative mx-auto max-w-6xl px-4"><p className="text-xs font-bold uppercase tracking-[0.24em] text-primary">Verstehen. Üben. Bestehen.</p><h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-none md:text-7xl">Theorie, die dich <span className="text-primary">sicher</span> weiterbringt.</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-background/65 md:text-lg">Von den Verkehrsregeln bis zur Prüfungsvorbereitung: Wir verbinden Unterricht, Lernmaterial und persönliche Unterstützung.</p><Button variant="cta" size="lg" className="mt-8" asChild><Link to="/anmeldung">Ausbildung starten <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
    </section>
    <section className="py-16 md:py-24"><div className="container mx-auto max-w-6xl px-4"><div className="grid gap-5 md:grid-cols-3">{[
      { icon: BookOpen, title: "Grundstoff & Zusatzstoff", text: "Der Umfang richtet sich nach deiner Führerscheinklasse und möglichem Vorbesitz. Für den Ersterwerb der Klasse B umfasst der Unterricht 14 Doppelstunden Grundstoff und zwei Doppelstunden Zusatzstoff." },
      { icon: CalendarCheck, title: "Aktuelle Unterrichtstermine", text: "Die Termine unterscheiden sich nach Standort und Kurs. Den aktuellen Unterrichtsplan erhältst du direkt bei deiner Anmeldung oder von deinem Standortteam." },
      { icon: CheckCircle, title: "Gezielte Prüfungsvorbereitung", text: "Lerne mit dem vorgesehenen Lernmaterial, werte Fehler aus und kläre offene Fragen im Unterricht. Wir besprechen, wann eine Anmeldung zur Theorieprüfung sinnvoll ist." },
    ].map((item) => <article key={item.title} className="rounded-3xl border border-border bg-card p-7"><item.icon className="h-6 w-6 text-primary" /><h2 className="mt-5 font-display text-xl font-bold">{item.title}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.8fr]"><div className="rounded-3xl border border-border bg-card p-8"><h2 className="font-display text-3xl font-extrabold">Dein Unterricht am Wunschstandort</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">Wähle Hannover, Garbsen oder Bremen. Dort erhältst du die konkreten Termine und Informationen zum Kursbeginn für deine Klasse. Ein allgemeiner Wochenplan wäre für alle Standorte nicht verlässlich.</p><div className="mt-6 flex flex-wrap gap-3">{["hannover", "garbsen", "bremen"].map((slug) => <Link key={slug} to={`/standorte/${slug}`} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold capitalize transition-colors hover:border-primary hover:text-primary"><MapPin className="h-4 w-4" />{slug}</Link>)}</div></div><div className="rounded-3xl bg-foreground p-8 text-background"><h2 className="font-display text-2xl font-bold">Noch Fragen zum Unterricht?</h2><p className="mt-3 text-sm leading-relaxed text-background/60">Wir klären Unterrichtsumfang, Termine und deine Voraussetzungen persönlich.</p><Button variant="cta" className="mt-6" asChild><Link to="/kontakt?quelle=theorieunterricht">Termine erfragen <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div></div>
    </div></section>
  </div>
);

export default Theory;
