import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, CalendarDays, CheckCircle, Clock, ExternalLink } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import NotFound from "@/pages/NotFound";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { getGuideArticle } from "@/data/guideData";
import heroImage from "@/assets/hero-driving.jpg";

const GuideArticlePage = ({ slugOverride, canonicalPath, showContact = false }: { slugOverride?: string; canonicalPath?: string; showContact?: boolean }) => {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride ?? params.slug ?? "";
  const article = getGuideArticle(slug);
  if (!article) return <NotFound />;
  if (article.path && !canonicalPath) return <Navigate to={article.path} replace />;

  const path = canonicalPath ?? `/ratgeber/${article.slug}`;
  const canonical = `https://fahrschule-metropol.de${path}`;
  const formattedDate = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(`${article.updatedAt}T12:00:00`));

  return (
    <div className="min-h-screen">
      <SEO title={article.seoTitle} description={article.description} canonical={canonical} includeHreflang={false} jsonLd={[
        { "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.description, datePublished: article.updatedAt, dateModified: article.updatedAt, inLanguage: "de", mainEntityOfPage: canonical, author: { "@type": "Organization", name: "Fahrschule Metropol", url: "https://fahrschule-metropol.de/" }, publisher: { "@id": "https://fahrschule-metropol.de/#organization" } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: "https://fahrschule-metropol.de/" },
          { "@type": "ListItem", position: 2, name: "Ratgeber", item: "https://fahrschule-metropol.de/ratgeber" },
          { "@type": "ListItem", position: 3, name: article.shortTitle, item: canonical },
        ] },
      ]} />
      <section className="relative overflow-hidden bg-foreground py-24 text-background md:py-32">
        <img src={heroImage} alt="Fahrschulauto der Fahrschule Metropol" className="absolute inset-0 h-full w-full object-cover opacity-20" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/65" />
        <div className="container relative mx-auto max-w-5xl px-4">
          <nav aria-label="Brotkrumen" className="mb-8 flex items-center gap-2 text-xs text-background/50"><Link to="/ratgeber" className="hover:text-primary">Ratgeber</Link><span>/</span><span>{article.category}</span></nav>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight md:text-6xl">{article.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-background/65 md:text-lg">{article.excerpt}</p>
          <div className="mt-7 flex flex-wrap gap-5 text-xs text-background/50"><span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> Aktualisiert: {formattedDate}</span><span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {article.readingMinutes} Minuten Lesezeit</span></div>
        </div>
      </section>

      <div className="container mx-auto grid max-w-6xl gap-12 px-4 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="max-w-3xl">
          {article.sections.map((section, index) => (
            <section key={section.heading} className={index > 0 ? "mt-12" : ""}>
              <span className="text-xs font-bold tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold md:text-3xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-8 text-muted-foreground">{paragraph}</p>)}
              {section.bullets && <ul className="mt-6 space-y-3">{section.bullets.map((bullet) => <li key={bullet} className="flex items-start gap-3 text-sm leading-relaxed text-foreground"><CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{bullet}</li>)}</ul>}
            </section>
          ))}

          {article.sources && <aside className="mt-14 rounded-2xl border border-border bg-secondary/60 p-6"><h2 className="text-sm font-bold">Offizielle Quellen und Rechtsgrundlagen</h2><ul className="mt-3 space-y-2">{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">{source.label}<ExternalLink className="h-3.5 w-3.5" /></a></li>)}</ul><p className="mt-4 text-xs leading-relaxed text-muted-foreground">Allgemeine Informationen, keine Rechtsberatung. Die zuständige Behörde oder Prüfstelle entscheidet im Einzelfall.</p></aside>}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-foreground p-6 text-background"><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Nächster Schritt</p><h2 className="mt-3 font-display text-xl font-bold">Persönlich beraten lassen</h2><p className="mt-3 text-sm leading-relaxed text-background/60">Wir klären deine Ausgangslage und den passenden Weg an deinem Wunschstandort.</p><Button variant="cta" className="mt-5 w-full" asChild><Link to={`/kontakt?quelle=ratgeber-${article.slug}`}>Anfrage senden <ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
          <nav className="rounded-3xl border border-border bg-card p-6" aria-label="Passende Themen"><h2 className="text-sm font-bold">Passende Themen</h2><ul className="mt-4 space-y-3">{article.related.map((link) => <li key={link.label}>{link.path && <Link to={link.path} className="flex items-center justify-between gap-3 text-sm text-muted-foreground transition-colors hover:text-primary">{link.label}<ArrowRight className="h-4 w-4 shrink-0" /></Link>}</li>)}</ul></nav>
        </aside>
      </div>

      {showContact && <section className="bg-secondary/60 py-16"><div className="container mx-auto max-w-3xl px-4"><div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9"><p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Unverbindliche Anfrage</p><h2 className="mt-2 font-display text-3xl font-extrabold">Lass uns deine Situation klären</h2><p className="mb-7 mt-3 text-sm leading-relaxed text-muted-foreground">Schildere kurz deinen aktuellen Stand. Deine Anfrage geht direkt an den gewählten Standort.</p><ContactForm compact /></div></div></section>}
    </div>
  );
};

export default GuideArticlePage;
