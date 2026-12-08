import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;
    const user = await getCurrentUser();
    const { rating, title, comment, authorName } = await req.json();

    const numericRating = parseInt(rating, 10);
    if (!numericRating || numericRating < 1 || numericRating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    if (!title?.trim() || !comment?.trim()) {
      return NextResponse.json({ error: "Review title and comment are required" }, { status: 400 });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const review = await prisma.review.create({
      data: {
        productId,
        userId: user?.userId || null,
        authorName: authorName?.trim() || user?.name || "Verified Buyer",
        rating: numericRating,
        title: title.trim(),
        comment: comment.trim(),
        verifiedPurchase: Boolean(user),
      },
    });

    // Recompute average rating from all reviews for this product
    const agg = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
    });

    const newRating = agg._avg.rating ? Number(agg._avg.rating.toFixed(1)) : product.rating;
    await prisma.product.update({
      where: { id: productId },
      data: { rating: newRating },
    });

    return NextResponse.json({ review, updatedRating: newRating }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to post review" }, { status: 500 });
  }
}
