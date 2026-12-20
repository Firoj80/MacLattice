import { createFileRoute } from "@tanstack/react-router";
import { Clock, MessageSquare, RotateCcw, ArrowRight } from "lucide-react";
import { JoinShell } from "@/components/signup/join-shell";
import { SITE } from "@/data/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      title: `Contact Us | ${SITE.name}`,
      description: `DM ${SITE.xHandle} on X for ${SITE.name} technical support, licence help, or 15-day refund requests.`,
      path: "/contact",
    }),
});

function XLogo({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function ContactPage() {
  return (
    <JoinShell compact>
      <section className="glow-ambient mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <MessageSquare className="size-3.5" />
            <span>Support &amp; Inquiries</span>
          </div>
          <h1 className="text-gradient font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            How can we help?
          </h1>
          <p className="mt-4 text-base text-muted">
            Have questions about {SITE.name}, need licence assistance, or requesting a refund? Send a DM on X directly.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {/* X DM Support Card */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-7 transition-all duration-200">
            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
                <XLogo className="size-5" />
              </div>
              <h2 className="text-xl font-bold text-white">Direct DM on X</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                For installation help, bug reports, licence questions, and feedback, message{" "}
                <span className="font-mono font-medium text-white">{SITE.xHandle}</span> directly on X.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-sky-400">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono font-medium text-sky-300">
                  {SITE.xHandle} · DMs Open
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  <span>Typical reply in under 24 hours</span>
                </span>
              </div>
            </div>
            <div className="mt-8">
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group w-full !py-3.5 !text-sm"
              >
                <XLogo className="size-4" />
                <span>DM {SITE.xHandle} on X</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Refund & Guarantee Card */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-7 transition-all duration-200">
            <div>
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400">
                <RotateCcw className="size-6" />
              </div>
              <h2 className="text-xl font-bold text-white">15-Day Money-Back Guarantee</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                If {SITE.name} doesn't save you gigabytes or isn't right for your setup, send a DM to{" "}
                <span className="font-mono font-medium text-white">{SITE.xHandle}</span> on X within 15 days with your order ID for an immediate refund.
              </p>
              <p className="mt-4 text-xs text-muted">
                No lengthy dispute process or awkward questions.
              </p>
            </div>
            <div className="mt-8">
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group w-full !py-3.5 !text-sm"
              >
                <span>DM {SITE.xHandle} for a Refund</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </JoinShell>
  );
}
