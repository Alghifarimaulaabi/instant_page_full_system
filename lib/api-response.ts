import { NextResponse } from "next/server";

export interface ApiResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  [key: string]: unknown;
}

export function successResponse<T>(
  data: T,
  status: number = 200,
  meta: ApiResponseMeta = {}
) {
  return NextResponse.json(
    {
      success: true,
      data,
      error: null,
      meta,
    },
    { status }
  );
}

export function errorResponse(
  code: string,
  message: string,
  status: number = 400,
  details: unknown = null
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
    { status }
  );
}
