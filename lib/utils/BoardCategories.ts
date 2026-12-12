export const BOARD_CATEGORY_LABELS: Record<string, string> = {
  notice: "공지",
  free: "자유",
  question: "질문",
  review: "후기",
  info: "정보",
};

export const BOARD_CATEGORIES = Object.keys(BOARD_CATEGORY_LABELS);

// 인기는 글을 쓸 때 고르는 카테고리가 아니라 목록 보기 필터다. 위 목록에는 넣지 않는다.
export const HOT_FILTER = "hot";

export const BOARD_FILTER_LABELS: Record<string, string> = {
  [HOT_FILTER]: "인기",
  ...BOARD_CATEGORY_LABELS,
};
