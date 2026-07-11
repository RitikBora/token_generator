import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const url = process.env.ALCHEMY_DEVNET_RPC_URL;

  if (!url) {
    return NextResponse.json({ error: "RPC not configured" }, { status: 500 });
  }

  const body = await req.text();

  const rpcRes = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

  const data = await rpcRes.text();

  return new NextResponse(data, {
    status: rpcRes.status,
    headers: { "Content-Type": "application/json" },
  });
}
