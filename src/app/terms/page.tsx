import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | EssEbay",
  description: "Terms governing the use of EssEbay's website and customer communication channels.",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <a href="https://essebay.com" className="text-sm underline">EssEbay</a>
        <h1 className="mt-6 text-4xl font-bold">Terms of Service</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: January 2, 2027</p>

        <p className="mt-8">These terms apply to your use of the EssEbay website and customer communication channels. By using these services, you agree to these terms. If you do not agree, please do not use the services.</p>

        <h2 className="mt-8 text-2xl font-semibold">1. About EssEbay</h2>
        <p className="mt-3">EssEbay operates an online shopping website and provides customer communication and support. You can contact us using the contact details at the end of these terms.</p>

        <h2 className="mt-8 text-2xl font-semibold">2. Website use</h2>
        <p className="mt-3">You agree to use our website lawfully and not to misuse it, interfere with its operation, attempt unauthorized access, or submit false, misleading, unlawful, or harmful information.</p>

        <h2 className="mt-8 text-2xl font-semibold">3. Product information and orders</h2>
        <p className="mt-3">Product descriptions, availability, prices, and other details may change. Information shown on a product or checkout page at the time of an order will be relevant to that transaction. An enquiry or message does not by itself guarantee product availability or confirm an order. Any applicable order, payment, delivery, cancellation, or return conditions will be communicated through the relevant purchase process or directly by EssEbay.</p>

        <h2 className="mt-8 text-2xl font-semibold">4. WhatsApp and customer communications</h2>
        <p className="mt-3">If you contact EssEbay through WhatsApp or another channel, you agree that we may use the information you provide to respond to your enquiry, provide support, and communicate about your request or transaction. Your use of WhatsApp is also subject to Meta's applicable terms and policies.</p>

        <h2 className="mt-8 text-2xl font-semibold">5. Intellectual property</h2>
        <p className="mt-3">Website content, branding, text, graphics, and other materials may be protected by intellectual property laws. You may not copy, republish, or commercially exploit our materials without permission, except where permitted by law.</p>

        <h2 className="mt-8 text-2xl font-semibold">6. Third-party services and links</h2>
        <p className="mt-3">Our website or communications may refer to third-party services. We do not control third-party websites or services and are not responsible for their content, availability, or policies.</p>

        <h2 className="mt-8 text-2xl font-semibold">7. Disclaimer and limitation</h2>
        <p className="mt-3">To the extent permitted by applicable law, the website and its general information are provided without guarantees that they will always be uninterrupted, error-free, or available. Nothing in these terms excludes rights or remedies that cannot lawfully be excluded.</p>

        <h2 className="mt-8 text-2xl font-semibold">8. Changes to these terms</h2>
        <p className="mt-3">We may update these terms from time to time. The latest version will be published on this page with its updated date.</p>

        <h2 className="mt-8 text-2xl font-semibold">9. Applicable law</h2>
        <p className="mt-3">These terms are subject to applicable laws of Pakistan. Any dispute will be handled by the courts or other competent authorities with jurisdiction under applicable law.</p>

        <h2 className="mt-8 text-2xl font-semibold">10. Contact</h2>
        <p className="mt-3">EssEbay<br />Attn: Ali Zain<br />Shop 7, Cloth Factory Area, Faisalabad, Punjab 38000, Pakistan<br />
          Email: <a className="underline" href="mailto:rhiencollection@gmail.com">rhiencollection@gmail.com</a><br />
          Website: <a className="underline" href="https://essebay.com">essebay.com</a>
        </p>

        <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">© {new Date().getFullYear()} EssEbay. All rights reserved.</p>
      </article>
    </main>
  );
}
