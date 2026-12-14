/**
 * 화면을 먼저 만들기 위한 샘플 일정. 실제 KBO 일정이 아니다.
 * 실제 일정을 DB에 넣으면 이 파일은 지운다.
 */
import { TEAMS, type TeamCode } from "@/lib/utils/teams";

export type Game = {
  id: string;
  /** YYYY-MM-DD (KST) */
  date: string;
  time: string;
  home: TeamCode;
  away: TeamCode;
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** 월요일은 쉬고, 화~목 / 금~일 3연전 단위로 상대가 바뀐다. month는 1~12. */
export function getSampleGames(year: number, month: number): Game[] {
  const games: Game[] = [];
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();

  for (let day = 1; day <= days; day++) {
    const utc = Date.UTC(year, month - 1, day);
    const weekday = new Date(utc).getUTCDay(); // 0=일
    if (weekday === 1) continue;

    const date = new Date(utc).toISOString().slice(0, 10);
    const time = weekday === 0 ? "14:00" : weekday === 6 ? "17:00" : "18:30";

    // 월요일 시작 주 번호(1970-01-05가 월요일)와 주중/주말로 3연전 번호를 정한다.
    const week = Math.floor((utc / DAY_MS - 4) / 7);
    const series = week * 2 + (weekday >= 2 && weekday <= 4 ? 0 : 1);

    // 한 팀은 고정하고 나머지를 돌리는 원형 대진
    const rest = TEAMS.slice(1).map((team) => team.code);
    const shift = series % rest.length;
    const circle = [TEAMS[0].code, ...rest.slice(shift), ...rest.slice(0, shift)];

    for (let i = 0; i < circle.length / 2; i++) {
      const pair = [circle[i], circle[circle.length - 1 - i]];
      const [home, away] = series % 2 === 0 ? pair : [pair[1], pair[0]];
      games.push({ id: `${date}-${home}`, date, time, home, away });
    }
  }

  return games;
}
