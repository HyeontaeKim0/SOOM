/**
 * 2026 KBO 정규시즌 720경기와 포스트시즌 결과 [날짜, 시간, 원정, 홈, 원정 점수, 홈 점수].
 * 출처: github.com/dentearl/kbo-data (KBO 홈페이지를 자동 수집한 비공식 자료, 2026-12-14 받음).
 * 포스트시즌 행은 끝에 "한국시리즈 1차전" 같은 이름이 더 있다.
 * 2027 일정이 들어오면 교체한다.
 */
import type { TeamCode } from "@/lib/utils/teams";
import regular from "@/lib/games/games2026.json";
import postseason from "@/lib/games/postseason2026.json";

export type Game = {
  id: string;
  /** YYYY-MM-DD (KST) */
  date: string;
  time: string;
  home: TeamCode;
  away: TeamCode;
  homeScore: number;
  awayScore: number;
  /** 포스트시즌 경기만 있다. */
  series?: string;
};

type Row = [string, string, TeamCode, TeamCode, number, number, string?];

export const GAMES: Game[] = ([...regular, ...postseason] as unknown as Row[]).map(
  ([date, time, away, home, awayScore, homeScore, series]) => ({
    id: `${date}-${time}-${home}`,
    date,
    time,
    away,
    home,
    awayScore,
    homeScore,
    series,
  }),
);

/** 팀의 마지막 경기 날. 비시즌에 캘린더가 빈 달로 열리지 않게 한다. */
export function getLastGameDate(team: TeamCode): string {
  return GAMES.filter((g) => g.home === team || g.away === team).at(-1)!.date;
}

/** month는 1~12. */
export function getGames(year: number, month: number): Game[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}-`;
  return GAMES.filter((game) => game.date.startsWith(prefix));
}

/** 해당 팀 기준의 승·무·패 */
export function getResult(game: Game, team: TeamCode): "승" | "무" | "패" {
  const diff =
    (game.homeScore - game.awayScore) * (game.home === team ? 1 : -1);
  return diff > 0 ? "승" : diff < 0 ? "패" : "무";
}
