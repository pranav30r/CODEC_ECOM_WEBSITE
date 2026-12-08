import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Omnipay } from "@/lib/omnipay";
import { evaluateCoupon } from "@/lib/coupons";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const { items, customerName, customerEmail, shippingAddress, useStripeDirect, couponCode } =
      await req.json();

    if (!items || !items.length) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    if (!customerEmail || !customerName || !shippingAddress) {
      return NextResponse.json({ error: "Shipping details are required" }, { status: 400 });
    }

    // Verify products and calculate subtotal
    let subtotal = 0;
    const validatedItems: { productId: string; quantity: number; unitPrice: number; title: string }[] = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.productId}` }, { status: 404 });
      }
      if (product.stock < item.quantity) {
        return NextResponse.json({ error: `Not enough stock for ${product.title}` }, { status: 400 });
      }
      subtotal += product.price * item.quantity;
      validatedItems.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.price,
        title: product.title,
      });
    }

    // Server-side coupon verification
    let discountAmount = 0;
    let appliedCoupon: string | null = null;
    if (couponCode && typeof couponCode === "string" && couponCode.trim()) {
      const couponRes = evaluateCoupon(couponCode, subtotal);
      if (couponRes.valid) {
        discountAmount = couponRes.discountAmount;
        appliedCoupon = couponRes.code;
      }
    }

    const finalTotal = Math.max(0, subtotal - discountAmount);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";
    const gatewayName = useStripeDirect ? "Stripe" : "Manual";

    // 1. Initialize Omnipay Gateway
    const gateway = Omnipay.create(gatewayName);

    // 2. Dispatch Omnipay Purchase Request
    const omnipayResponse = await gateway.purchase({
      amount: finalTotal,
      currency: "INR",
      description: `Pranav Tech Order (${validatedItems.length} items)`,
      customerEmail,
      customerName,
      shippingAddress,
      returnUrl: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${appUrl}/checkout`,
      items: validatedItems.map((i) => ({
        name: i.title,
        price: i.unitPrice,
        quantity: i.quantity,
      })),
    });

    const txnRef = omnipayResponse.getTransactionReference() || `TXN_${Date.now()}`;

    // 3. Create Order Record in Database
    const order = await prisma.order.create({
      data: {
        userId: user?.userId || null,
        customerName,
        customerEmail,
        shippingAddress,
        totalAmount: finalTotal,
        discountAmount,
        couponCode: appliedCoupon,
        status: "PAID",
        stripeSessionId: txnRef,
        items: {
          create: validatedItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
    });

    // 4. Reduce stock in database
    for (const item of validatedItems) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    // 5. Handle Omnipay Redirect (Stripe Checkout) vs Direct Success
    if (omnipayResponse.isRedirect() && omnipayResponse.getRedirectUrl()) {
      return NextResponse.json({
        url: omnipayResponse.getRedirectUrl(),
        orderId: order.id,
        transactionReference: txnRef,
        gateway: gateway.getName(),
      });
    }

    return NextResponse.json({
      orderId: order.id,
      url: `/checkout/success?order_id=${order.id}`,
      transactionReference: txnRef,
      gateway: gateway.getName(),
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Payment processing failed" }, { status: 500 });
  }
}
