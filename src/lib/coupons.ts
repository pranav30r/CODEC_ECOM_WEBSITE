export interface CouponRule {
  code: string;
  label: string;
  type: "percent" | "flat";
  value: number;
  maxDiscount?: number;
  minSubtotal: number;
}

export const COUPON_RULES: Record<string, CouponRule> = {
  PRANAV10: {
    code: "PRANAV10",
    label: "10% Instant Tech Discount (up to ₹10,000)",
    type: "percent",
    value: 10,
    maxDiscount: 10000,
    minSubtotal: 1000,
  },
  TECH1500: {
    code: "TECH1500",
    label: "Flat ₹1,500 Off on Orders ₹10,000+",
    type: "flat",
    value: 1500,
    minSubtotal: 10000,
  },
  WELCOME15: {
    code: "WELCOME15",
    label: "15% Welcome Offer (up to ₹5,000)",
    type: "percent",
    value: 15,
    maxDiscount: 5000,
    minSubtotal: 500,
  },
};

export function evaluateCoupon(rawCode: string, subtotal: number) {
  const normalized = rawCode.trim().toUpperCase();
  const rule = COUPON_RULES[normalized];

  if (!rule) {
    return { valid: false as const, error: "Invalid promo code. Try PRANAV10, TECH1500, or WELCOME15." };
  }

  if (subtotal < rule.minSubtotal) {
    return {
      valid: false as const,
      error: `Minimum order of ₹${rule.minSubtotal.toLocaleString("en-IN")} required for ${rule.code}.`,
    };
  }

  let discount =
    rule.type === "percent" ? Math.round((subtotal * rule.value) / 100) : rule.value;

  if (rule.maxDiscount !== undefined) {
    discount = Math.min(discount, rule.maxDiscount);
  }

  discount = Math.min(discount, subtotal);

  return {
    valid: true as const,
    code: rule.code,
    label: rule.label,
    discountAmount: discount,
    finalTotal: Math.max(0, subtotal - discount),
  };
}
