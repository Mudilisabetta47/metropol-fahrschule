import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import SEO from "@/components/SEO";
import { guideArticles, type GuideArticle } from "@/data/guideData";
import heroImage from "@/assets/hero-driving.jpg";

const canonical = "https://fahrschule-metropol.de/ratgeber";
const categories = ["Alle", "Kosten", "Ausbildung", "Prüfung", "Führerscheinklassen", "Wechsel & Umschreibung"] as const;

const Guide = () => {
  const [category, setCategory] = useState<(typeof categories)[number]>("Alle");
  const articles = useMemo(() => category === "Alle" ? guideArticles : guideArticles.filter((article) => article.category === category), [category]);
  const articlePath = (article: GuideArticle) => article.path ?? `/ratgeber/${article.slug}`;

  return (
    <div className="min-h-screen">
      <SEO title="Führerschein Ratgeber 2027 | Fahrschule Metropol" description="Führerschein Wissen: Kosten, Anmeldung, Fahrstunden, Prüfungen, B197, BF17 und Umschreibung verständlich erklärt." canonical={canonical} includeHreflang={false} jsonLd={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Führerschein Ratgeber", url: canonical, inLanguage: "de", dateModified: "2026-12-06" }} />
      <section className="relative overflow-hidden bg-foreground py-28 text-background md:py-36">
        <img src={heroImage} alt="Fahrschulauto auf dem Weg zur Fahrprüfung" className="absolute inset-0 h-full w-full object-cover opacity-25" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/50" />
        <div className="container relative mx-auto max-w-6xl px-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-primary"><BookOpen className="h-4 w-4" /> Metropol Wissen</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-extrabold leading-none md:text-7xl">Dein Weg zum Führerschein. <span className="text-primary">Gut erklärt.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-background/65 md:text-lg">Klare Antworten zu Kosten, Ausbildung und Prüfung – mit offiziellen Quellen, aktuellen Standortpreisen und ohne Fahrschul-Floskeln.</p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Ratgeber-Themen filtern">
            {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${category === item ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`}>{item}</button>)}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <article key={article.slug} className="group flex min-h-[290px] flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em]"><span className="text-primary">{article.category}</span><span className="tabular-nums text-muted-foreground/50">{String(index + 1).padStart(2, "0")}</span></div>
                <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight"><Link to={articlePath(article)} className="transition-colors group-hover:text-primary">{article.title}</Link></h2>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" /> {article.readingMinutes} Min.</span>
                  <Link to={articlePath(article)} className="flex items-center gap-1 text-xs font-bold text-primary" aria-label={`${article.title} lesen`}>Lesen <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Guide;
