import { NextResponse, type NextRequest } from "next/server";
import { findLink } from "@/data/profile";
import { incrementClick } from "@/lib/mongodb";

// 링크 카드를 누르면 이 경로를 거쳐 클릭 수를 기록한 뒤 실제 링크로 이동합니다.
export async function GET(_req: NextRequest, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = findLink(id);

  if (!link) {
    return NextResponse.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    await incrementClick(link.id);
  } catch (error) {
    // 집계에 실패해도 사용자는 링크로 이동할 수 있어야 합니다.
    console.error("[linknamu] 클릭 수 기록 실패:", error);
  }

  return NextResponse.redirect(link.url, 302);
}
