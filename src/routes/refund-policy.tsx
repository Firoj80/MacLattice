import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { SITE } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPage,
  head: () =>
    pageHead({
      title: "Refund Policy | Scan My Disk",
      description: "Scan My Disk refund policy for Windows lifetime licenses.",
      path: "/refund-policy",
    }),
});

function RefundPage() {
  return (
    <LegalPage title="Refund Policy" updated="January 1, 2026">
      <LegalSection title="Scan Free Before Purchasing">
        <p>
          {SITE.name} is free to download, install, and run unlimited scans across all 9
          Explore Views, duplicate detection, and Delete Guidance before purchasing a
          lifetime license. Because a license unlocks digital software and delivers a
          license key immediately upon checkout, all purchases are generally final.
        </p>
      </LegalSection>
      <LegalSection title="Case-by-Case Exceptions">
        <p>
          If you experience a verified duplicate charge or an unresolved technical issue
          that prevents {SITE.name} from launching or activating on a supported Windows 10
          or Windows 11 PC, please reach out to{" "}
          <a
            href={SITE.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {SITE.xHandle} on X
          </a>{" "}
          with:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5">
          <li>Your Dodo Payments Order ID or Payment ID.</li>
          <li>A brief summary of the billing or technical issue.</li>
        </ul>
      </LegalSection>
      <LegalSection title="Processing Time">
        <p>
          Approved exception refunds are typically processed within 3–5 business days back
          to your original payment method.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
