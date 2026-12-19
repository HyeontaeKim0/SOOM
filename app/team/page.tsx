import type { Metadata } from "next";
import { cookies } from "next/headers";
import { auth } from "@/auth";
import TeamPicker from "@/components/team/TeamPicker";
import { TEAM_COOKIE } from "@/lib/utils/teams";

export const metadata: Metadata = {
  title: "응원팀 선택",
  robots: { index: false },
};

const NEXT_PATHS = ["/home", "/board", "/profile"];

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const session = await auth();
  const selected =
    session?.user?.team ?? (await cookies()).get(TEAM_COOKIE)?.value;

  return (
    <div className="flex flex-1 w-full">
      <div className="flex flex-col gap-4 w-full max-w-md mx-auto px-4 py-8">
        <h1 className="text-xl font-title font-normal">응원팀을 골라주세요</h1>
        <TeamPicker
          selected={selected}
          next={next && NEXT_PATHS.includes(next) ? next : "/home"}
        />
      </div>
    </div>
  );
}
