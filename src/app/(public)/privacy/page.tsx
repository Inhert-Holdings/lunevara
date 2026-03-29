export const metadata = {
  title: "Privacy Policy | Lunevara",
  description: "How we protect your data and privacy",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-3xl font-light mb-2">Privacy Policy</h1>
        <p className="text-sm text-zinc-500 mb-8">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-6 text-sm text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. Information We Collect</h2>
            <p>
              When you purchase from Lunevara, we collect:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Name and email address</li>
              <li>Payment information (processed securely by Stripe)</li>
              <li>Download history and usage analytics</li>
              <li>Feedback and support messages (optional)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. How We Use Your Data</h2>
            <p>
              We use your information to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Process orders and deliver your products</li>
              <li>Send order confirmations and download links</li>
              <li>Respond to support requests</li>
              <li>Improve our products and services</li>
              <li>Send occasional updates (you can unsubscribe anytime)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Data Security</h2>
            <p>
              Your payment information is never stored on our servers. Stripe handles all payment processing with industry-leading encryption and PCI compliance. We use HTTPS for all data transmission and maintain secure backups of customer information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. Third-Party Services</h2>
            <p>
              We use the following services to operate Lunevara:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong>Stripe</strong> — Payment processing</li>
              <li><strong>Vercel</strong> — Website hosting</li>
              <li><strong>Fasthosts</strong> — Database hosting</li>
            </ul>
            <p className="mt-3">
              Each service maintains its own privacy policy. We never share your personal data with marketing partners or advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. Your Rights</h2>
            <p>
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Request a copy of your data</li>
              <li>Request deletion of your account</li>
              <li>Opt out of marketing emails</li>
              <li>Update your information anytime</li>
            </ul>
            <p className="mt-3">
              Contact us at <a href="mailto:support@lunevara.com" className="text-violet-400 hover:text-violet-300">support@lunevara.com</a> to exercise any of these rights.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. Cookies</h2>
            <p>
              We use minimal cookies for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Session management (keeping you logged in)</li>
              <li>Theme preference (light/dark mode)</li>
              <li>Anonymous analytics (no personal identification)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Contact Us</h2>
            <p>
              Questions about your privacy? Reach out anytime:
            </p>
            <p className="mt-2">
              <a href="mailto:support@lunevara.com" className="text-violet-400 hover:text-violet-300">support@lunevara.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
