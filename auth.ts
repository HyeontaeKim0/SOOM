import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";

import { authConfig } from "./auth.config";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  // DB 세션은 Edge 미들웨어와 Prisma 조합에서 문제가 되기 쉬워 JWT 세션을 사용합니다.
  // User / Account 등은 여전히 PostgreSQL에 저장됩니다.
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        if (user.id) token.id = user.id;
        token.role = user.role;
      }
      // 응원팀과 역할은 바뀔 수 있으므로 토큰에 굳히지 않고 매번 DB 값을 읽는다.
      if (token.id) {
        const row = await prisma.user.findUnique({
          where: { id: token.id },
          select: { team: true, role: true },
        });
        token.team = row?.team ?? null;
        if (row) token.role = row.role;
      }
      return token;
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id;
      if (token.role) session.user.role = token.role;
      session.user.team = token.team ?? null;
      return session;
    },
  },
});
