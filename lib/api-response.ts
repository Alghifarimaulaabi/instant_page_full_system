import { NextResponse } from "next/server";

export interface ApiResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  [key: string]: unknown;
}

export const NO_STORE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

export function successResponse<T>(
  data: T,
  status: number = 200,
  meta: ApiResponseMeta = {},
  headers?: HeadersInit
) {
  return NextResponse.json(
    {
      success: true,
      data,
      error: null,
      meta,
    },
    headers ? { status, headers } : { status }
  );
}

export function errorResponse(
  code: string,
  message: string,
  status: number = 400,
  details: unknown = null,
  headers?: HeadersInit
) {
  return NextResponse.json(
    {
      success: false,
      data: null,
      error: {
        code,
        message,
        ...(details ? { details } : {}),
      },
      meta: {},
    },
    headers ? { status, headers } : { status }
  );
}
