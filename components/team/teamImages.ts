import type { StaticImageData } from "next/image";
import type { TeamCode } from "@/lib/utils/teams";
import doosan from "@/assets/teams/doosan.webp";
import hanwha from "@/assets/teams/hanwha.webp";
import kia from "@/assets/teams/kia.webp";
import kiwoom from "@/assets/teams/kiwoom.webp";
import kt from "@/assets/teams/kt.webp";
import lg from "@/assets/teams/lg.webp";
import lotte from "@/assets/teams/lotte.webp";
import nc from "@/assets/teams/nc.webp";
import samsung from "@/assets/teams/samsung.webp";
import ssg from "@/assets/teams/ssg.webp";

export const TEAM_IMAGES: Record<TeamCode, StaticImageData> = {
  samsung,
  kia,
  lg,
  doosan,
  kt,
  ssg,
  lotte,
  hanwha,
  nc,
  kiwoom,
};
