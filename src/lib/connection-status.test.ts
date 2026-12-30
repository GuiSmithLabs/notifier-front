import { toConnectionStatus } from "./connection-status";

const test = (success: boolean, createdAt: string) => ({
  id: "t1",
  smtpConfigurationId: "c1",
  success,
  error: success ? null : "Timeout",
  createdAt,
});
const UPDATED_AT = "2026-01-02T00:00:00.000Z";

describe("toConnectionStatus", () => {
  it("is untested without a test", () => {
    expect(toConnectionStatus(UPDATED_AT, null)).toBe("untested");
  });

  it("ignores a test older than the last edit", () => {
    expect(toConnectionStatus(UPDATED_AT, test(true, "2026-01-01T00:00:00.000Z"))).toBe("untested");
  });

  it("follows the result of a test made after the last edit", () => {
    expect(toConnectionStatus(UPDATED_AT, test(true, "2026-01-03T00:00:00.000Z"))).toBe("working");
    expect(toConnectionStatus(UPDATED_AT, test(false, "2026-01-03T00:00:00.000Z"))).toBe("failing");
  });
});
