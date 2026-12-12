import { redirect } from "next/navigation";

// 인기글은 커뮤니티의 필터로 옮겼다. 기존 주소는 그대로 넘겨준다.
export default function HotPage() {
  redirect("/board?category=hot");
}
