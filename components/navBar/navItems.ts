import { CalendarDays, Clipboard, MapPin, UserPen } from "lucide-react";

/** 하단 탭(모바일)과 상단 메뉴(데스크톱)가 함께 쓰는 메인 탭 목록 */
export const navItems = [
  { href: "/home", label: "캘린더", icon: CalendarDays, requiresAuth: false },
  { href: "/board", label: "커뮤니티", icon: Clipboard, requiresAuth: false },
  { href: "/stadium", label: "구장", icon: MapPin, requiresAuth: false },
  { href: "/profile", label: "마이", icon: UserPen, requiresAuth: true },
];
