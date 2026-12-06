import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, FileText, Scale } from "lucide-react";
import CostCalculator from "@/components/CostCalculator";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-driving.jpg";

const canonical = "https://fahrschule-metropol.de/fuehrerschein-kosten";

const LicenseCosts = () => (
  <div className="min-h-screen">
    <SEO
      title="Führerschein Kosten 2027 berechnen | Fahrschule Metropol"
      description="Führerschein Kosten transparent berechnen: Standort, Klasse und Fahrstunden wählen. Aktuelle Preise für Hannover, Garbsen und Bremen."
      canonical={canonical}
      includeHreflang={false}
      jsonLd={[
        { "@context": "https://schema.org", "@type": "WebPage", name: "Führerschein-Kostenrechner", url: canonical, inLanguage: "de", dateModified: "2026-12-06" },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://fahrschule-metropol.de/" },
          { "@type": "ListItem", position: 2, name: "Führerschein Kosten", item: canonical },
        ] },
      ]}
    />
    <section className="relative overflow-hidden bg-foreground pb-20 pt-32 text-background md:pb-28 md:pt-44">
      <img src={heroImage} alt="Fahrschulauto der Fahrschule Metropol" className="absolute inset-0 h-full w-full object-cover opacity-25" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/85 to-foreground" />
      <div className="container relative mx-auto max-w-5xl px-4 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Klar kalkulieren · Sicher starten</p>
        <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.98] md:text-7xl">Was kostet dein <span className="text-primary">Führerschein?</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-background/70 md:text-lg">Wähle Standort, Führerscheinklasse und deine voraussichtlichen Fahrstunden. Du siehst jede Position – ohne versteckte Pauschalversprechen.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="cta" size="lg" asChild><a href="#kostenrechner">Jetzt Kosten berechnen <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
          <Button variant="outline" size="lg" className="border-background/20 bg-background/5 text-background hover:bg-background/10 hover:text-background" asChild><Link to="/preise">Alle Preislisten</Link></Button>
        </div>
      </div>
    </section>

    <section id="kostenrechner" className="scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4"><CostCalculator /></div>
    </section>

    <section className="bg-secondary/60 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Gut zu wissen</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold md:text-4xl">Diese Posten bestimmen die Führerscheinkosten</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: FileText, title: "Feste Grundkosten", text: "Grundbetrag, eventuell Lehrmaterial sowie die Anmeldung zur Theorie- und Praxisprüfung bilden den festen Rahmen. Die tatsächlichen Positionen unterscheiden sich nach Standort und Klasse." },
            { icon: CheckCircle, title: "Individuelle Fahrpraxis", text: "Wie viele Übungsfahrten du brauchst, hängt von Vorwissen, Lernfortschritt und Übungsmöglichkeiten ab. Eine seriöse Gesamtzahl lässt sich vorab nicht garantieren." },
            { icon: Scale, title: "Externe Gebühren", text: "Gebühren der Prüforganisation werden separat ausgewiesen, soweit sie in der Preisliste stehen. Behördengebühren, Sehtest und Erste-Hilfe-Kurs können zusätzlich anfallen." },
          ].map((item) => <article key={item.title} className="rounded-3xl border border-border bg-card p-7"><item.icon className="h-6 w-6 text-primary" /><h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-foreground p-8 text-background sm:flex-row sm:items-center">
          <div><h2 className="font-display text-2xl font-bold">Du möchtest deine Schätzung besprechen?</h2><p className="mt-2 text-sm text-background/65">Wir erklären dir die einzelnen Positionen persönlich und unverbindlich.</p></div>
          <Button variant="cta" size="lg" asChild><Link to="/kontakt?quelle=kosten">Beratung anfragen <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </div>
      </div>
    </section>
  </div>
);

export default LicenseCosts;
