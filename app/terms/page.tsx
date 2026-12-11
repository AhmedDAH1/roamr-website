import { redirect } from "next/navigation";

// The authoritative Terms of Service live in the Notion page linked from the
// mobile app (src/lib/legal.ts). We redirect here instead of maintaining a
// second copy — one source of truth avoids drift.
const TERMS_URL =
  "https://viridian-archeology-e06.notion.site/Roamr-Terms-of-Service-10a2e10ee62e42bfbea79b390ed7bc4f";

export default function TermsPage() {
  redirect(TERMS_URL);
}
