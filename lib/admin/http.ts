import { NextRequest, NextResponse } from "next/server";

const DEFAULT_ALLOWED_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"];

function getAllowedOrigins() {
  const configured = process.env.ADMIN_ALLOWED_ORIGINS;
  if (!configured) return DEFAULT_ALLOWED_ORIGINS;
  return configured
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function corsHeaders(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = getAllowedOrigins();
  const allowOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0] ?? "*";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization,x-admin-token",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

export function optionsResponse(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request)
  });
}

export function jsonResponse(request: NextRequest, body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      ...corsHeaders(request),
      ...(init?.headers ?? {})
    }
  });
}

export function requireAdmin(request: NextRequest) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return null;

  const authorization = request.headers.get("authorization") ?? "";
  const bearer = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  const headerToken = request.headers.get("x-admin-token") ?? "";

  if (bearer === token || headerToken === token) return null;

  return jsonResponse(
    request,
    {
      ok: false,
      error: "Unauthorized. Provide ADMIN_TOKEN with Authorization: Bearer <token> or x-admin-token."
    },
    { status: 401 }
  );
}
