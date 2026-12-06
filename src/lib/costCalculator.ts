import { priceData, type LicenseClassPrices, type PriceItem } from "@/data/priceData";

export type CostKind = "school" | "external";

export interface SpecialTripSelection {
  generic: number;
  overland: number;
  motorway: number;
  night: number;
}

export interface CalculatorInput {
  locationSlug: string;
  classKey: string;
  regularLessons: number;
  specialTrips: SpecialTripSelection;
  includeMaterials: boolean;
  includeQualification: boolean;
}

export interface CostLine {
  id: string;
  label: string;
  quantity: number;
  unitPrice: number;
  total: number;
  kind: CostKind;
}

export interface CostEstimate {
  locationName: string;
  classKey: string;
  lines: CostLine[];
  schoolTotal: number;
  externalTotal: number;
  total: number;
  hasUnlistedFees: boolean;
}

const round = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const cleanCount = (value: number) => Math.max(0, Math.min(100, Math.floor(Number.isFinite(value) ? value : 0)));

export const parseGermanPrice = (price: string): number => {
  const normalized = price.replace(/[^0-9,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const value = Number.parseFloat(normalized);
  if (!Number.isFinite(value)) throw new Error(`Ungültiger Preis: ${price}`);
  return value;
};

export const formatEuro = (value: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);

const findItem = (items: PriceItem[], matcher: (label: string) => boolean) =>
  items.find((item) => matcher(item.leistung));

const sourceClassName = (classKey: string) => classKey === "B197" ? "B" : classKey;

export const getCalculatorClasses = (locationSlug: string): string[] => {
  const location = priceData.find((entry) => entry.slug === locationSlug) ?? priceData[0];
  const classes = location.classes.map((entry) => entry.klasse).filter((entry) => entry !== "ASF");
  const withoutB197 = classes.filter((entry) => entry !== "B197");
  const bIndex = withoutB197.indexOf("B");
  if (bIndex >= 0) withoutB197.splice(bIndex + 1, 0, "B197");
  return withoutB197;
};

export const getDefaultCalculatorInput = (locationSlug = "hannover", classKey = "B"): CalculatorInput => {
  const common = {
    locationSlug,
    classKey,
    includeMaterials: true,
    includeQualification: false,
  };
  if (classKey === "B" || classKey === "B197") {
    return { ...common, regularLessons: 20, specialTrips: { generic: 12, overland: 5, motorway: 4, night: 3 } };
  }
  if (["A", "A1", "A2"].includes(classKey)) {
    return { ...common, regularLessons: 15, specialTrips: { generic: 12, overland: 5, motorway: 4, night: 3 } };
  }
  if (classKey === "BE") {
    return { ...common, regularLessons: 8, specialTrips: { generic: 5, overland: 3, motorway: 1, night: 1 } };
  }
  if (["C", "CE", "C1", "D", "DE"].includes(classKey)) {
    return { ...common, regularLessons: 15, specialTrips: { generic: 0, overland: 0, motorway: 0, night: 0 } };
  }
  if (classKey === "Umschreiber") {
    return { ...common, regularLessons: 10, specialTrips: { generic: 0, overland: 0, motorway: 0, night: 0 } };
  }
  return { ...common, regularLessons: 0, specialTrips: { generic: 0, overland: 0, motorway: 0, night: 0 } };
};

export const calculateLicenseCost = (input: CalculatorInput): CostEstimate => {
  const location = priceData.find((entry) => entry.slug === input.locationSlug);
  if (!location) throw new Error(`Unbekannter Standort: ${input.locationSlug}`);
  const priceClass: LicenseClassPrices | undefined = location.classes.find(
    (entry) => entry.klasse === sourceClassName(input.classKey),
  );
  if (!priceClass) throw new Error(`Klasse ${input.classKey} ist in ${location.location} nicht hinterlegt.`);

  const { items } = priceClass;
  const lines: CostLine[] = [];
  const addItem = (id: string, item: PriceItem | undefined, quantity = 1, label?: string) => {
    if (!item || quantity <= 0) return;
    const unitPrice = parseGermanPrice(item.preis);
    lines.push({
      id,
      label: label ?? item.leistung,
      quantity,
      unitPrice,
      total: round(unitPrice * quantity),
      kind: /^TÜV/i.test(item.leistung) ? "external" : "school",
    });
  };

  const packageItem = findItem(items, (label) => label.startsWith("Pauschal") || label.startsWith("Kursentgelt"));
  if (packageItem) {
    addItem("package", packageItem);
  } else {
    addItem("base", findItem(items, (label) => label === "Grundbetrag"));
    const regularItem = findItem(items, (label) => label === "Übungsfahrt (45 Min)" || label === "Fahrstunde (45 Min)");
    addItem("regular", regularItem, cleanCount(input.regularLessons), "Übungsfahrten (je 45 Min)");

    const genericItem = findItem(items, (label) => label === "Sonderfahrt (45 Min)");
    if (genericItem) {
      addItem("special", genericItem, cleanCount(input.specialTrips.generic), "Sonderfahrten (je 45 Min)");
    } else {
      addItem("overland", findItem(items, (label) => label.startsWith("Überlandfahrt")), cleanCount(input.specialTrips.overland));
      addItem("motorway", findItem(items, (label) => label.startsWith("Autobahnfahrt")), cleanCount(input.specialTrips.motorway));
      addItem("night", findItem(items, (label) => label.startsWith("Nachtfahrt")), cleanCount(input.specialTrips.night));
    }

    addItem("theory-school", findItem(items, (label) => label === "Prüfgebühr Theorie" || label === "Vorstellung theoretische Prüfung"));
    addItem("practice-school", findItem(items, (label) => label === "Prüfgebühr Praxis" || label === "Vorstellung praktische Prüfung"));
    addItem("theory-external", findItem(items, (label) => label.startsWith("TÜV") && label.toLowerCase().includes("theor")));
    addItem("practice-external", findItem(items, (label) => label.startsWith("TÜV") && (label.toLowerCase().includes("prakt"))));
    if (input.classKey === "B197") addItem("b197-test", findItem(items, (label) => label === "Testfahrt B197"));
    if (input.includeMaterials) addItem("materials", findItem(items, (label) => label === "Lehrmaterial"));
    if (input.includeQualification) addItem("qualification", findItem(items, (label) => label.startsWith("Beschl. Grundqualifikation")));
  }

  const schoolTotal = round(lines.filter((line) => line.kind === "school").reduce((sum, line) => sum + line.total, 0));
  const externalTotal = round(lines.filter((line) => line.kind === "external").reduce((sum, line) => sum + line.total, 0));
  return {
    locationName: location.location,
    classKey: input.classKey,
    lines,
    schoolTotal,
    externalTotal,
    total: round(schoolTotal + externalTotal),
    hasUnlistedFees: !items.some((item) => item.leistung.startsWith("TÜV")),
  };
};
