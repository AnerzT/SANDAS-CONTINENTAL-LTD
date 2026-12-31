import { handleContact } from "@/features/contact/lib/handle-contact";
import { checkContactRateLimit } from "@/features/contact/lib/rate-limit";
import { sendContact } from "@/features/contact/lib/send-contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleContact(request, {
    checkRateLimit: checkContactRateLimit,
    sendContact,
  });
}
