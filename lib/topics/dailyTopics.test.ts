import { describe, expect, it } from "vitest";
import { DAILY_TOPICS, pickNextTopic } from "@/lib/topics/dailyTopics";
import { validateBoardPostBody } from "@/lib/validation/boardPost";

describe("오늘의 떡밥", () => {
  it("모든 글이 게시글 규칙을 통과하고 제목이 겹치지 않는다", () => {
    const titles = DAILY_TOPICS.map(([, title]) => title);
    expect(new Set(titles).size).toBe(titles.length);

    for (const [category, title, content] of DAILY_TOPICS) {
      expect(
        validateBoardPostBody({ category, title, content, tags: [] }),
      ).toBeNull();
    }
  });

  it("올라간 글의 다음 것을 고르고, 다 올리면 멈춘다", () => {
    const [first, second, third] = DAILY_TOPICS.map(([, title]) => title);

    expect(pickNextTopic([])?.title).toBe(first);
    // 첫 글을 지웠어도 다시 올리지 않는다.
    expect(pickNextTopic([second])?.title).toBe(third);
    expect(pickNextTopic(DAILY_TOPICS.map(([, title]) => title))).toBeNull();
  });
});
