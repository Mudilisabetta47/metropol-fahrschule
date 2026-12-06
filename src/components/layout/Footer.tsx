import { Link } from "react-router-dom";
import { Phone, Mail, Clock, ArrowUpRight, Facebook, Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";
import logoImage from "@/assets/logo.avif";

const seoLinks = [
  { label: "Führerschein Kosten berechnen", path: "/fuehrerschein-kosten" },
  { label: "Fahrschule wechseln", path: "/fahrschule-wechseln" },
  { label: "Führerschein umschreiben", path: "/fuehrerschein-umschreiben" },
  { label: "Theorieunterricht", path: "/theorieunterricht" },
  { label: "Führerschein Ratgeber", path: "/ratgeber" },
  { label: "Online anmelden", path: "/anmeldung" },
  { label: "Fahrschule Hannover", path: "/fahrschule-hannover" },
  { label: "Fahrschule Bremen", path: "/fahrschule-bremen" },
  { label: "Fahrschule Garbsen", path: "/fahrschule-garbsen" },
  { label: "Standort Hannover", path: "/standorte/hannover" },
  { label: "Standort Bremen", path: "/standorte/bremen" },
  { label: "Standort Garbsen", path: "/standorte/garbsen" },
  { label: "Führerschein B197", path: "/fuehrerschein/klasse-b197" },
  { label: "Führerschein Klasse B", path: "/fuehrerschein/klasse-b" },
  { label: "Führerschein Klasse A", path: "/fuehrerschein/klasse-a" },
  { label: "BF17 Hannover", path: "/fuehrerschein/klasse-b" },
  { label: "Motorrad Führerschein", path: "/fuehrerschein/klasse-a" },
  { label: "Erste Hilfe Kurs", path: "/erste-hilfe" },
  { label: "Aufbauseminar", path: "/aufbauseminar" },
  { label: "LKW Führerschein", path: "/fuehrerschein/klasse-c" },
  { label: "Bus Führerschein Bremen", path: "/fuehrerschein/klasse-d" },
  { label: "Führerschein Klasse BE", path: "/fuehrerschein/klasse-be" },
  { label: "Führerschein Klasse AM", path: "/fuehrerschein/klasse-am" },
  { label: "Führerschein Klasse A1", path: "/fuehrerschein/klasse-a1" },
  { label: "Führerschein Klasse A2", path: "/fuehrerschein/klasse-a2" },
  { label: "Führerschein Preise", path: "/preise" },
  { label: "FAQ Führerschein", path: "/faq" },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative border-t border-primary/20">
      {/* CTA Bar */}
      <div className="gradient-dark">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
          <p className="text-lg font-bold text-background font-display">
            {t("footer.ready")}
          </p>
          <Link
            to="/anmeldung"
            className="group flex items-center gap-2 gradient-primary rounded-xl px-6 py-3 text-sm font-bold text-background shadow-cta transition-all hover:shadow-glow"
          >
            {t("footer.signUp")}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div className="bg-foreground text-background">
        <div className="container mx-auto px-4 py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="mb-5">
                <img src={logoImage} alt="Fahrschule Metropol Logo" className="h-24 w-auto brightness-0 invert" />
              </div>
              <p className="text-xs text-background/65 mb-1">Inh. Vedat Özel</p>
              <p className="text-sm text-background/70 leading-relaxed">{t("footer.description")}</p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                <span className="text-yellow-300">★★★★★</span>
                <span>4.8</span>
                <span className="text-background/65">(127)</span>
              </div>
              <div className="mt-5 flex gap-3">
                {[
                  { icon: Instagram, href: "https://www.instagram.com/fahrschulemetropol/?hl=de", label: "Instagram" },
                  { icon: Facebook, href: "https://www.facebook.com/p/Fahrschule-Metropol-100037905975615/?locale=de_DE", label: "Facebook" },
                ].map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background/70 transition-colors hover:bg-background/20 hover:text-background">
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
                <a href="https://www.tiktok.com/@fahrschulemetropol" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background/70 transition-colors hover:bg-background/20 hover:text-background">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.39a8.16 8.16 0 004.76 1.51v-3.4a4.85 4.85 0 01-1-.81z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h2 className="mb-5 text-base font-bold font-display">{t("footer.ourClasses")}</h2>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: "PKW – Klasse B / B197", path: "/fuehrerschein/klasse-b" },
                  { label: "Motorrad – Klasse A", path: "/fuehrerschein/klasse-a" },
                  { label: "LKW – Klasse C/CE", path: "/fuehrerschein/klasse-c" },
                  { label: "Bus – Klasse D/DE", path: "/fuehrerschein/klasse-d" },
                  { label: t("nav.firstAid"), path: "/erste-hilfe" },
                  { label: t("nav.seminar"), path: "/aufbauseminar" },
                  { label: t("footer.allClasses"), path: "/fuehrerscheinklassen" },
                ].map((l) => (
                  <li key={l.path}>
                    <Link to={l.path} className="text-background/70 hover:text-background transition-colors duration-200">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-5 text-base font-bold font-display">{t("footer.locations")}</h2>
              <ul className="space-y-4 text-sm">
                {[
                  { name: "Hannover", addr: "Engelbosteler Damm 1, 30167 Hannover", path: "/standorte/hannover" },
                  { name: "Garbsen", addr: "Planetenring 25–27, 30823 Garbsen", path: "/standorte/garbsen" },
                  { name: "Bremen", addr: "Bahnhofsplatz 41, 28195 Bremen", path: "/standorte/bremen" },
                ].map((s) => (
                  <li key={s.name}>
                    <Link to={s.path} className="group block text-background/70 hover:text-background transition-colors">
                      <span className="font-semibold text-background">{s.name}</span><br />
                      <span className="text-xs text-background/65">{s.addr}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-5 text-base font-bold font-display">{t("footer.contactTitle")}</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-background/65" />
                  <div>
                    <span className="block text-xs text-background/65">{t("footer.phone")}</span>
                    <a href="tel:+495116425066" className="font-medium hover:underline">0511 – 642 50 66</a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-background/65" />
                  <div>
                    <span className="block text-xs text-background/65">{t("footer.email")}</span>
                    <a href="mailto:info@fahrschule-metropol.de" className="font-medium hover:underline">info@fahrschule-metropol.de</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-background/65" />
                  <div>
                    <span className="block text-xs text-background/65">{t("footer.hours")}</span>
                    <span className="font-medium">{t("footer.hoursMoFr")}</span><br />
                    <span className="font-medium">{t("footer.hoursAfternoon")}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10">
          <div className="container mx-auto px-4 py-8">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-background/65">{t("footer.trainingsLocations")}</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {seoLinks.map((link) => (
                <Link key={link.label} to={link.path} className="text-background/70 hover:text-background transition-colors">{link.label}</Link>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-xs text-background/65 leading-relaxed">{t("footer.seoText")}</p>
          </div>
        </div>

        <div className="border-t border-background/10">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-background/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Fahrschule Metropol. {t("footer.allRights")}</p>
            <div className="flex flex-wrap gap-6">
              <Link to="/impressum" className="hover:text-background transition-colors">{t("footer.imprint")}</Link>
              <Link to="/datenschutz" className="hover:text-background transition-colors">{t("footer.privacy")}</Link>
              <Link to="/login" className="hover:text-background transition-colors">{t("footer.staffLogin")}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
