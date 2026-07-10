import { NextRequest, NextResponse } from "next/server";
import { connectDb } from "@/lib/mongodb";
import { Metadata } from "@/lib/models/Metadata";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ mint: string }> }
) {
  await connectDb();

  const { mint } = await params;
  const response = await Metadata.findOne({ mint });

  if (!response) {
    return new NextResponse("Metadata not found", { status: 404 });
  }

  return NextResponse.json({
    name: response.name,
    symbol: response.symbol,
    image: response.image,
  });
}
