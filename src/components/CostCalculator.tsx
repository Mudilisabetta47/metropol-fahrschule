import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Calculator, Check, Info, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { priceData } from "@/data/priceData";
import {
  calculateLicenseCost,
  formatEuro,
  getCalculatorClasses,
  getDefaultCalculatorInput,
  type CalculatorInput,
} from "@/lib/costCalculator";
import { trackEvent } from "@/lib/analytics";

const classLabels: Record<string, string> = {
  B: "Klasse B · Schaltung",
  B197: "B197 · Automatik + Schaltkompetenz",
  Umschreiber: "Umschreibung ausländischer Führerschein",
};

const NumberField = ({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (value: number) => void }) => (
  <div className="space-y-2">
    <Label htmlFor={id}>{label}</Label>
    <Input id={id} type="number" min={0} max={100} step={1} inputMode="numeric" value={value} onChange={(event) => onChange(Number(event.target.value))} />
  </div>
);

const CostCalculator = ({ compact = false }: { compact?: boolean }) => {
  const [input, setInput] = useState<CalculatorInput>(() => getDefaultCalculatorInput());
  const classes = useMemo(() => getCalculatorClasses(input.locationSlug), [input.locationSlug]);
  const estimate = useMemo(() => calculateLicenseCost(input), [input]);
  const isPackage = ["B96", "B196"].includes(input.classKey);
  const currentItems = priceData.find((location) => location.slug === input.locationSlug)?.classes
    .find((entry) => entry.klasse === (input.classKey === "B197" ? "B" : input.classKey))?.items ?? [];
  const hasGenericSpecial = currentItems.some((item) => item.leistung === "Sonderfahrt (45 Min)");
  const hasSeparateSpecial = currentItems.some((item) => /^(Überlandfahrt|Autobahnfahrt|Nachtfahrt)/.test(item.leistung));
  const hasMaterials = currentItems.some((item) => item.leistung === "Lehrmaterial");
  const hasQualification = input.classKey === "C";

  const updateSelection = (field: "locationSlug" | "classKey", value: string) => {
    const nextLocation = field === "locationSlug" ? value : input.locationSlug;
    const nextClasses = getCalculatorClasses(nextLocation);
    const nextClass = field === "classKey" ? value : nextClasses.includes(input.classKey) ? input.classKey : nextClasses[0];
    setInput(getDefaultCalculatorInput(nextLocation, nextClass));
    trackEvent(field === "locationSlug" ? "location_selected" : "license_selected", { location: nextLocation, license_class: nextClass });
  };

  const updateSpecial = (field: keyof CalculatorInput["specialTrips"], value: number) => {
    setInput((current) => ({ ...current, specialTrips: { ...current.specialTrips, [field]: value } }));
  };

  useEffect(() => {
    trackEvent("calculator_completed", { location: estimate.locationName, license_class: estimate.classKey, value: estimate.total, currency: "EUR" });
  }, [estimate.locationName, estimate.classKey, estimate.total]);

  const consultationUrl = `/kontakt?standort=${encodeURIComponent(estimate.locationName)}&klasse=${encodeURIComponent(estimate.classKey)}&quelle=kostenrechner`;

  return (
    <div className={`grid overflow-hidden rounded-3xl border border-border bg-card shadow-card ${compact ? "" : "lg:grid-cols-[1.05fr_0.95fr]"}`}>
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Calculator className="h-5 w-5" /></span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Persönliche Schätzung</p>
            <h2 className="font-display text-2xl font-extrabold">Was könnte dein Führerschein kosten?</h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Standort</Label>
            <Select value={input.locationSlug} onValueChange={(value) => updateSelection("locationSlug", value)}>
              <SelectTrigger aria-label="Standort für Kostenschätzung"><SelectValue /></SelectTrigger>
              <SelectContent>{priceData.map((location) => <SelectItem key={location.slug} value={location.slug}>{location.location}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Führerscheinklasse</Label>
            <Select value={input.classKey} onValueChange={(value) => updateSelection("classKey", value)}>
              <SelectTrigger aria-label="Klasse für Kostenschätzung"><SelectValue /></SelectTrigger>
              <SelectContent>{classes.map((classKey) => <SelectItem key={classKey} value={classKey}>{classLabels[classKey] ?? `Klasse ${classKey}`}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>

        {!isPackage && (
          <div className="mt-7 space-y-5">
            <NumberField id="regular-lessons" label="Geschätzte Übungsfahrten à 45 Minuten" value={input.regularLessons} onChange={(value) => setInput((current) => ({ ...current, regularLessons: value }))} />
            {(hasGenericSpecial || hasSeparateSpecial) && <fieldset>
              <legend className="mb-3 text-sm font-medium">Vorgesehene Sonderfahrten</legend>
              {hasGenericSpecial ? (
                <NumberField id="special-lessons" label="Anzahl Sonderfahrten" value={input.specialTrips.generic} onChange={(value) => updateSpecial("generic", value)} />
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  <NumberField id="overland" label="Überland" value={input.specialTrips.overland} onChange={(value) => updateSpecial("overland", value)} />
                  <NumberField id="motorway" label="Autobahn" value={input.specialTrips.motorway} onChange={(value) => updateSpecial("motorway", value)} />
                  <NumberField id="night" label="Nacht" value={input.specialTrips.night} onChange={(value) => updateSpecial("night", value)} />
                </div>
              )}
            </fieldset>}
            {hasMaterials && (
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox checked={input.includeMaterials} onCheckedChange={(checked) => setInput((current) => ({ ...current, includeMaterials: checked === true }))} />
                Lehrmaterial einberechnen
              </label>
            )}
            {hasQualification && (
              <label className="flex cursor-pointer items-center gap-3 text-sm">
                <Checkbox checked={input.includeQualification} onCheckedChange={(checked) => setInput((current) => ({ ...current, includeQualification: checked === true }))} />
                Beschleunigte Grundqualifikation inkl. IHK einberechnen
              </label>
            )}
          </div>
        )}

        <div className="mt-7 flex items-start gap-3 rounded-2xl bg-secondary p-4 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>Unverbindliche Schätzung auf Basis der aktuellen Preisliste. Die Zahl der Übungsfahrten ist individuell. Nicht ausgewiesene Behörden-, Sehtest-, Erste-Hilfe- oder weitere externe Kosten sind nicht enthalten.</p>
        </div>
      </div>

      <div className="bg-foreground p-6 text-background sm:p-8 lg:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Deine Kostenschätzung</p>
        <h3 className="mt-3 font-display text-3xl font-extrabold">{estimate.classKey} · {estimate.locationName}</h3>
        <div className="mt-8 space-y-3">
          {estimate.lines.map((line) => (
            <div key={line.id} className="flex items-start justify-between gap-4 border-b border-background/10 pb-3 text-sm">
              <span className="text-background/65">{line.quantity > 1 ? `${line.quantity} × ` : ""}{line.label}</span>
              <span className="whitespace-nowrap font-semibold tabular-nums">{formatEuro(line.total)}</span>
            </div>
          ))}
        </div>
        <div className="mt-7 space-y-2 text-sm">
          <div className="flex justify-between text-background/65"><span>Fahrschulgebühren</span><span>{formatEuro(estimate.schoolTotal)}</span></div>
          <div className="flex justify-between text-background/65"><span>Externe Prüfungsgebühren</span><span>{formatEuro(estimate.externalTotal)}</span></div>
        </div>
        <div className="mt-6 border-t border-background/20 pt-6">
          <span className="text-xs uppercase tracking-[0.18em] text-background/50">Geschätzte Gesamtkosten</span>
          <p className="mt-1 font-display text-4xl font-extrabold text-primary tabular-nums sm:text-5xl">{formatEuro(estimate.total)}</p>
        </div>
        <ul className="mt-6 space-y-2 text-xs text-background/60">
          <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" /> Aktuelle Preise aus der Standort-Preisliste</li>
          <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-primary" /> Transparente Einzelpositionen statt Pauschalversprechen</li>
        </ul>
        <Button variant="cta" size="lg" className="mt-8 w-full" asChild>
          <Link to={consultationUrl}>Beratung zu dieser Schätzung <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
        <button type="button" onClick={() => setInput(getDefaultCalculatorInput(input.locationSlug, input.classKey))} className="mx-auto mt-4 flex items-center gap-2 text-xs text-background/50 transition-colors hover:text-background">
          <RotateCcw className="h-3.5 w-3.5" /> Werte zurücksetzen
        </button>
      </div>
    </div>
  );
};

export default CostCalculator;
