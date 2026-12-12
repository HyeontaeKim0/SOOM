"use client";

import { useState, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PostImagePicker from "@/components/board/PostImagePicker";

export default function AdminNoticeCreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().replace(/^#/, "");
      if (newTag && !tags.includes(newTag) && tags.length < 5) {
        setTags([...tags, newTag]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const isValid = title.trim() && content.trim();

  const handleSubmit = async () => {
    if (!isValid) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: "notice",
          title,
          content,
          tags,
          images,
        }),
      });

      if (!res.ok) {
        const { error } = await res.json();
        alert(error);
        return;
      }

      router.push("/admin/posts?category=notice");
    } catch {
      alert("공지 작성에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-neutral-800">공지 작성</h1>
          <p className="mt-1 text-sm text-neutral-400">
            관리자 전용 공지 게시글을 작성합니다.
          </p>
        </div>
        <Link
          href="/admin/posts?category=notice"
          className="shrink-0 text-sm text-neutral-400 hover:text-neutral-600 transition-colors"
        >
          ← 목록으로
        </Link>
      </div>

      <div className="flex flex-col gap-5 rounded-xl border border-neutral-200 bg-white px-4 py-5 shadow-sm md:px-8 md:py-8">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-[#333333]">카테고리</label>
          <span className="inline-flex w-fit rounded-sm bg-neutral-100 px-3 py-1 text-xs font-semibold text-[#000000]">
            공지
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-[#333333]">
            제목 <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="공지 제목을 입력해주세요"
            maxLength={100}
            className="w-full rounded-xl border border-[#e5e5e5] px-4 py-3 text-sm text-[#111111] placeholder-[#a3a3a3] focus:border-[#000000] focus:outline-none transition-colors"
          />
          <div className="text-right text-xs text-[#a3a3a3]">
            {title.length}/100
          </div>
        </div>

        <PostImagePicker images={images} onChange={setImages} />

        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-[#333333]">
            내용 <span className="text-red-400">*</span>
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="공지 내용을 입력해주세요"
            maxLength={3000}
            rows={12}
            className="w-full resize-none rounded-xl border border-[#e5e5e5] px-4 py-3 text-sm leading-relaxed text-[#111111] placeholder-[#a3a3a3] focus:border-[#000000] focus:outline-none transition-colors"
          />
          <div className="text-right text-xs text-[#a3a3a3]">
            {content.length}/3000
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-[#333333]">
            태그{" "}
            <span className="text-xs font-normal text-[#a3a3a3]">
              (최대 5개, Enter 또는 쉼표로 추가)
            </span>
          </label>
          <div className="flex min-h-[48px] flex-wrap items-center gap-2 rounded-xl border border-[#e5e5e5] px-4 py-3 focus-within:border-[#000000] transition-colors">
            {tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 rounded-sm bg-[#f5f5f5] px-3 py-1 text-xs text-[#333333]"
              >
                #{tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="ml-1 text-xs leading-none text-[#333333] hover:text-red-400 transition-colors"
                  aria-label={`${tag} 태그 삭제`}
                >
                  ×
                </button>
              </span>
            ))}
            {tags.length < 5 && (
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder={tags.length === 0 ? "#태그 입력" : ""}
                className="min-w-[100px] flex-1 bg-transparent text-sm text-[#111111] placeholder-[#a3a3a3] focus:outline-none"
              />
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-3">
        <Link
          href="/admin/posts?category=notice"
          className="flex-1 rounded-xl border border-[#e5e5e5] px-6 py-3 text-center text-sm font-semibold text-[#555555] hover:bg-[#f5f5f5] transition-colors md:flex-none"
        >
          취소
        </Link>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid || isLoading}
          className={`flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-colors md:flex-none ${
            isValid && !isLoading
              ? "bg-[#000000] text-white hover:bg-[#333333]"
              : "cursor-not-allowed bg-[#a3a3a3] text-white"
          }`}
        >
          {isLoading ? "등록 중..." : "공지 등록"}
        </button>
      </div>
    </div>
  );
}
