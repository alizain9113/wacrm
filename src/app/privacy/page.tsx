import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | EssEbay",
  description: "How EssEbay collects, uses, and protects personal information.",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <a href="https://essebay.com" className="text-sm underline">EssEbay</a>
        <h1 className="mt-6 text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: January 2, 2027</p>

        <p className="mt-8">EssEbay ("we", "us", or "our") respects your privacy. This policy explains how we handle personal information when you visit our website, contact us, or communicate with us through WhatsApp and other customer-service channels.</p>

        <h2 className="mt-8 text-2xl font-semibold">1. Information we may collect</h2>
        <p className="mt-3">Depending on how you interact with us, information may include your name, phone number, email address, company name, messages, enquiries, order-related information, and information you choose to provide. WhatsApp conversations may include text, images, documents, audio, video, or other content you send us.</p>

        <h2 className="mt-8 text-2xl font-semibold">2. How we use information</h2>
        <p className="mt-3">We use information to respond to enquiries, communicate with customers, provide customer support, manage contacts and conversations, process or discuss orders where applicable, maintain business records, and protect the security of our services.</p>

        <h2 className="mt-8 text-2xl font-semibold">3. WhatsApp and service providers</h2>
        <p className="mt-3">If you contact us through WhatsApp, your communications are processed through WhatsApp and its related services operated by Meta. We may use business software and technology providers to manage customer communications and store business records. These providers process information as needed to provide their services and are subject to their own terms and privacy policies.</p>

        <h2 className="mt-8 text-2xl font-semibold">4. Sharing information</h2>
        <p className="mt-3">We do not sell your personal information. We may share it with service providers supporting our operations, where necessary to respond to you or fulfil a request, or where disclosure is required by applicable law or to protect our rights and security.</p>

        <h2 className="mt-8 text-2xl font-semibold">5. Storage and security</h2>
        <p className="mt-3">We use reasonable measures intended to protect information against unauthorized access, loss, misuse, or disclosure. Information is kept for as long as reasonably necessary for the purposes described in this policy, subject to applicable legal, operational, and record-keeping requirements. No method of electronic storage or transmission can be guaranteed to be completely secure.</p>

        <h2 className="mt-8 text-2xl font-semibold">6. Your choices and requests</h2>
        <p className="mt-3">You may contact us to request access to, correction of, or deletion of personal information we hold about you. We may need to verify your identity before processing a request. Some information may need to be retained where required by law or for legitimate business purposes.</p>

        <h2 className="mt-8 text-2xl font-semibold">7. Children's privacy</h2>
        <p className="mt-3">Our services are not intended to knowingly collect personal information from children without appropriate authorization. If you believe a child has provided us with personal information, contact us so we can review the request.</p>

        <h2 className="mt-8 text-2xl font-semibold">8. Changes to this policy</h2>
        <p className="mt-3">We may update this policy from time to time. The latest version will be published on this page with its updated date.</p>

        <h2 className="mt-8 text-2xl font-semibold">9. Contact us</h2>
        <p className="mt-3">For privacy questions or requests, contact:</p>
        <p className="mt-3">EssEbay<br />Attn: Ali Zain<br />Shop 7, Cloth Factory Area, Faisalabad, Punjab 38000, Pakistan<br />
          Email: <a className="underline" href="mailto:rhiencollection@gmail.com">rhiencollection@gmail.com</a><br />
          Website: <a className="underline" href="https://essebay.com">essebay.com</a>
        </p>

        <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} EssEbay. All rights reserved.</p>
      </article>
    </main>
  );
}
