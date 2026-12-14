import Image from "next/image";
import DefaultImg from "@/assets/login/DefaultImg.png";
import { TEAM_IMAGES } from "@/components/team/teamImages";
import { findTeam } from "@/lib/utils/teams";

/** 응원팀 캐릭터를 프로필 이미지로 보여준다. 팀 정보가 없으면 기본 이미지. */
export default function ProfileAvatar({
  team,
  size,
}: {
  team?: string | null;
  size: number;
}) {
  const code = findTeam(team)?.code;

  return (
    <Image
      src={code ? TEAM_IMAGES[code] : DefaultImg}
      alt="프로필"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      // 캐릭터는 원으로 자르면 모자가 잘리므로 전체를 보여준다.
      className={`shrink-0 ${code ? "object-contain" : "rounded-full"}`}
    />
  );
}
