import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const [productCount, orderCount, userCount, orders] = await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.user.count(),
      prisma.order.findMany({ select: { totalAmount: true } }),
    ]);

    const totalRevenue = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);

    const lowStockProducts = await prisma.product.findMany({
      where: { stock: { lte: 15 } },
      take: 5,
      include: { category: true },
    });

    return NextResponse.json({
      productCount,
      orderCount,
      userCount,
      totalRevenue,
      lowStockProducts,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
