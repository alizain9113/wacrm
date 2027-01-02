import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Deletion | EssEbay",
  description: "How to request deletion of personal information held by EssEbay.",
  robots: { index: true, follow: true },
};

export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <a href="https://essebay.com" className="text-sm underline">EssEbay</a>
        <h1 className="mt-6 text-4xl font-bold">Data Deletion Instructions</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: January 2, 2027</p>

        <p className="mt-8">EssEbay respects your privacy and provides a way to request deletion of personal information associated with your interactions with our business, including information submitted through WhatsApp or our website.</p>

        <h2 className="mt-8 text-2xl font-semibold">How to request deletion</h2>
        <p className="mt-3">Send an email to <a className="underline" href="mailto:rhiencollection@gmail.com">rhiencollection@gmail.com</a> with the subject line "Personal Data Deletion Request".</p>

        <p className="mt-3">Please include:</p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Your name.</li>
          <li>The phone number or email address associated with your communications or account.</li>
          <li>A short description of the information or interaction you want deleted.</li>
        </ul>

        <h2 className="mt-8 text-2xl font-semibold">Verification and processing</h2>
        <p className="mt-3">We may contact you to verify that you are the person making the request and to clarify its scope. Once verified, we will review and process your request in accordance with applicable law and our legitimate record-keeping obligations.</p>

        <h2 className="mt-8 text-2xl font-semibold">What may be deleted</h2>
        <p className="mt-3">Depending on the request and applicable requirements, we may delete or anonymize customer contact details, conversation records, messages, and related information held by EssEbay.</p>

        <h2 className="mt-8 text-2xl font-semibold">Information that may need to be retained</h2>
        <p className="mt-3">Some information may be retained where required by law, for accounting or transaction records, to resolve disputes, prevent fraud, or protect legal rights. Information held independently by WhatsApp or other third-party providers may need to be managed directly with those providers under their own policies.</p>

        <h2 className="mt-8 text-2xl font-semibold">Contact details</h2>
        <p className="mt-3">EssEbay<br />Attn: Ali Zain<br />Shop 7, Cloth Factory Area, Faisalabad, Punjab 38000, Pakistan<br />
          Email: <a className="underline" href="mailto:rhiencollection@gmail.com">rhiencollection@gmail.com</a><br />
          Website: <a className="underline" href="https://essebay.com">essebay.com</a>
        </p>

        <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} EssEbay. All rights reserved.</p>
      </article>
    </main>
  );
}
