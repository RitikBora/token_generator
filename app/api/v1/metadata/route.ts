import { NextRequest, NextResponse } from "next/server";
import { connectDb } from "@/lib/mongodb";
import { Metadata } from "@/lib/models/Metadata";

export async function POST(req: NextRequest) {
  await connectDb();

  const { mint, name, symbol, image, additionalMetadata } = await req.json();
  const metadata = await Metadata.findOneAndUpdate(
    { mint },
    { name, symbol, image, additionalMetadata },
    { new: true, upsert: true }
  );

  return NextResponse.json(metadata, { status: 200 });
}
