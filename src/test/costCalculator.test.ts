import { describe, expect, it } from "vitest";
import { calculateLicenseCost, getDefaultCalculatorInput, parseGermanPrice } from "@/lib/costCalculator";

describe("Führerschein-Kostenrechner", () => {
  it("liest deutsche Preise einschließlich Tausenderpunkt", () => {
    expect(parseGermanPrice("2.950,00€")).toBe(2950);
    expect(parseGermanPrice("129,83€")).toBe(129.83);
  });

  it("berechnet Klasse B in Hannover mit 20 Übungs- und 12 Sonderfahrten", () => {
    const result = calculateLicenseCost(getDefaultCalculatorInput("hannover", "B"));
    expect(result.schoolTotal).toBe(2490);
    expect(result.externalTotal).toBe(0);
    expect(result.total).toBe(2490);
  });

  it("berücksichtigt bei B197 die hinterlegte Testfahrt von 50 Euro", () => {
    const result = calculateLicenseCost(getDefaultCalculatorInput("hannover", "B197"));
    expect(result.lines.find((line) => line.id === "b197-test")?.total).toBe(50);
    expect(result.total).toBe(2540);
  });

  it("trennt in Bremen Fahrschul- und externe Prüfungsgebühren", () => {
    const result = calculateLicenseCost(getDefaultCalculatorInput("bremen", "B"));
    expect(result.schoolTotal).toBe(2940);
    expect(result.externalTotal).toBe(154.82);
    expect(result.total).toBe(3094.82);
  });

  it("verwendet für B196 ausschließlich den hinterlegten Pauschalpreis", () => {
    const result = calculateLicenseCost(getDefaultCalculatorInput("garbsen", "B196"));
    expect(result.lines).toHaveLength(1);
    expect(result.total).toBe(750);
  });

  it("ignoriert negative oder ungültige Fahrstundenzahlen", () => {
    const input = { ...getDefaultCalculatorInput("hannover", "B"), regularLessons: -5 };
    const result = calculateLicenseCost(input);
    expect(result.lines.find((line) => line.id === "regular")).toBeUndefined();
    expect(result.total).toBe(1290);
  });
});
