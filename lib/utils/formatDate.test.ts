import { describe, expect, it } from "vitest";
import formatDate from "@/lib/utils/formatDate";

describe("formatDate", () => {
  it("KST 기준 날짜를 같은 형식으로 만든다", () => {
    expect(formatDate("2026-12-13T03:00:00.000Z")).toBe("2026. 12. 13.");
  });

  it("UTC로는 전날이어도 KST 날짜로 센다", () => {
    expect(formatDate("2026-12-12T16:00:00.000Z")).toBe("2026. 12. 13.");
  });
});
