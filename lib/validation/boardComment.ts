/** 최상위 댓글이 0. 화면과 조회 쿼리가 이 깊이까지만 다룬다. */
export const MAX_COMMENT_DEPTH = 2;

export const MAX_COMMENT_LENGTH = 500;

export type BoardCommentInput = { content: string; parentId?: string };

/** 요청 본문을 검증하고, 통과하면 정리된 값을 돌려준다. */
export function validateBoardCommentBody(
  body: unknown,
): BoardCommentInput | { error: string } {
  const { content, parentId } = (body ?? {}) as {
    content?: unknown;
    parentId?: unknown;
  };

  if (typeof content !== "string" || !content.trim()) {
    return { error: "댓글 내용을 입력해주세요." };
  }

  if (content.length > MAX_COMMENT_LENGTH) {
    return { error: `댓글은 ${MAX_COMMENT_LENGTH}자 이내로 입력해주세요.` };
  }

  if (parentId === undefined || parentId === null) {
    return { content: content.trim() };
  }

  if (typeof parentId !== "string" || !parentId) {
    return { error: "잘못된 요청입니다." };
  }

  return { content: content.trim(), parentId };
}
