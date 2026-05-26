import { Dock } from "@/components/macos/Dock";
import { MenuBar } from "@/components/macos/MenuBar";
import { Window } from "@/components/macos/Window";
import { tools } from "@/lib/tools";
import { ArrowRight, BookOpen, Code2, Webhook, Zap } from "lucide-react";
import Link from "next/link";

const sections = [
  { id: "intro", label: "Introduction" },
  { id: "auth", label: "Authentication" },
  { id: "endpoints", label: "Endpoints" },
  { id: "webhooks", label: "Webhooks" },
  { id: "sdks", label: "SDKs" },
  { id: "rate-limits", label: "Rate limits" },
];

export const metadata = {
  title: "API · Maskly",
  description: "REST API and webhooks for Maskly disposable-identity tools.",
};

export default function ApiPage() {
  return (
    <main className="relative min-h-screen pt-7">
      <MenuBar />
      <div className="mx-auto max-w-6xl px-4 py-10 pb-32 sm:px-6 lg:px-8">
        <Window
          title="Maskly API"
          subtitle="— Developer Docs"
          sidebar={
            <nav className="space-y-0.5">
              <div className="mb-2 px-2 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Docs
              </div>
              {sections.map((s, i) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                    i === 0
                      ? "bg-apple-blue/90 text-white"
                      : "text-white/75 hover:bg-white/[0.06]"
                  }`}
                >
                  <BookOpen className="h-3 w-3" />
                  {s.label}
                </a>
              ))}

              <div className="mb-2 mt-5 px-2 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Endpoints
              </div>
              {tools.slice(0, 8).map((t) => (
                <a
                  key={t.slug}
                  href={`#endpoint-${t.slug}`}
                  className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[12.5px] text-white/65 transition-colors hover:bg-white/[0.06]"
                >
                  <span
                    className={`h-2 w-2 rounded-sm bg-gradient-to-br ${t.gradient}`}
                  />
                  /{t.slug}
                </a>
              ))}
            </nav>
          }
        >
          <article className="prose prose-invert max-w-none px-7 py-8 text-white/85">
            <section id="intro">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] text-white/70">
                <Zap className="h-3.5 w-3.5 text-apple-yellow" />
                Beta · v1
              </div>
              <h1 className="text-[32px] font-semibold tracking-tight text-white">
                Maskly API
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">
                Generate disposable identities programmatically. Same data
                you see in the UI, returned as clean JSON, signed with your
                API key.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Stat icon={<Code2 className="h-4 w-4" />} label="REST endpoints" value={`${tools.length}`} />
                <Stat icon={<Webhook className="h-4 w-4" />} label="Webhook events" value="6" />
                <Stat icon={<Zap className="h-4 w-4" />} label="P50 latency" value="34 ms" />
              </div>
            </section>

            <Hr />

            <section id="auth">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">
                Authentication
              </h2>
              <p className="mt-2 text-[14px] text-white/65">
                Pass your API key as a Bearer token. Keys are scoped per
                project and can be rotated from your dashboard.
              </p>
              <Code language="bash">
                {`curl https://api.maskly.app/v1/temp-email \\
  -H "Authorization: Bearer mk_live_••••••••••••"`}
              </Code>
            </section>

            <Hr />

            <section id="endpoints">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">
                Endpoints
              </h2>
              <p className="mt-2 text-[14px] text-white/65">
                Every tool you see in the UI is also a REST endpoint. All
                responses are JSON.
              </p>

              <div className="mt-5 space-y-5">
                <Endpoint
                  id="endpoint-temp-email"
                  method="POST"
                  path="/v1/temp-email"
                  example={`{
  "email": "ash.morgan-7c2f@maskly.app",
  "expires_at": "2026-05-25T13:42:00Z",
  "domain": "maskly.app"
}`}
                />
                <Endpoint
                  id="endpoint-temp-phone"
                  method="POST"
                  path="/v1/temp-phone?country=DE"
                  example={`{
  "number": "+49 173 555 0184",
  "e164": "491735550184",
  "country": "DE"
}`}
                />
                <Endpoint
                  id="endpoint-address"
                  method="POST"
                  path="/v1/address?country=PK"
                  example={`{
  "name": "Ahmed Khan",
  "line1": "142 M.M. Alam Rd",
  "city": "Lahore",
  "postal": "54000",
  "country": "PK"
}`}
                />
                <Endpoint
                  id="endpoint-test-cards"
                  method="POST"
                  path="/v1/test-cards?brand=visa"
                  example={`{
  "brand": "Visa",
  "number": "4242424242424242",
  "exp": "12 / 29",
  "cvc": "123"
}`}
                />
              </div>
            </section>

            <Hr />

            <section id="webhooks">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">
                Webhooks
              </h2>
              <p className="mt-2 text-[14px] text-white/65">
                Subscribe to events like incoming SMS or email. Events are
                signed with HMAC-SHA256.
              </p>
              <Code language="json">
                {`{
  "event": "email.received",
  "data": {
    "to": "ash.morgan-7c2f@maskly.app",
    "from": "noreply@example.com",
    "subject": "Verify your account",
    "body": "Your code is 482915"
  }
}`}
              </Code>
            </section>

            <Hr />

            <section id="sdks">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">
                SDKs
              </h2>
              <p className="mt-2 text-[14px] text-white/65">
                Official clients for the languages you actually use.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <SdkCard lang="Node.js" install="npm i @maskly/sdk" />
                <SdkCard lang="Python" install="pip install maskly" />
                <SdkCard lang="Go" install="go get maskly.app/sdk-go" />
              </div>
            </section>

            <Hr />

            <section id="rate-limits">
              <h2 className="text-[20px] font-semibold tracking-tight text-white">
                Rate limits
              </h2>
              <p className="mt-2 text-[14px] text-white/65">
                Free: 100 req/hour. Pro: 10k req/hour. Team: 100k req/hour.
                See{" "}
                <Link href="/pricing" className="text-apple-blue hover:underline">
                  pricing
                </Link>{" "}
                for details.
              </p>
            </section>

            <div className="mt-12 flex items-center justify-between rounded-[12px] border border-white/[0.08] bg-gradient-to-br from-apple-blue/[0.08] to-apple-indigo/[0.05] px-5 py-4">
              <div>
                <div className="text-[14px] font-semibold text-white">
                  Ready to ship?
                </div>
                <div className="text-[13px] text-white/55">
                  Get an API key in seconds, no credit card.
                </div>
              </div>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-gradient-to-b from-apple-blue to-[#0051D5] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,122,255,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/10"
              >
                Get a key
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </Window>
      </div>
      <Dock />
    </main>
  );
}

function Hr() {
  return <div className="my-8 h-px bg-white/[0.06]" />;
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-3.5">
      <div className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-wider text-white/45">
        {icon}
        {label}
      </div>
      <div className="mt-1 font-mono text-[18px] text-white">{value}</div>
    </div>
  );
}

function Endpoint({
  id,
  method,
  path,
  example,
}: {
  id: string;
  method: "GET" | "POST" | "DELETE";
  path: string;
  example: string;
}) {
  const methodColor =
    method === "POST"
      ? "bg-apple-green/15 text-apple-green border-apple-green/30"
      : method === "DELETE"
        ? "bg-apple-red/15 text-apple-red border-apple-red/30"
        : "bg-apple-blue/15 text-apple-blue border-apple-blue/30";
  return (
    <div id={id} className="rounded-[12px] border border-white/[0.07] bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 font-mono text-[13px]">
        <span
          className={`rounded border px-1.5 py-0.5 text-[10.5px] font-bold ${methodColor}`}
        >
          {method}
        </span>
        <span className="text-white">{path}</span>
      </div>
      <Code language="json">{example}</Code>
    </div>
  );
}

function Code({
  children,
  language,
}: {
  children: React.ReactNode;
  language: string;
}) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-[8px] border border-white/[0.07] bg-black/40 p-3.5 font-mono text-[12.5px] leading-relaxed text-white/90">
      <div className="mb-2 text-[10.5px] uppercase tracking-wider text-white/35">
        {language}
      </div>
      <code>{children}</code>
    </pre>
  );
}

function SdkCard({ lang, install }: { lang: string; install: string }) {
  return (
    <div className="rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-3.5">
      <div className="text-[13px] font-semibold text-white">{lang}</div>
      <div className="mt-2 rounded bg-black/40 px-2 py-1.5 font-mono text-[11.5px] text-white/80">
        $ {install}
      </div>
    </div>
  );
}
