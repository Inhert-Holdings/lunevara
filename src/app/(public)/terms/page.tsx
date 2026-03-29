export const metadata = {
  title: "Terms of Service | Lunevara",
  description: "Legal terms and conditions for using Lunevara",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-3xl font-light mb-2">Terms of Service</h1>
        <p className="text-sm text-zinc-500 mb-8">Last updated: April 2026</p>

        <div className="prose prose-invert max-w-none space-y-6 text-sm text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. License Grant</h2>
            <p>
              When you purchase a product from Lunevara, you receive a perpetual, non-exclusive license to use that product for personal or business purposes. You may:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Download and use the product on unlimited devices</li>
              <li>Modify and customize the product for your needs</li>
              <li>Use it in commercial projects</li>
              <li>Keep using it forever — no subscription required</li>
            </ul>
            <p className="mt-3">
              You may <strong>not</strong>: resell, redistribute, or share your purchased files with others.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. Payment & Refunds</h2>
            <p>
              All sales are final. Due to the digital nature of our products, we cannot offer refunds once a download link has been provided. You will receive a confirmation email with download instructions immediately upon purchase.
            </p>
            <p className="mt-3">
              If you encounter technical issues accessing your purchase, contact <a href="mailto:support@lunevara.com" className="text-violet-400 hover:text-violet-300">support@lunevara.com</a> and we'll help resolve it promptly.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Intellectual Property</h2>
            <p>
              All Lunevara products are protected by copyright. You own the products you purchase, but you do not own the underlying intellectual property or design. You may not:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Resell or redistribute the products</li>
              <li>Claim ownership of the original work</li>
              <li>Use the products to create competing offerings</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. Warranty Disclaimer</h2>
            <p>
              Lunevara products are provided "as-is" without warranties of any kind. We do not guarantee that products will be error-free or meet all your expectations. Use at your own discretion.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. Limitation of Liability</h2>
            <p>
              Lunevara will not be liable for any indirect, incidental, special, or consequential damages arising from your use of our products. Our total liability is limited to the amount you paid for the product.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. User Conduct</h2>
            <p>
              When using Lunevara, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li>Not engage in illegal activities</li>
              <li>Not harass or abuse our team</li>
              <li>Not attempt to hack or disrupt the platform</li>
              <li>Respect intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Account Termination</h2>
            <p>
              We reserve the right to suspend or terminate accounts that violate these terms. Upon termination, your access to download links may be revoked, but licenses to products already purchased remain valid.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">8. Changes to Terms</h2>
            <p>
              We may update these terms anytime. Continued use of Lunevara after changes constitute acceptance of new terms. We'll notify users of material changes via email.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">9. Contact</h2>
            <p>
              Questions about these terms?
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
