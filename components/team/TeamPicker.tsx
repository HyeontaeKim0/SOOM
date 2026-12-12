"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { saveTeam } from "@/app/team/actions";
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
      <div className="grid grid-cols-2 gap-2">
        {TEAMS.map((team) => (
          <button
            key={team.code}
            type="button"
            disabled={isPending}
            onClick={() => handleSelect(team.code)}
            className={`h-14 rounded-lg border text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 ${
              selected === team.code
                ? "bg-signature text-white border-signature"
                : "bg-white text-[#111111] border-[#d4d4d4] hover:border-signature"
            }`}
          >
            {team.name}
          </button>
        ))}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
