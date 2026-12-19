import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

/**
 * 임시 확인용. CRON_SECRET이 서버에 들어갔는지, 터미널에서 만든 값과 같은지만 알려 준다.
 * 값 자체는 내보내지 않고 SHA-256 앞 8자리(지문)만 보인다. 확인이 끝나면 이 파일을 지운다.
 */
export function GET() {
  const secret = process.env.CRON_SECRET;
  return NextResponse.json({
    set: Boolean(secret),
    length: secret?.length ?? 0,
    fingerprint: secret
      ? createHash("sha256").update(secret).digest("hex").slice(0, 8)
      : null,
    env: process.env.VERCEL_ENV ?? null,
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
  });
}
