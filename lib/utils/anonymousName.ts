import type { Role } from "@prisma/client";
import { findTeam } from "@/lib/utils/teams";

/**
 * userId를 기반으로 결정론적인 익명 닉네임을 생성합니다.
 * 번호는 userId로 정해지고, 호칭은 응원팀을 따릅니다. (예: "지나가는 사자 1234")
 * 팀 정보가 없는 예전 글은 "지나가는 숨숨 XXXX"로 남습니다.
 */
export function getAnonymousName(userId: string, team?: string | null): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = (hash * 31 + userId.charCodeAt(i)) >>> 0;
  }
  const num = (hash % 9000) + 1000; // 1000 ~ 9999
  return `지나가는 ${findTeam(team)?.mascot ?? "숨숨"} ${num}`;
}

export function getDisplayName(options: {
  userId: string;
  role?: Role | null;
  nickname?: string | null;
  team?: string | null;
}): string {
  if (options.role === "ADMIN") return "관리자";
  if (options.nickname) return options.nickname;
  return getAnonymousName(options.userId, options.team);
}
