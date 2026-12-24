import { NextResponse } from "next/server";
import {
  handleJudgeOptions,
  handleJudgePost,
} from "@/server/controllers/judge.controller";

export async function OPTIONS(request: Request) {
  const res = handleJudgeOptions(request);
  return new NextResponse(null, {
    status: res.statusCode,
    headers: res.headers,
  });
}

export async function POST(request: Request) {
  const res = await handleJudgePost(request);
  return NextResponse.json(res.body, {
    status: res.statusCode,
    headers: res.headers,
  });
}
