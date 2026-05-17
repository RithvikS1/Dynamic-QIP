'use client'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <h1 className="text-3xl font-semibold text-text mb-8">About DynamicQIP</h1>
        
        {/* The Problem */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">The Problem with Current QIP Systems</h2>
          <p className="text-gray-700 leading-7 mb-4">
            In today&apos;s QIP system, large clinics take most of the payout pool simply by meeting benchmarks, with little incentive to improve once those targets are reached. Smaller clinics, meanwhile, often can&apos;t hit the benchmarks at all, leaving them excluded even if they make meaningful progress.
          </p>
        </section>

        {/* The Solution */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">Our Solution</h2>
          <p className="text-gray-700 leading-7 mb-4">
            Our dynamic QIP model changes that by rewarding both high performance and measurable improvement &mdash; including gains made after a clinic has already surpassed the benchmark. Clinics earn payouts in two ways:
          </p>
          <ul className="list-disc ml-6 text-gray-700 space-y-2 mb-4">
            <li>
              <strong>Main Pool:</strong> Rewards current performance relative to benchmarks
            </li>
            <li>
              <strong>Bonus Pool:</strong> Rewards improvement, designed to give smaller or lower-performing clinics a fairer shot at earning rewards while they work toward meeting targets
            </li>
          </ul>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">How It Works</h2>
          <p className="text-gray-700 leading-7 mb-4">
            The model takes a wide range of inputs for each clinic &mdash; including volume, benchmark rates, previous performance, target rates, benchmark weights, and adjustable parameters for performance sensitivity, bonus percentage, and volume weighting &mdash; giving full control over how payouts are calculated.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="p-5 rounded-xl border border-secondary">
              <h3 className="font-medium text-text mb-2">Sensitivity Settings</h3>
              <p className="text-gray-600 text-sm">
                Control how much weight improvement carries versus absolute performance.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-secondary">
              <h3 className="font-medium text-text mb-2">Volume Weighting</h3>
              <p className="text-gray-600 text-sm">
                Ensures large clinics can&apos;t dominate purely based on their size.
              </p>
            </div>
          </div>
        </section>

        {/* The Impact */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">The Impact</h2>
          <p className="text-gray-700 leading-7">
            This creates a healthy tug-of-war: smaller clinics push harder to close the gap, while larger clinics are motivated to keep improving past the benchmark to protect their lead &mdash; steadily raising the bar for care quality in a way that today&apos;s QIP structure can&apos;t match.
          </p>
        </section>

        {/* Technical Details */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">Technical Details</h2>
          <p className="text-gray-700 leading-7 mb-4">
            [Add additional technical details here about the implementation, data requirements, or integration considerations.]
          </p>
        </section>

        {/* Team */}
        <section className="mb-12">
          <h2 className="text-xl font-medium text-text mb-4">Team</h2>
          <p className="text-gray-700 leading-7 mb-4">
            [Add team member information, affiliations, and contact details here.]
          </p>
        </section>

        {/* Links */}
        <section className="pt-6 border-t border-secondary">
          <div className="flex flex-wrap gap-4">
            <a
              href="/calculator"
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              Try the Calculator
            </a>
            <a
              href="/formula"
              className="px-4 py-2 bg-white text-text border border-secondary rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              View Formula
            </a>
            <a
              href="https://github.com/RithvikS1/Dynamic-QIP"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-text border border-secondary rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              GitHub Repository
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
