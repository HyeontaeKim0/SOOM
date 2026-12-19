/**
 * 게시판 글을 모두 지우고 야구 목데이터를 넣는다.
 *
 *   node --env-file=.env.seed scripts/seed-baseball.mjs          # 조회만
 *   node --env-file=.env.seed scripts/seed-baseball.mjs --apply  # 백업 → 삭제 → 입력
 *
 * 대상 DB는 SEED_DATABASE_URL로만 받는다(.env의 DATABASE_URL은 쓰지 않는다).
 * 댓글·좋아요·조회수·알림은 글과 함께 지워진다. 회원 계정과 모임은 건드리지 않는다.
 * 목데이터 작성자는 id가 "seed_"로 시작한다.
 */
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { PrismaClient } from "@prisma/client";

const url = process.env.SEED_DATABASE_URL;
if (!url) {
  console.error("SEED_DATABASE_URL이 없습니다.");
  process.exit(1);
}

// [팀, 카테고리, 제목, 내용, 댓글[[팀, 내용]]]
const POSTS = [
  [
    "kia",
    "free",
    "비시즌 너무 길다",
    "저녁 6시 반만 되면 습관처럼 티빙 켜는 사람 나뿐임?",
    [
      ["lg", "나도 어제 켰다가 닫음"],
      ["doosan", "개막까지 숨 참는 중"],
    ],
  ],
  [
    "samsung",
    "free",
    "올해 직관 승률 정산해봤다",
    "열 번 가서 세 번 이겼다. 나는 내년에 집에서 볼게...",
    [
      ["samsung", "제발 그래줘"],
      ["kt", "승요 되는 법 아시는 분"],
    ],
  ],
  [
    "lotte",
    "free",
    "사직 응원 영상 돌려보는 중",
    "비시즌엔 이거밖에 없다. 빨리 소리 지르고 싶음",
    [["nc", "원정 갔을 때 응원 소리에 놀랐음"]],
  ],
  [
    "hanwha",
    "free",
    "스토브리그 뉴스 새로고침 중독",
    "아무 소식 없는데 한 시간에 한 번씩 들어가 봄",
    [
      ["ssg", "알림 켜두면 마음이 편해짐"],
      ["hanwha", "그럼 알림만 기다리게 됨"],
    ],
  ],
  [
    "doosan",
    "review",
    "올 시즌 제일 기억나는 직관",
    "9회말에 뒤집은 날. 집 가는 지하철에서 모르는 사람이랑 하이파이브했다",
    [["lg", "그 맛에 다니는 거지"]],
  ],
  [
    "ssg",
    "review",
    "인천 야구장 먹거리 후기",
    "경기보다 먹는 데 더 진심이었던 날. 일찍 가야 줄이 덜 길어요",
    [
      ["kiwoom", "뭐가 제일 맛있었어요?"],
      ["ssg", "역시 치킨에 시원한 거"],
    ],
  ],
  [
    "kt",
    "question",
    "유니폼 마킹 어떤 걸로 할까요",
    "좋아하는 선수로 할지 내 이름으로 할지 3일째 고민 중",
    [
      ["kia", "내 이름 하면 이적 걱정은 없음"],
      ["samsung", "두 벌 사면 해결"],
    ],
  ],
  [
    "nc",
    "free",
    "창원 원정 오시는 분들",
    "내년에 오면 근처에서 밥까지 먹고 가세요. 동네 맛집 많아요",
    [["lotte", "추천 리스트 부탁"]],
  ],
  [
    "kiwoom",
    "info",
    "고척은 날씨 걱정이 없어서 좋다",
    "돔이라 비 와도 취소 걱정 없음. 장마철 직관 약속은 고척으로",
    [["doosan", "여름에 시원한 것도 큼"]],
  ],
  [
    "kia",
    "info",
    "직관 초보 준비물 정리",
    "응원 도구, 보조배터리, 물티슈, 얇은 겉옷. 봄 야간 경기는 생각보다 춥습니다",
    [["hanwha", "담요도 추가요"]],
  ],
  [
    "lg",
    "free",
    "응원가 혼자 부르다 들킴",
    "설거지하면서 흥얼거렸는데 가족이 박수 쳐줌",
    [["lg", "그 정도면 응원단 들어가야지"]],
  ],
  [
    "lotte",
    "question",
    "예매 오픈 때 다들 어떻게 잡아요?",
    "개막전 꼭 가고 싶은데 늘 매진이라... 팁 있으면 알려주세요",
    [
      ["kia", "오픈 전에 로그인이랑 결제수단 먼저 확인"],
      ["lg", "취소표 자주 새로고침"],
    ],
  ],
  [
    "samsung",
    "free",
    "대구 여름 직관은 각오가 필요함",
    "올해도 얼음컵 세 개로 버텼다. 그래도 또 갈 거다",
    [["nc", "손선풍기 필수"]],
  ],
  [
    "hanwha",
    "review",
    "지고도 재밌었던 경기",
    "점수는 졌는데 응원석 분위기가 너무 좋아서 끝까지 있었음",
    [
      ["hanwha", "우리는 원래 그 맛"],
      ["ssg", "인정"],
    ],
  ],
  [
    "doosan",
    "free",
    "내년 개막전 같이 갈 사람 없어서 슬픔",
    "주변에 야구 보는 사람이 하나도 없다",
    [["kt", "혼직관도 생각보다 좋아요"]],
  ],
];

const prisma = new PrismaClient({ datasourceUrl: url });

async function main() {
  const count = async () => ({
    글: await prisma.boardPost.count(),
    댓글: await prisma.boardComment.count(),
  });
  console.log("대상:", new URL(url).host, new URL(url).pathname);
  console.log("현재:", await count());

  if (!process.argv.includes("--apply")) {
    console.log("조회만 했습니다. 실제로 바꾸려면 --apply를 붙이세요.");
    return;
  }

  const backup = await prisma.boardPost.findMany({
    include: { comments: true, likes: true },
  });
  const file = join(homedir(), `soom-board-backup-${Date.now()}.json`);
  writeFileSync(file, JSON.stringify(backup, null, 2), { mode: 0o600 });
  console.log("백업:", file);

  const now = Date.now();
  const HOUR = 60 * 60 * 1000;
  const userId = (team, n) => `seed_${team}_${n}`;
  const users = new Map();
  const author = (team, n) => {
    const id = userId(team, n);
    users.set(id, { id, team });
    return { authorId: id, authorTeam: team };
  };

  const posts = POSTS.map(([team, category, title, content, comments], i) => {
    const createdAt = new Date(now - (i * 7 + 3) * HOUR);
    return {
      category,
      title,
      content,
      tags: [],
      ...author(team, 1),
      createdAt,
      updatedAt: createdAt,
      comments: comments.map(([commentTeam, text], j) => ({
        content: text,
        ...author(commentTeam, 2),
        createdAt: new Date(createdAt.getTime() + (j + 1) * 20 * 60 * 1000),
      })),
    };
  });

  // 중간에 실패하면 삭제까지 모두 되돌린다.
  await prisma.$transaction([
    prisma.boardPost.deleteMany(),
    prisma.user.createMany({ data: [...users.values()], skipDuplicates: true }),
    ...posts.map(({ comments, ...data }) =>
      prisma.boardPost.create({
        data: { ...data, comments: { create: comments } },
      }),
    ),
  ]);
  console.log("완료:", await count());
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
