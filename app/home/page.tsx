import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { auth } from "@/auth";
import TeamPicker from "@/components/team/TeamPicker";
import { findTeam, TEAM_COOKIE } from "@/lib/utils/teams";

export const metadata: Metadata = {
  title: "캘린더",
  alternates: {
    canonical: "/home",
  },
};

// 메인 탭. 비로그인도 사용할 수 있으므로 로그인 검사를 하지 않는다.
export default async function HomePage() {
  const session = await auth();
  const team = findTeam(
    session?.user?.team ?? (await cookies()).get(TEAM_COOKIE)?.value,
  );

  return (
    <div className="flex flex-1 bg-[#ffffff] font-sans w-full">
      <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto px-4 py-5 md:py-10 md:px-6">
        {team ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-xl md:text-2xl text-text-signature font-bold">
                {team.name} 캘린더
              </h1>
              <Link href="/team" className="text-sm text-[#737373] underline">
                팀 변경
              </Link>
            </div>
            <p className="text-sm text-text-signature">
              경기 일정을 준비하고 있어요.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-xl md:text-2xl text-text-signature font-bold">
              응원팀을 골라주세요
            </h1>
            <TeamPicker />
          </>
        )}
      </div>
    </div>
  );
}
