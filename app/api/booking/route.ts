import { NextRequest } from "next/server";
import { createBooking, type CreateBookingInput } from "@/services/odooApi";
import { withOdoo, require_ } from "@/lib/route-helpers";

export async function POST(req: NextRequest) {
  const body = await req.json();
  return withOdoo(() => {
    require_(body, ["date", "time", "attendees", "customer"]);
    require_(body.customer ?? {}, ["name", "phone", "email"]);
    return createBooking(body as CreateBookingInput);
  });
}
