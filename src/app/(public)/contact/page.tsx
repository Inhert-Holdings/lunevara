export const metadata = {
  title: "Contact Us | Lunevara",
  description: "Get in touch with the Lunevara team",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-light mb-3">Let's talk</h1>
          <p className="text-zinc-400">
            Have a question? Need support? We're here to help.
          </p>
        </div>

        <div className="space-y-8">
          {/* Support */}
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-white mb-2">Support & Help</h2>
            <p className="text-zinc-400 mb-4">
              Issue with your purchase? Technical problem? Need a refund?
            </p>
            <a
              href="mailto:support@lunevara.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-lg transition-colors font-medium"
            >
              Email Support
              <span className="text-lg">→</span>
            </a>
            <p className="text-xs text-zinc-600 mt-3">
              support@lunevara.com
            </p>
            <p className="text-xs text-zinc-600">
              Response time: Usually within 24 hours
            </p>
          </div>

          {/* General Inquiries */}
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-white mb-2">General Inquiries</h2>
            <p className="text-zinc-400 mb-4">
              Press, partnerships, bulk orders, or anything else
            </p>
            <a
              href="mailto:info@lunevara.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium"
            >
              Email Info
              <span className="text-lg">→</span>
            </a>
            <p className="text-xs text-zinc-600 mt-3">
              info@lunevara.com
            </p>
          </div>

          {/* Feedback */}
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-white mb-2">Share Feedback</h2>
            <p className="text-zinc-400 mb-4">
              Love something? Found a bug? Have an idea?
            </p>
            <p className="text-sm text-zinc-300 mb-4">
              Use the feedback widget on any page (violet button in the bottom right) to share your thoughts directly with our team.
            </p>
            <div className="w-full h-px bg-gradient-to-r from-violet-500/20 to-transparent" />
          </div>

          {/* Social */}
          <div className="text-center pt-8">
            <p className="text-zinc-500 text-sm">
              Follow us for updates, tips, and launches
            </p>
            <div className="flex items-center justify-center gap-6 mt-6">
              <a
                href="https://twitter.com/lunevara"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 hover:text-violet-400 transition-colors"
              >
                <span className="text-sm font-medium">Twitter</span>
              </a>
              <a
                href="https://linkedin.com/company/lunevara"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-600 hover:text-violet-400 transition-colors"
              >
                <span className="text-sm font-medium">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-2xl font-light text-white mb-8">Frequently Asked</h2>
          <div className="space-y-6">
            {[
              {
                q: "How do I download my purchase?",
                a: "You'll receive an email with a download link immediately after checkout. The link works for 30 days and allows up to 5 downloads.",
              },
              {
                q: "Can I use my purchase commercially?",
                a: "Yes! All Lunevara products can be used in personal projects, businesses, agencies, and anything else. Buy once, use forever.",
              },
              {
                q: "What if I can't access my download?",
                a: "Contact support@lunevara.com and we'll send a fresh link or troubleshoot the issue with you.",
              },
              {
                q: "Do you offer refunds?",
                a: "Due to the digital nature of our products, sales are final. If you experience technical issues, we'll resolve them at no cost.",
              },
            ].map((item, i) => (
              <div key={i}>
                <h3 className="text-white font-medium mb-2">{item.q}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
