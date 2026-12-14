import { describe, expect, it } from "vitest";
import { GAMES, getGames, getLastGameDate, getResult } from "@/lib/games/games";
import { TEAMS } from "@/lib/utils/teams";

describe("2026 시즌 일정", () => {
  it("정규시즌은 팀당 144경기다", () => {
    for (const { code } of TEAMS) {
      const played = GAMES.filter(
        (g) => !g.series && (g.home === code || g.away === code),
      );
      expect(played).toHaveLength(144);
    }
  });

  it("한국시리즈는 정규시즌 뒤에 있다", () => {
    const series = GAMES.filter((g) => g.series?.startsWith("한국시리즈"));

    expect(series).toHaveLength(5);
    expect(getGames(2026, 11)).toEqual(expect.arrayContaining(series));
  });

  it("팀마다 마지막 경기 날이 다르다", () => {
    expect(getLastGameDate("kt")).toBe("2026-11-08");
    expect(getLastGameDate("nc") <= "2026-10-12").toBe(true);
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

  it("응원팀 기준으로 승패를 가른다", () => {
    const [game] = GAMES;
    const scored = { ...game, homeScore: 5, awayScore: 3 };

    expect(getResult(scored, game.home)).toBe("승");
    expect(getResult(scored, game.away)).toBe("패");
    expect(getResult({ ...scored, awayScore: 5 }, game.home)).toBe("무");
  });
});
