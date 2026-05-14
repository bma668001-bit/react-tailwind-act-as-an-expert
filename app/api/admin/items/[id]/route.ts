import { NextRequest } from "next/server";
import { deleteItem, getItem, updateItem } from "@/lib/admin/store";
import { jsonResponse, optionsResponse, requireAdmin } from "@/lib/admin/http";

export const runtime = "nodejs";

type RouteContext = {
  params: {
    id: string;
  };
};

export function OPTIONS(request: NextRequest) {
  return optionsResponse(request);
}

export async function GET(request: NextRequest, context: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const item = await getItem(context.params.id);
  if (!item) return jsonResponse(request, { ok: false, error: "Item not found" }, { status: 404 });

  return jsonResponse(request, { ok: true, data: item });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  return update(request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return update(request, context);
}

async function update(request: NextRequest, context: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    const input = await request.json();
    const item = await updateItem(context.params.id, input);
    if (!item) return jsonResponse(request, { ok: false, error: "Item not found" }, { status: 404 });
    return jsonResponse(request, { ok: true, data: item });
  } catch {
    return jsonResponse(request, { ok: false, error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const deleted = await deleteItem(context.params.id);
  if (!deleted) return jsonResponse(request, { ok: false, error: "Item not found" }, { status: 404 });

  return jsonResponse(request, { ok: true, data: { id: context.params.id, deleted: true } });
}
