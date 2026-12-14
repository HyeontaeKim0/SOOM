import { describe, expect, it } from "vitest";
import { getSampleGames } from "@/lib/games/sampleGames";
import { TEAMS } from "@/lib/utils/teams";

describe("getSampleGames", () => {
  const games = getSampleGames(2027, 4);

  it("월요일에는 경기가 없다", () => {
    for (const game of games) {
      expect(new Date(game.date).getUTCDay()).not.toBe(1);
    }
  });

  it("경기가 있는 날에는 10개 팀이 한 번씩 뛴다", () => {
    const dates = [...new Set(games.map((game) => game.date))];
    expect(dates.length).toBeGreaterThan(20);

    for (const date of dates) {
      const teams = games
        .filter((game) => game.date === date)
        .flatMap((game) => [game.home, game.away]);
      expect(new Set(teams).size).toBe(TEAMS.length);
      expect(teams).toHaveLength(TEAMS.length);
    }
  });
});
