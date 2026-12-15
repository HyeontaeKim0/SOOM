"use client";

import { useRouter } from "next/navigation";
import SSOModal, { useOverlayState } from "@/components/auth/SSOModal";

/**
 * 글은 누구나 읽을 수 있고, 좋아요·댓글처럼 계정이 필요한 동작만 막는다.
 * ensure()가 false면 이미 로그인 창을 띄웠거나 팀 선택으로 보낸 것이므로 동작을 멈춘다.
 */
export function useAuthGate({
  currentUserId,
  hasTeam,
}: {
  currentUserId?: string;
  hasTeam: boolean;
}) {
  const router = useRouter();
  const loginModalState = useOverlayState();

  const ensure = () => {
    if (!currentUserId) {
      loginModalState.open();
      return false;
    }
    if (!hasTeam) {
      router.push("/team?next=/board");
      return false;
    }
    return true;
  };

  return { ensure, loginModal: <SSOModal state={loginModalState} /> };
}
