"use server";

import { cookies } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { findTeam, TEAM_COOKIE } from "@/lib/utils/teams";

/** 응원팀 저장. 비로그인도 쓰므로 쿠키에 남기고, 로그인 상태면 계정에도 저장한다. */
export async function saveTeam(code: string) {
  const team = findTeam(code);
  if (!team) {
    throw new Error("알 수 없는 팀입니다.");
  }

  (await cookies()).set(TEAM_COOKIE, team.code, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  });

  const session = await auth();
  if (session?.user?.id) {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { team: team.code },
    });
  }
}
