import { NextRequest } from "next/server";
import { submitRelease, type SubmitReleaseInput } from "@/services/odooApi";
import { withOdoo, require_ } from "@/lib/route-helpers";

export async function POST(req: NextRequest) {
  const body = await req.json();
  return withOdoo(() => {
    require_(body, ["bookingId", "fullName", "documentId", "signatureBase64", "acceptedAt"]);
    return submitRelease(body as SubmitReleaseInput);
  });
}
