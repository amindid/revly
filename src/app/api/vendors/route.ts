import { NextResponse } from "next/server";
import { db } from "../../../../db";
import { vendor, chain } from "../../../../db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const data = await db
    .select({
      id: vendor.vendor_id,
      name: vendor.name,
      longitude: vendor.longitude,
      latitude: vendor.latitude,
      chainId: vendor.chain_id,
      chainName: chain.name,
      createdAt: vendor.created_at,
    })
    .from(vendor)
    .leftJoin(chain, eq(vendor.chain_id, chain.chain_id));

  return NextResponse.json(data);
}