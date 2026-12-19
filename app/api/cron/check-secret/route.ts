import { NextResponse } from "next/server";

/**
 * 임시 확인용. CRON_SECRET이 서버에 들어갔는지만 알려 준다(값은 내보내지 않는다).
 * 확인이 끝나면 이 파일을 지운다.
 */
export function GET() {
  const secret = process.env.CRON_SECRET;
  return NextResponse.json({
    set: Boolean(secret),
    length: secret?.length ?? 0,
    env: process.env.VERCEL_ENV ?? null,
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
  });
}
