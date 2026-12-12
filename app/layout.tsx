import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "@/components/navBar/NavBar";
import BottomNav from "@/components/navBar/BottomNav";
import InAppBrowserNotice from "@/components/common/InAppBrowserNotice";

import { AuthSessionProvider } from "@/components/auth/session-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { getSiteUrl } from "@/lib/utils/siteUrl";
import "./globals.css";

const SITE_DESCRIPTION =
  "응원하는 팀의 경기 일정과 예매 링크, 그리고 야구 커뮤니티.";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "SUNDAY PPATTA",
    template: "%s - SUNDAY PPATTA",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "SUNDAY PPATTA",
    title: "SUNDAY PPATTA",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "SUNDAY PPATTA",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    // 구글 서치콘솔 소유권 확인 토큰 (공개 값 — HTML에 그대로 노출되는 식별자)
    google: "DkO8dCaDmpCVBJRENNM1akxaBU8G8ORSvUW3FMa175U",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#ffffff] pb-16 md:pb-0">
        <AuthSessionProvider>
          <QueryProvider>
            <NavBar />
            <InAppBrowserNotice />
            {children}
            <BottomNav />
          </QueryProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
