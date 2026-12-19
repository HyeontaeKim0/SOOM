import Image from "next/image";
import { TEAM_IMAGES } from "@/components/team/teamImages";
import type { Game } from "@/lib/games/games";
import { findTeam, type TeamCode } from "@/lib/utils/teams";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** 응원팀의 다음 경기. 개막 전에는 개막전, 개막 뒤에는 다음 경기가 된다. */
export default function NextGameCard({
  teamCode,
  next,
}: {
  teamCode: TeamCode;
  next: { game: Game; daysLeft: number; isOpening: boolean } | null;
}) {
  if (!next) return null;

  const { game, daysLeft, isOpening } = next;
  const isHome = game.home === teamCode;
  const mine = findTeam(teamCode)!;
  const rival = findTeam(isHome ? game.away : game.home)!;
  const stadium = findTeam(game.home)!.stadium;
  const weekday =
    WEEKDAYS[new Date(`${game.date}T00:00:00Z`).getUTCDay()];
  const [, month, day] = game.date.split("-").map(Number);

  return (
    <section
      aria-label={isOpening ? "개막전" : "다음 경기"}
      className="flex items-center justify-between gap-3 rounded-sm bg-signature p-4 text-white"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <span className="text-sm font-semibold text-[#d4d4d4]">
          {isOpening ? `${mine.short} 개막전` : "다음 경기"}
        </span>
        <span className="text-4xl font-bold leading-none">
          {daysLeft === 0 ? "D-DAY" : `D-${daysLeft}`}
        </span>
        <span className="text-base font-bold">
          vs {rival.name}
        </span>
        <span className="text-sm text-[#d4d4d4]">
          {month}월 {day}일({weekday}) · {game.time && `${game.time} · `}
          {stadium} · {isHome ? "홈" : "원정"}
        </span>
      </div>
      {/* 왼쪽은 응원팀, 오른쪽은 마주 보도록 좌우 반전한 상대팀 */}
      <div className="flex shrink-0 items-end gap-1">
        <Image
          src={TEAM_IMAGES[mine.code]}
          alt=""
          sizes="64px"
          className="h-16 w-auto sm:h-20"
        />
        <Image
          src={TEAM_IMAGES[rival.code]}
          alt=""
          sizes="64px"
          className="h-16 w-auto -scale-x-100 sm:h-20"
        />
      </div>
    </section>
  );
}
