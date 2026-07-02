import { NextRequest } from "next/server";
import { fetchDaySlots } from "@/services/odooApi";
import { withOdoo, require_ } from "@/lib/route-helpers";

export async function POST(req: NextRequest) {
  const body = await req.json();
  return withOdoo(() => {
    require_(body, ["date"]);
    return fetchDaySlots(body.date as string);
  });
}
