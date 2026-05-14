import { NextRequest, NextResponse } from "next/server";
import { readdir } from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);

function naturalSort(a: string, b: string) {
  return a.localeCompare(b, "zh-CN", { numeric: true, sensitivity: "base" });
}

export async function GET(request: NextRequest) {
  const folder = request.nextUrl.searchParams.get("folder");

  if (!folder || folder.includes("..") || folder.includes("/") || folder.includes("\\")) {
    return NextResponse.json({ error: "Invalid portfolio folder." }, { status: 400 });
  }

  const portfolioRoot = path.join(process.cwd(), "public", "portfolio");
  const folderPath = path.join(portfolioRoot, folder);

  if (!folderPath.startsWith(portfolioRoot)) {
    return NextResponse.json({ error: "Invalid portfolio folder." }, { status: 400 });
  }

  try {
    const entries = await readdir(folderPath, { withFileTypes: true });
    const images = entries
      .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      .map((entry) => ({
        name: entry.name,
        src: `/portfolio/${encodeURIComponent(folder)}/${encodeURIComponent(entry.name)}`
      }))
      .sort((a, b) => naturalSort(a.name, b.name));

    return NextResponse.json({ folder, images });
  } catch {
    return NextResponse.json({ error: "Portfolio folder not found." }, { status: 404 });
  }
}
