import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { publicKey, amount, type } = await req.json();

  if (!publicKey || !amount || (type !== "DEVNET" && type !== "TESTNET")) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const url =
    type === "DEVNET"
      ? process.env.ALCHEMY_DEVNET_RPC_URL
      : process.env.SOLANA_TESTNET_RPC_URL;

  if (!url) {
    return NextResponse.json({ success: false }, { status: 500 });
  }

  const lamports = Number(amount) * 1e9;

  try {
    const rpcRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "requestAirdrop",
        params: [publicKey, lamports],
      }),
    });

    const data = await rpcRes.json();

    if (data.error) {
      return NextResponse.json({ success: false }, { status: 200 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ success: false }, { status: 200 });
  }
}
