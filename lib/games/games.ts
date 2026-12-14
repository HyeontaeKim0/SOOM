/**
 * 2026 KBO 정규시즌 결과 일정 720경기 [날짜, 시간, 원정, 홈].
 * 출처: github.com/dentearl/kbo-data (KBO 홈페이지를 자동 수집한 비공식 자료, 2026-12-14 받음).
 * 2027 일정이 들어오면 교체한다.
 */
import type { TeamCode } from "@/lib/utils/teams";
import rows from "@/lib/games/games2026.json";

export type Game = {
  id: string;
  /** YYYY-MM-DD (KST) */
  date: string;
  time: string;
  home: TeamCode;
  away: TeamCode;
};

export const GAMES: Game[] = (rows as string[][]).map(
  ([date, time, away, home]) => ({
    id: `${date}-${time}-${home}`,
    date,
    time,
    away: away as TeamCode,
    home: home as TeamCode,
  }),
);

/** 일정이 있는 마지막 날. 비시즌에 캘린더가 빈 달로 열리지 않게 한다. */
export const LAST_GAME_DATE = GAMES[GAMES.length - 1].date;

/** month는 1~12. */
export function getGames(year: number, month: number): Game[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}-`;
  return GAMES.filter((game) => game.date.startsWith(prefix));
}
