import { describe, expect, it } from "vitest";
import { GAMES, getGames, getLastGameDate, getResult, getStartDate, getNextGame } from "@/lib/games/games";
import { TEAMS } from "@/lib/utils/teams";

describe("시즌 일정", () => {
  it("2026 정규시즌은 팀당 144경기다", () => {
    for (const { code } of TEAMS) {
      const played = GAMES.filter(
        (g) =>
          !g.series &&
          g.date < "2027" &&
          (g.home === code || g.away === code),
      );
      expect(played).toHaveLength(144);
    }
  });

  it("한국시리즈는 정규시즌 뒤에 있다", () => {
    const series = GAMES.filter((g) => g.series?.startsWith("한국시리즈"));

    expect(series).toHaveLength(5);
    expect(getGames(2026, 11)).toEqual(expect.arrayContaining(series));
  });

  it("2027 일정은 8/29까지 팀당 135경기, 675경기다", () => {
    const next = GAMES.filter((g) => g.date >= "2027");

    expect(next).toHaveLength(675);
    expect(next.every((g) => g.homeScore === null && g.awayScore === null)).toBe(
      true,
    );
    expect(getGames(2027, 3)[0].date).toBe("2027-03-20");
    expect(getLastGameDate("lg")).toBe("2027-08-29");
    for (const { code } of TEAMS) {
      expect(
        next.filter((g) => g.home === code || g.away === code),
      ).toHaveLength(135);
    }
  });

  it("팀마다 같은 날 두 번 뛰지 않는다", () => {
    for (const { code } of TEAMS) {
      const dates = GAMES.filter(
        (g) => g.date >= "2027" && (g.home === code || g.away === code),
      ).map((g) => g.date);
      expect(new Set(dates).size).toBe(dates.length);
    }
  });

  it("개막전은 3/20이고 시작 날은 오늘 이후 첫 경기다", () => {
    expect(getStartDate("lg", "2026-12-19")).toBe("2027-03-20");
    expect(getStartDate("lg", "2027-03-22")).toBe("2027-03-23");
    expect(getStartDate("lg", "2027-12-01")).toBe("2027-08-29");
  });

  it("팀의 다음 경기와 남은 날을 센다", () => {
    const first = getNextGame("kia", "2026-12-19")!;
    expect(first.game.date).toBe("2027-03-20");
    expect(first.game.home).toBe("kia");
    expect(first.daysLeft).toBe(91);
    expect(first.isOpening).toBe(true);

    const today = getNextGame("kia", "2027-03-20")!;
    expect(today.daysLeft).toBe(0);

    const second = getNextGame("kia", "2027-03-22")!;
    expect(second.game.date).toBe("2027-03-23");
    expect(second.isOpening).toBe(false);

    expect(getNextGame("kia", "2027-09-01")).toBeNull();
  });

  it("2026 팀마다 마지막 경기 날이 다르다", () => {
    const last = (t: "kt" | "nc") =>
      GAMES.filter(
        (g) => g.date < "2027" && (g.home === t || g.away === t),
      ).at(-1)!.date;

    expect(last("kt")).toBe("2026-11-08");
    expect(last("nc") <= "2026-10-12").toBe(true);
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
    expect(getResult(GAMES.at(-1)!, "lg")).toBeNull();
    const scored = { ...game, homeScore: 5, awayScore: 3 };

    expect(getResult(scored, game.home)).toBe("승");
    expect(getResult(scored, game.away)).toBe("패");
    expect(getResult({ ...scored, awayScore: 5 }, game.home)).toBe("무");
  });
});
