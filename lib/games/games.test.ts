import { describe, expect, it } from "vitest";
import { GAMES, getGames } from "@/lib/games/games";
import { TEAMS } from "@/lib/utils/teams";

describe("2026 정규시즌 일정", () => {
  it("팀당 144경기다", () => {
    for (const { code } of TEAMS) {
      const played = GAMES.filter((g) => g.home === code || g.away === code);
      expect(played).toHaveLength(144);
    }
  });

  it("경기 id가 겹치지 않는다", () => {
    expect(new Set(GAMES.map((g) => g.id)).size).toBe(GAMES.length);
  });

  it("해당 월의 경기만 돌려준다", () => {
    const april = getGames(2026, 4);

    expect(april.length).toBeGreaterThan(0);
    expect(april.every((g) => g.date.startsWith("2026-04-"))).toBe(true);
    expect(getGames(2026, 12)).toEqual([]);
  });
});
