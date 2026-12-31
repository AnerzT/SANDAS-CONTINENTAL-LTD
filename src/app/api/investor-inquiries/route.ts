import { handleInvestorInquiry } from "@/features/investors/lib/handle-inquiry";
import { sendInvestorInquiry } from "@/features/investors/lib/smtp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleInvestorInquiry(request, sendInvestorInquiry);
}
