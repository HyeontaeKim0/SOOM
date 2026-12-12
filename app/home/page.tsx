import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "캘린더",
  alternates: {
    canonical: "/home",
  },
};

// 메인 탭. 비로그인도 사용할 수 있으므로 로그인 검사를 하지 않는다.
export default function HomePage() {
  return (
    <div className="flex flex-1 bg-[#FBF7F3] font-sans w-full">
      <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto px-4 py-5 md:py-10 md:px-6">
        <h1 className="text-xl md:text-2xl text-text-signature font-bold">
          캘린더
        </h1>
        <p className="text-sm text-text-signature">경기 일정을 준비하고 있어요.</p>
      </div>
    </div>
  );
}
