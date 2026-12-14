import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createBoardPost } from "@/lib/services/boardService";
import { DAILY_TOPIC_TAG, pickNextTopic } from "@/lib/topics/dailyTopics";

/** 같은 예약이 두 번 실행돼도 한 번만 올리기 위한 간격 */
const MIN_GAP_MS = 3 * 60 * 60 * 1000;

/**
 * Vercel Cron 전용 (vercel.json). slot은 하루 두 예약을 구분하기 위한 경로다.
 * CRON_SECRET이 없거나 맞지 않으면 아무것도 하지 않는다.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "권한이 없습니다." }, { status: 401 });
  }

  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    select: { id: true },
  });
  if (!admin) {
    return NextResponse.json({ error: "관리자 계정이 없습니다." }, { status: 500 });
  }

  const posted = await prisma.boardPost.findMany({
    where: { author: { role: "ADMIN" }, tags: { has: DAILY_TOPIC_TAG } },
    select: { title: true, createdAt: true },
  });
  if (posted.some((p) => Date.now() - p.createdAt.getTime() < MIN_GAP_MS)) {
    return NextResponse.json({ skipped: "최근에 이미 올렸습니다." });
  }

  const topic = pickNextTopic(posted.map((p) => p.title));
  if (!topic) {
    return NextResponse.json({ skipped: "준비한 글을 모두 올렸습니다." });
  }

  // 관리자 글은 팀을 남기지 않는다.
  const post = await createBoardPost(topic, admin.id, null);
  return NextResponse.json({ id: post.id }, { status: 201 });
}
