import { redirect } from "next/navigation";

// Same "single source of truth" pattern as /terms. See app/terms/page.tsx.
const PRIVACY_URL =
  "https://viridian-archeology-e06.notion.site/Roamr-Privacy-Policy-eeb61d9028d041809c005bc3f78eec31";

export default function PrivacyPage() {
  redirect(PRIVACY_URL);
}
