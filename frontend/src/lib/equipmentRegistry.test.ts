import { formatEquipmentValidityDate } from "@/lib/equipmentRegistry";

describe("formatEquipmentValidityDate", () => {
  it("reads a date-only ISO value as a calendar date", () => {
    expect(formatEquipmentValidityDate("2026-03-01")).toBe("01.03.2026");
    expect(formatEquipmentValidityDate("2026-03-01T00:00:00")).toBe("01.03.2026");
  });

  it("keeps the empty marker", () => {
    expect(formatEquipmentValidityDate(null)).toBe("-");
    expect(formatEquipmentValidityDate("")).toBe("-");
  });
});
