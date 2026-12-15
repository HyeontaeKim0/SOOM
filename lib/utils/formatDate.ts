const parts = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/**
 * "2026. 12. 13." 형식(KST). toLocaleDateString("ko-KR")은 서버(Node)와 브라우저의
 * 출력이 달라 하이드레이션 오류가 나므로, 숫자만 꺼내 직접 조립한다.
 */
export default function formatDate(date: Date | string): string {
  const value = Object.fromEntries(
    parts.formatToParts(new Date(date)).map((p) => [p.type, p.value]),
  );
  return `${value.year}. ${value.month}. ${value.day}.`;
}
