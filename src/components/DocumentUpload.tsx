"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const KINDS = [
  { value: "background_check", label: "Criminal record check" },
  { value: "agreement", label: "Signed agreement" },
  { value: "other", label: "Other document" },
];
const LIMIT = 4 * 1024 * 1024;

/** Phone photos are often over the limit, so large images are scaled down before sending. */
async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.size <= LIMIT * 0.85) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export function DocumentUpload({
  endpoint,
  consentText,
  doneText,
  buttonText = "Upload",
}: {
  endpoint: string;
  /** When set, the uploader must tick this box first (used on the worker's own page). */
  consentText?: string;
  doneText?: string;
  buttonText?: string;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setDone(false);
    const form = new FormData(event.currentTarget);
    const picked = form.get("file");
    if (!(picked instanceof File) || picked.size === 0) {
      setError("Choose a file to upload.");
      return;
    }
    setBusy(true);
    try {
      const file = await shrinkImage(picked);
      if (file.size > LIMIT) {
        setError("That file is over 4 MB. Upload a smaller PDF or photo.");
        return;
      }
      form.set("file", file, file.name);
      const res = await fetch(endpoint, { method: "POST", body: form });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        setError(body?.error ?? "The upload did not go through. Try again.");
        return;
      }
      formRef.current?.reset();
      setDone(true);
      router.refresh();
    } catch {
      setError("The upload did not go through. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4">
      <div>
        <label htmlFor="doc-kind" className="text-sm font-semibold">
          Document
        </label>
        <select id="doc-kind" name="kind" defaultValue="background_check" className="input mt-1.5">
          {KINDS.map((k) => (
            <option key={k.value} value={k.value}>
              {k.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="doc-file" className="text-sm font-semibold">
          File
        </label>
        <input
          id="doc-file"
          name="file"
          type="file"
          accept="application/pdf,image/jpeg,image/png,image/webp"
          className="mt-1.5 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-river-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-river-800"
        />
        <p className="mt-1.5 text-xs text-muted">PDF or a clear photo (JPG, PNG). Up to 4 MB.</p>
      </div>
      {consentText ? (
        <label className="flex items-start gap-2.5 text-sm">
          <input type="checkbox" name="consent" value="yes" className="mt-1" />
          <span>{consentText}</span>
        </label>
      ) : null}
      {error ? (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
      {done ? (
        <p className="text-sm font-medium text-river-800" role="status">
          {doneText ?? "Uploaded."}
        </p>
      ) : null}
      <div>
        <button type="submit" disabled={busy} className="btn-primary">
          {busy ? "Uploading…" : buttonText}
        </button>
      </div>
    </form>
  );
}
