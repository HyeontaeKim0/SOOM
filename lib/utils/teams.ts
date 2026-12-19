/**
 * KBO 10개 팀. code는 DB와 쿠키에 저장되므로 바꾸지 않는다.
 * color는 카드 배경 등에 쓰는 팀 대표색 근사값(공식 색상표가 아니다).
 * ticketUrl은 홈팀 기준 예매처 (출처: KBO 홈페이지 티켓 안내, 2026-12-13 확인).
 */
export const TEAMS = [
  { code: "samsung", name: "삼성 라이온즈", mascot: "사자",
    short: "삼성", stadium: "대구", color: "#1b5fc1", ticketUrl: "https://www.ticketlink.co.kr/sports/baseball" },
  { code: "kia", name: "KIA 타이거즈", mascot: "호랑이",
    short: "KIA", stadium: "광주", color: "#e0112f", ticketUrl: "https://www.ticketlink.co.kr/sports/baseball" },
  { code: "lg", name: "LG 트윈스", mascot: "쌍둥이",
    short: "LG", stadium: "잠실", color: "#c30452", ticketUrl: "https://www.ticketlink.co.kr/sports/baseball" },
  { code: "doosan", name: "두산 베어스", mascot: "곰",
    short: "두산", stadium: "잠실", color: "#3b3a8f", ticketUrl: "https://nol.yanolja.com/ticket/genre/sports" },
  { code: "kt", name: "KT 위즈", mascot: "마법사",
    short: "KT", stadium: "수원", color: "#111111", ticketUrl: "https://www.ticketlink.co.kr/sports/baseball" },
  { code: "ssg", name: "SSG 랜더스", mascot: "랜더",
    short: "SSG", stadium: "인천", color: "#d4163c", ticketUrl: "https://ticket.ssg.com" },
  { code: "lotte", name: "롯데 자이언츠", mascot: "거인",
    short: "롯데", stadium: "사직", color: "#2f4f9e", ticketUrl: "https://ticket.giantsclub.com" },
  { code: "hanwha", name: "한화 이글스", mascot: "독수리",
    short: "한화", stadium: "대전", color: "#ff6a13", ticketUrl: "https://www.ticketlink.co.kr/sports/baseball" },
  { code: "nc", name: "NC 다이노스", mascot: "공룡",
    short: "NC", stadium: "창원", color: "#3b6bb5", ticketUrl: "https://ticket.ncdinos.com/login" },
  { code: "kiwoom", name: "키움 히어로즈", mascot: "영웅",
    short: "키움", stadium: "고척", color: "#8c1a3a", ticketUrl: "https://nol.yanolja.com/ticket/genre/sports" },
] as const;

export const TEAM_COOKIE = "team";

export function findTeam(code: string | null | undefined) {
  return TEAMS.find((team) => team.code === code);
}

export type TeamCode = (typeof TEAMS)[number]["code"];
