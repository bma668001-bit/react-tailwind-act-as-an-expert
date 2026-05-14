import { NextRequest } from "next/server";
import { readDatabase } from "@/lib/admin/store";
import { jsonResponse, optionsResponse, requireAdmin } from "@/lib/admin/http";

export const runtime = "nodejs";

export function OPTIONS(request: NextRequest) {
  return optionsResponse(request);
}

export async function GET(request: NextRequest) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;

  const database = await readDatabase();
  return jsonResponse(request, {
    ok: true,
    data: {
      service: "ma-bin-portfolio-admin",
      status: "ok",
      environment: process.env.NODE_ENV ?? "development",
      uptimeSeconds: Math.round(process.uptime()),
      itemCount: database.items.length,
      publicBaseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
      timestamp: new Date().toISOString()
    }
  });
}
