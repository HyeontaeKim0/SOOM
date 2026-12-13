import { requireTeamUser } from "@/lib/auth/requireTeamUser";

export default async function BoardCreateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireTeamUser();
  return children;
}
