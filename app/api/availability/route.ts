import { NextRequest } from "next/server";
import { fetchMonthAvailability } from "@/services/odooApi";
import { withOdoo, require_ } from "@/lib/route-helpers";

export async function POST(req: NextRequest) {
  const body = await req.json();
  return withOdoo(() => {
    require_(body, ["month"]);
    return fetchMonthAvailability(body.month as string);
  });
}
