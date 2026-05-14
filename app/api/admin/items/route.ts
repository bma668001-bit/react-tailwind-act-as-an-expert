import { NextRequest } from "next/server";
import { createItem, listItems } from "@/lib/admin/store";
import { jsonResponse, optionsResponse, requireAdmin } from "@/lib/admin/http";

export const runtime = "nodejs";

export function OPTIONS(request: NextRequest) {
  return optionsResponse(request);
}

export async function GET(request: NextRequest) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const items = await listItems();
  return jsonResponse(request, { ok: true, data: items });
}

export async function POST(request: NextRequest) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const input = await request.json();
    const item = await createItem(input);
    return jsonResponse(request, { ok: true, data: item }, { status: 201 });
  } catch (error) {
    return jsonResponse(
      request,
      { ok: false, error: error instanceof Error ? error.message : "Invalid request body" },
      { status: 400 }
    );
  }
}
