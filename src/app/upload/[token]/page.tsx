import type { Metadata } from "next";
import { Suspense } from "react";
import { and, eq } from "drizzle-orm";
import { DocumentUpload } from "@/components/DocumentUpload";
import { Logo } from "@/components/Logo";
import { getDb, schema } from "@/db";

export const metadata: Metadata = {
  title: "Upload your documents",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function Upload({ params }: { params: PageProps<"/upload/[token]">["params"] }) {
  const { token } = await params;
  const worker = UUID.test(token)
    ? (
        await getDb()
          .select({ name: schema.workers.name })
          .from(schema.workers)
          .where(and(eq(schema.workers.uploadToken, token), eq(schema.workers.active, true)))
          .limit(1)
      )[0]
    : undefined;

  if (!worker) {
    return (
      <>
        <h1 className="mt-6 text-lg font-semibold">This link is no longer valid</h1>
        <p className="mt-2 text-sm text-muted">Ask River Valley Cleaning &amp; Hauling to send you a new upload link.</p>
      </>
    );
  }
  return (
    <>
      <h1 className="mt-6 text-lg font-semibold">Hi {worker.name.split(" ")[0]}, upload your documents</h1>
      <p className="mt-2 text-sm text-muted">
        Send your criminal record check here. Only the owner of River Valley Cleaning &amp; Hauling can open it, and you
        can ask for it to be deleted at any time.
      </p>
      <div className="mt-5">
        <DocumentUpload
          endpoint={`/api/worker-upload/${token}`}
          consentText="I agree to River Valley Cleaning & Hauling keeping this document to decide whether I can work with them."
          doneText="Received, thank you. You can close this page or send another document."
          buttonText="Send document"
        />
      </div>
    </>
  );
}

export default function UploadPage(props: PageProps<"/upload/[token]">) {
  return (
    <div className="flex flex-1 items-start justify-center px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-line bg-white p-7">
        <Logo size="md" />
        <Suspense fallback={<div className="mt-6 h-64 animate-pulse rounded-xl bg-river-50" />}>
          <Upload params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}
