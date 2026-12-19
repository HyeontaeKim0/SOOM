"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { saveTeam } from "@/app/team/actions";
import { TEAM_IMAGES } from "@/components/team/teamImages";
import { TEAMS } from "@/lib/utils/teams";

export default function TeamPicker({
  selected,
  next = "/home",
}: {
  selected?: string;
  next?: string;
}) {
  const router = useRouter();
  const { update } = useSession();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const handleSelect = (code: string) => {
    setError("");
    startTransition(async () => {
      try {
        await saveTeam(code);
        await update(); // 상단의 익명 이름이 바로 바뀌도록 세션을 다시 읽는다.
        router.push(next);
        router.refresh();
      } catch {
        setError("저장하지 못했습니다. 다시 시도해주세요.");
      }
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-[#525252]">
        응원팀을 고르면 우리 팀 경기 일정과 팬 커뮤니티가 열려요. 읽기는 로그인
        없이 되고, 글쓰기는 로그인 후에 할 수 있어요.
      </p>
      <div className="grid grid-cols-2 gap-2">
        {TEAMS.map((team) => (
          <button
            key={team.code}
            type="button"
            disabled={isPending}
            aria-pressed={selected === team.code}
            onClick={() => handleSelect(team.code)}
            className={`flex flex-col items-center overflow-hidden rounded-lg border-2 bg-white transition-colors cursor-pointer disabled:opacity-50 ${
              selected === team.code
                ? "border-signature"
                : "border-[#d4d4d4] hover:border-signature"
            }`}
          >
            <Image
              src={TEAM_IMAGES[team.code]}
              alt=""
              sizes="120px"
              className="h-32 w-auto pt-2"
            />
            <span
              className={`w-full py-2 text-sm font-bold ${
                selected === team.code
                  ? "bg-signature text-white"
                  : "text-[#111111]"
              }`}
            >
              {team.name}
            </span>
          </button>
        ))}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
