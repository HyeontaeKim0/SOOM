import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/requireUser";

/** 커뮤니티용: 로그인했고 응원팀도 고른 사용자만 통과시킨다. */
export async function requireTeamUser() {
  const session = await requireUser();

  if (!session.user.team) {
    redirect("/team?next=/board");
  }

  return session;
}
