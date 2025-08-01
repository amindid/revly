import { NextResponse } from "next/server";
import { db } from "../../../../db";
import { user, users_vendors } from "../../../../db/schema";
import { eq, and } from "drizzle-orm";
import type { InferSelectModel } from "drizzle-orm";

export async function GET() {
  const usersData = await db.select().from(user);
  const links = await db.select({
    user_id: users_vendors.user_id,
    vendor_id: users_vendors.vendor_id,
    display_name: users_vendors.display_name,
  }).from(users_vendors);

  const combined = usersData.map((u: InferSelectModel<typeof user>) => ({
    ...u,
    vendors: links.filter((l: any) => l.user_id === u.user_id)
      .map((l: any) => ({ id: l.vendor_id, name: l.display_name })),
  }));

  return NextResponse.json(combined);
}

export async function PATCH(req: Request) {
  const { userId, isActive } = await req.json();
  await db.update(user).set({ is_active: isActive }).where(eq(user.user_id, userId));
  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const { userId, vendorId, displayName } = await req.json();
  await db.update(users_vendors)
    .set({ display_name: displayName })
    .where(
      and(
        eq(users_vendors.user_id, userId),
        eq(users_vendors.vendor_id, vendorId)
      )
    );
  return NextResponse.json({ success: true });
}