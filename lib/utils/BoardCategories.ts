// key는 DB에 저장되므로 바꾸지 않는다. 순서대로 글쓰기 화면에 보인다.
export const BOARD_CATEGORY_LABELS: Record<string, string> = {
  notice: "공지",
  free: "자유",
  game: "경기토크",
  review: "직관후기",
  food: "구장먹거리",
  mate: "직관메이트",
  question: "질문",
  info: "직관꿀팁",
};

export const BOARD_CATEGORIES = Object.keys(BOARD_CATEGORY_LABELS);

// 인기는 글을 쓸 때 고르는 카테고리가 아니라 목록 보기 필터다. 위 목록에는 넣지 않는다.
export const HOT_FILTER = "hot";

export const BOARD_FILTER_LABELS: Record<string, string> = {
  [HOT_FILTER]: "인기",
  ...BOARD_CATEGORY_LABELS,
};
