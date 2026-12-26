import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { OrderConfirmation } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Matches generateOrderNumber() in src/lib/utils.ts.
const ORDER_NUMBER = /^ALS-[A-Z0-9]{6,12}-[A-Z0-9]{1,4}$/;

/**
 * Items and batch codes for the checkout success page. Anyone holding the
 * order number can call this, so it must never return the customer's name,
 * phone, address or email — nor prices or payment status.
 */
export async function GET(
  _request: Request,
  { params }: { params: { orderNumber: string } }
) {
  if (!ORDER_NUMBER.test(params.orderNumber)) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const { data, error } = await createAdminClient()
    .from("orders")
    .select(
      `order_number,
       items:order_items(product_name_en, product_name_ar, size_ml,
         variant_label_en, variant_label_ar, quantity, batch_code)`
    )
    .eq("order_number", params.orderNumber)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: "lookup_failed" }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json(data satisfies OrderConfirmation, {
    headers: { "Cache-Control": "no-store" },
  });
}
