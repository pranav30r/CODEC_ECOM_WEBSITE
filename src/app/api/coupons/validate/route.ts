import { NextResponse } from "next/server";
import { evaluateCoupon } from "@/lib/coupons";

export async function POST(req: Request) {
  try {
    const { code, subtotal } = await req.json();
    if (!code || typeof subtotal !== "number") {
      return NextResponse.json({ error: "Promo code and subtotal are required" }, { status: 400 });
    }

    const result = evaluateCoupon(code, subtotal);
    if (!result.valid) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to validate coupon" }, { status: 500 });
  }
}
