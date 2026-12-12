"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import SSOModal, { useOverlayState } from "@/components/auth/SSOModal";
import { navItems } from "./navItems";

const navItemClassName =
  "flex flex-col items-center justify-center gap-0.5 flex-1 h-full active:bg-[#F5F0EB] transition-colors";

export default function BottomNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const loginModalState = useOverlayState();

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E8E2DA] md:hidden">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            if (item.requiresAuth && !session) {
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={loginModalState.open}
                  className={navItemClassName}
                >
                  <Icon className="text-[#8C8478]" />
                  <span className="text-[10px] font-semibold text-[#8C8478]">
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={navItemClassName}
              >
                <Icon
                  className={isActive ? "text-signature" : "text-[#8C8478]"}
                />
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? "text-signature" : "text-[#8C8478]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
      <SSOModal state={loginModalState} />
    </>
  );
}
