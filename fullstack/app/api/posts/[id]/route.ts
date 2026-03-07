import { NextResponse } from "next/server";
import { posts } from "@/data/posts";

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return NextResponse.json(
      { success: false, message: `Post with id ${id} not found.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: post });
}

