import { describe, it, expect } from "vitest";
import { calculateTaxes } from "./calculateTaxes";
import { mockBrackets } from "../mock/mockBrackets";

describe("calculateTaxes", () => {
  it("should return zero taxes for zero income", () => {
    const result = calculateTaxes(0, mockBrackets);
    expect(result.totalTaxes).toBe(0);
    expect(result.effectiveRate).toBe(0);
  });

  it("should calculate correct taxes for $50,000", () => {
    const result = calculateTaxes(50000, mockBrackets);
    expect(result.totalTaxes).toBeCloseTo(7500, 2);
  });

  it("should calculate correct taxes for $100,000", () => {
    const result = calculateTaxes(100000, mockBrackets);
    expect(result.totalTaxes).toBeCloseTo(17739.17, 2);
  });

  it("should handle brackets provided in random order", () => {
    const shuffledBrackets = [...mockBrackets].sort(() => Math.random() - 0.5);
    const result = calculateTaxes(100000, shuffledBrackets);
    expect(result.totalTaxes).toBeCloseTo(17739.17, 2);
  });
});
