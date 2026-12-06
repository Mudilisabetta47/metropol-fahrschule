import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import logoImage from "@/assets/logo.avif";
import {
  OPEN_LOCATION_MODAL_EVENT,
  LOCATION_CHANGED_EVENT,
  getPreferredLocation,
} from "@/components/LocationWelcomeModal";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();
  const [preferredLocation, setPreferredLocation] = useState<string | null>(null);

  useEffect(() => {
    setPreferredLocation(getPreferredLocation());
    const handler = () => setPreferredLocation(getPreferredLocation());
    window.addEventListener(LOCATION_CHANGED_EVENT, handler);
    return () => window.removeEventListener(LOCATION_CHANGED_EVENT, handler);
  }, []);

  const openLocationModal = () => window.dispatchEvent(new Event(OPEN_LOCATION_MODAL_EVENT));

  const fuehrerscheinDropdown = [
    { label: t("nav.licenseClasses"), path: "/fuehrerscheinklassen" },
    { label: t("nav.firstAid"), path: "/erste-hilfe" },
    { label: t("nav.seminar"), path: "/aufbauseminar" },
  ];

  const extraLabels: Record<string, { costs: string; guide: string }> = {
    de: { costs: "Kosten", guide: "Ratgeber" },
    en: { costs: "Costs", guide: "Guide" },
    tr: { costs: "Maliyet", guide: "Rehber" },
    ar: { costs: "التكاليف", guide: "الدليل" },
  };
  const extra = extraLabels[i18n.language] ?? extraLabels.de;
  const navLinks = [
    { label: t("nav.home"), num: "01", path: "/" },
    { label: t("nav.license"), num: "02", path: "/fuehrerscheinklassen", hasDropdown: true },
    { label: t("nav.classes"), num: "03", path: "/preise" },
    { label: extra.costs, num: "04", path: "/fuehrerschein-kosten" },
    { label: extra.guide, num: "05", path: "/ratgeber" },
    { label: t("nav.contact"), num: "06", path: "/kontakt" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setOpen(false); setDropdownOpen(false); }, [location.pathname]);

  const isHome = location.pathname === "/";
  const showSolid = scrolled || !isHome;

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showSolid
            ? "bg-card/95 backdrop-blur-xl border-b border-border shadow-card"
            : "bg-transparent"
        }`}
      >
        <div className="h-[3px] w-full gradient-primary" />

        <div className="container mx-auto flex h-[72px] items-center justify-between px-4 lg:h-[80px]">
          <Link to="/" className="flex items-center group">
            <img
              src={logoImage}
              alt="Fahrschule Metropol Logo"
              className={`h-20 w-auto transition-all duration-300 group-hover:scale-105 ${
                showSolid ? "brightness-0" : "brightness-0 invert"
              }`}
            />
          </Link>

          <div className="flex-1" />

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Hauptnavigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path ||
                (link.hasDropdown && (location.pathname.startsWith("/fuehrerschein") || location.pathname === "/erste-hilfe" || location.pathname === "/aufbauseminar"));

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.path}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      to={link.path}
                      className={`group relative flex items-center gap-0.5 px-5 py-2 text-[15px] transition-all duration-200 ${
                        isActive
                          ? showSolid ? "text-foreground" : "text-primary-foreground"
                          : showSolid
                          ? "text-muted-foreground hover:text-foreground"
                          : "text-primary-foreground/50 hover:text-primary-foreground"
                      }`}
                    >
                      <span className="font-medium tracking-wide">{link.label}</span>
                      <sup className={`ml-0.5 text-[10px] font-bold ${
                        isActive ? "text-primary" : showSolid ? "text-muted-foreground/50" : "text-primary-foreground/30"
                      }`}>
                        {link.num}
                      </sup>
                      <ChevronDown className={`h-3.5 w-3.5 ml-0.5 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""} ${
                        showSolid ? "text-muted-foreground/50" : "text-primary-foreground/30"
                      }`} />
                      {isActive && (
                        <motion.div
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-5 right-5 h-[2px] gradient-primary rounded-full"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                    </Link>

                    {/* Dropdown */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-1 w-56 rounded-xl border border-border bg-card p-1.5 shadow-card-hover"
                        >
                          {fuehrerscheinDropdown.map((item) => (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                                location.pathname === item.path
                                  ? "bg-primary/10 text-primary"
                                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
                              }`}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`group relative px-5 py-2 text-[15px] transition-all duration-200 ${
                    isActive
                      ? showSolid ? "text-foreground" : "text-primary-foreground"
                      : showSolid
                      ? "text-muted-foreground hover:text-foreground"
                      : "text-primary-foreground/50 hover:text-primary-foreground"
                  }`}
                >
                  <span className="font-medium tracking-wide">{link.label}</span>
                  <sup className={`ml-0.5 text-[10px] font-bold ${
                    isActive ? "text-primary" : showSolid ? "text-muted-foreground/50" : "text-primary-foreground/30"
                  }`}>
                    {link.num}
                  </sup>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-5 right-5 h-[2px] gradient-primary rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button + Location Switcher */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={openLocationModal}
              aria-label="Standort wechseln"
              className={`group flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 ${
                showSolid
                  ? "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                  : "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
              }`}
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="hidden xl:inline">
                {preferredLocation ? preferredLocation : "Standort"}
              </span>
              <span className="xl:hidden">{preferredLocation ?? "Standort"}</span>
            </button>
            <Button asChild className="group rounded-full pl-1.5 pr-6 py-2 h-12 gap-3 gradient-primary text-primary-foreground font-bold text-[15px] shadow-cta hover:shadow-glow transition-all duration-300 border-0">
              <Link to="/anmeldung">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20 transition-all duration-300 group-hover:bg-primary-foreground/30">
                  <ArrowRight className="h-4 w-4" />
                </span>
                {t("nav.cta")}
              </Link>
            </Button>
          </div>

          {/* Mobile: location + menu toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={openLocationModal}
              aria-label="Standort wechseln"
              className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                showSolid
                  ? "bg-secondary text-foreground hover:bg-accent"
                  : "bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20"
              }`}
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span className="max-w-[80px] truncate">{preferredLocation ?? "Standort"}</span>
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                showSolid ? "text-foreground hover:bg-secondary" : "text-primary-foreground hover:bg-primary-foreground/10"
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden bg-card/98 backdrop-blur-xl border-t border-border lg:hidden"
            >
              <nav className="container mx-auto flex flex-col gap-1 px-4 py-5">
                {navLinks.map((link) => (
                  <div key={link.path}>
                    <Link
                      to={link.path}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        location.pathname === link.path ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-muted-foreground/50 font-bold">{link.num}</span>
                    </Link>
                    {link.hasDropdown && (
                      <div className="ml-4 mt-1 space-y-0.5">
                        {fuehrerscheinDropdown.filter(d => d.path !== link.path).map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className={`block rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                              location.pathname === item.path
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-secondary"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {/* Extra links */}
                {[
                  { label: t("nav.about"), path: "/ueber-uns" },
                  { label: t("nav.locations"), path: "/standorte" },
                  { label: t("nav.faq"), path: "/faq" },
                ].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      location.pathname === link.path ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4">
                  <Button className="w-full rounded-xl gradient-primary text-primary-foreground font-bold border-0 shadow-cta" asChild>
                    <Link to="/anmeldung">
                      <ArrowRight className="h-4 w-4 mr-2" /> {t("nav.cta")}
                    </Link>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sticky mobile CTA */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: "spring", bounce: 0.1, duration: 0.4 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-xl border-t border-border p-3 shadow-card lg:hidden"
          >
            <Button className="w-full rounded-xl gradient-primary text-primary-foreground font-bold border-0 shadow-cta" asChild>
              <Link to="/anmeldung">{t("nav.cta")} <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
