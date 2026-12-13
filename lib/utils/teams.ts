/** KBO 10개 팀. code는 DB와 쿠키에 저장되므로 바꾸지 않는다. */
export const TEAMS = [
  { code: "samsung", name: "삼성 라이온즈", mascot: "사자" },
  { code: "kia", name: "KIA 타이거즈", mascot: "호랑이" },
  { code: "lg", name: "LG 트윈스", mascot: "쌍둥이" },
  { code: "doosan", name: "두산 베어스", mascot: "곰" },
  { code: "kt", name: "KT 위즈", mascot: "마법사" },
  { code: "ssg", name: "SSG 랜더스", mascot: "랜더" },
  { code: "lotte", name: "롯데 자이언츠", mascot: "거인" },
  { code: "hanwha", name: "한화 이글스", mascot: "독수리" },
  { code: "nc", name: "NC 다이노스", mascot: "공룡" },
  { code: "kiwoom", name: "키움 히어로즈", mascot: "영웅" },
] as const;

export const TEAM_COOKIE = "team";

export function findTeam(code: string | null | undefined) {
  return TEAMS.find((team) => team.code === code);
}
