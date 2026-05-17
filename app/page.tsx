'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <div className="container mx-auto px-6 py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Healthcare Quality Incentive Research
            </div>
            <h1 className="text-5xl md:text-6xl font-semibold text-text mb-6 tracking-tight text-balance">
              Dynamic Quality Incentive Program Model
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto text-pretty">
              A mathematical framework for equitable healthcare payout distribution that rewards both high performance and measurable improvement across clinics of all sizes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/calculator"
                className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm font-medium"
              >
                Try the Calculator
              </Link>
              <Link
                href="/formula"
                className="px-6 py-3 bg-white text-text border border-secondary rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                View Formula
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-semibold text-text mb-4">Platform Overview</h2>
            <p className="text-gray-600 text-lg">
              DynamicQIP addresses fundamental inequities in current Quality Improvement Program payout structures.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-6 rounded-xl border border-secondary bg-white">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-text mb-2">Performance-Based Rewards</h3>
              <p className="text-gray-600">
                Distributes main pool payouts based on how clinics perform relative to established benchmarks, with configurable sensitivity parameters.
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-secondary bg-white">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-text mb-2">Improvement Incentives</h3>
              <p className="text-gray-600">
                Dedicated bonus pool rewards year-over-year improvement, giving smaller clinics a fair opportunity to earn rewards while progressing toward targets.
              </p>
            </div>
            
            <div className="p-6 rounded-xl border border-secondary bg-white">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-text mb-2">Configurable Parameters</h3>
              <p className="text-gray-600">
                Full control over volume weighting, performance sensitivity, bonus allocation, and benchmark priorities to model different policy scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mathematical Modeling */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-semibold text-text mb-4">Mathematical Modeling</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  The DynamicQIP model uses a rigorous mathematical framework to ensure fair and transparent payout distribution. The core formula balances volume-weighted base shares with performance multipliers and improvement bonuses.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-sm font-medium">1</span>
                    </div>
                    <p className="text-gray-700">Base share calculation with volume weighting parameter (gamma)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-sm font-medium">2</span>
                    </div>
                    <p className="text-gray-700">Performance factor computation with sensitivity control (alpha)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-primary text-sm font-medium">3</span>
                    </div>
                    <p className="text-gray-700">Improvement-based bonus pool allocation (beta)</p>
                  </div>
                </div>
                <Link
                  href="/formula"
                  className="inline-flex items-center gap-2 mt-6 text-primary hover:text-blue-600 font-medium"
                >
                  View Full Formula Documentation
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="bg-white rounded-xl border border-secondary p-6 font-mono text-sm">
                <div className="text-gray-500 mb-4">// Core Payout Formula</div>
                <div className="space-y-3 text-gray-800">
                  <p>P_i = MainPool_i + Bonus_i</p>
                  <div className="border-t border-secondary pt-3">
                    <p className="text-gray-500 text-xs mb-2">Main Pool Component:</p>
                    <p>(V_i^gamma * PF_i / Sum) * P_T * (1-beta)</p>
                  </div>
                  <div className="border-t border-secondary pt-3">
                    <p className="text-gray-500 text-xs mb-2">Bonus Pool Component:</p>
                    <p>(I_i / Sum(I_j)) * P_T * beta</p>
                  </div>
                  <div className="border-t border-secondary pt-3">
                    <p className="text-gray-500 text-xs mb-2">Performance Factor:</p>
                    <p>PF_i,k = 1 + alpha * max(0, (R_i,k - R_b,k) / R_b,k)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-semibold text-text mb-4">Interactive Dashboard</h2>
            <p className="text-gray-600 text-lg">
              Explore payout scenarios with our real-time calculator. Adjust parameters, configure benchmarks, and visualize distributions instantly.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <div className="rounded-xl border border-secondary overflow-hidden shadow-lg">
              <div className="bg-slate-100 px-4 py-3 flex items-center gap-2 border-b border-secondary">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <span className="text-sm text-gray-500 ml-2">QIP Payout Calculator</span>
              </div>
              <div className="p-8 bg-gradient-to-br from-slate-50 to-white">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg border border-secondary p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Parameters</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Total Payout Pool</span>
                          <span className="text-sm font-medium">$100,000</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Bonus Percentage (beta)</span>
                          <span className="text-sm font-medium">20%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Performance Sensitivity (alpha)</span>
                          <span className="text-sm font-medium">0.5</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg border border-secondary p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Benchmarks</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Benchmark 1</span>
                          <span className="font-medium">85% target</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Benchmark 2</span>
                          <span className="font-medium">90% target</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-secondary p-4">
                    <h4 className="text-sm font-medium text-gray-500 mb-3">Results Preview</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-sm text-gray-600">Clinic A</span>
                        <span className="text-sm font-medium ml-auto">$35,420</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                        <span className="text-sm text-gray-600">Clinic B</span>
                        <span className="text-sm font-medium ml-auto">$42,180</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-amber-500" />
                        <span className="text-sm text-gray-600">Clinic C</span>
                        <span className="text-sm font-medium ml-auto">$22,400</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-secondary">
                      <div className="h-24 flex items-end gap-2">
                        <div className="flex-1 bg-primary rounded-t" style={{ height: '60%' }} />
                        <div className="flex-1 bg-emerald-500 rounded-t" style={{ height: '80%' }} />
                        <div className="flex-1 bg-amber-500 rounded-t" style={{ height: '40%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Launch Full Calculator
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Research / arXiv Writeup */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-text mb-4 text-center">Research Paper</h2>
            <p className="text-gray-600 text-lg text-center mb-12">
              Academic documentation and formal analysis of the DynamicQIP framework.
            </p>
            
            <div className="bg-white rounded-xl border border-secondary p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-text mb-1">arXiv Preprint</h3>
                  <p className="text-gray-500 text-sm">[Add arXiv identifier here, e.g., arXiv:2024.XXXXX]</p>
                </div>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <div>
                  <h4 className="font-medium text-text mb-2">Abstract</h4>
                  <p className="text-gray-600 leading-relaxed bg-slate-50 p-4 rounded-lg border border-secondary italic">
                    [Add arXiv abstract here. This section should contain the formal abstract from your research paper describing the DynamicQIP model, its motivation, methodology, and key findings.]
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 pt-4">
                  <div>
                    <h4 className="font-medium text-text mb-2">Authors</h4>
                    <p className="text-gray-600">[Add author names and affiliations here]</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-text mb-2">Keywords</h4>
                    <p className="text-gray-600">[Add keywords: e.g., Quality Improvement Programs, Healthcare Economics, Incentive Design, Mathematical Modeling]</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-secondary flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-gray-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download PDF [Add link]
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-gray-700 rounded-lg hover:bg-slate-200 transition-colors text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  View on arXiv [Add link]
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-text mb-4 text-center">Methodology</h2>
            <p className="text-gray-600 text-lg text-center mb-12">
              How the DynamicQIP model was developed and validated.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-secondary">
                  <h3 className="text-lg font-medium text-text mb-3">Model Development</h3>
                  <p className="text-gray-600 leading-relaxed">
                    [Add model development methodology here. Describe the theoretical foundations, how the formula was derived, and the rationale for each parameter.]
                  </p>
                </div>
                <div className="p-6 rounded-xl border border-secondary">
                  <h3 className="text-lg font-medium text-text mb-3">Data Sources</h3>
                  <p className="text-gray-600 leading-relaxed">
                    [Add data source information here. Describe what data was used for validation, any datasets referenced, and data collection methodology.]
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-secondary">
                  <h3 className="text-lg font-medium text-text mb-3">Validation Approach</h3>
                  <p className="text-gray-600 leading-relaxed">
                    [Add validation methodology here. Describe how the model was tested, what scenarios were simulated, and how results were verified.]
                  </p>
                </div>
                <div className="p-6 rounded-xl border border-secondary">
                  <h3 className="text-lg font-medium text-text mb-3">Limitations</h3>
                  <p className="text-gray-600 leading-relaxed">
                    [Add known limitations here. Be transparent about model assumptions, edge cases, and scenarios where the model may not perform optimally.]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-text mb-4 text-center">Potential Impact</h2>
            <p className="text-gray-600 text-lg text-center mb-12">
              How DynamicQIP can transform healthcare quality incentive programs.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-secondary text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-text mb-2">[Add stat]</h3>
                <p className="text-gray-600 text-sm">[Add description, e.g., "Clinics that could benefit from improvement-based incentives"]</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-secondary text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-text mb-2">[Add stat]</h3>
                <p className="text-gray-600 text-sm">[Add description, e.g., "Potential redistribution to underserved clinics"]</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl border border-secondary text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-text mb-2">[Add stat]</h3>
                <p className="text-gray-600 text-sm">[Add description, e.g., "Projected quality improvement rate"]</p>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-white rounded-xl border border-secondary">
              <h3 className="text-lg font-medium text-text mb-4">Use Cases</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>[Add use case 1, e.g., "State Medicaid programs seeking more equitable QIP distributions"]</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>[Add use case 2, e.g., "Healthcare networks evaluating internal incentive structures"]</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>[Add use case 3, e.g., "Policy researchers modeling alternative incentive frameworks"]</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub / Technical Implementation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-text mb-4 text-center">Technical Implementation</h2>
            <p className="text-gray-600 text-lg text-center mb-12">
              Open-source codebase built with modern web technologies.
            </p>
            
            <div className="bg-slate-900 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="text-white text-sm font-medium">RithvikS1/Dynamic-QIP</span>
                </div>
                <a
                  href="https://github.com/RithvikS1/Dynamic-QIP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white text-sm"
                >
                  View on GitHub
                </a>
              </div>
              <div className="p-6 font-mono text-sm">
                <div className="text-slate-400 mb-4"># Clone and run locally</div>
                <div className="text-emerald-400">git clone https://github.com/RithvikS1/Dynamic-QIP.git</div>
                <div className="text-emerald-400">cd Dynamic-QIP</div>
                <div className="text-emerald-400">npm install</div>
                <div className="text-emerald-400">npm run dev</div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-4 gap-4 mt-8">
              <div className="p-4 rounded-lg border border-secondary text-center">
                <div className="text-2xl font-semibold text-text mb-1">Next.js 14</div>
                <p className="text-gray-500 text-sm">React Framework</p>
              </div>
              <div className="p-4 rounded-lg border border-secondary text-center">
                <div className="text-2xl font-semibold text-text mb-1">TypeScript</div>
                <p className="text-gray-500 text-sm">Type Safety</p>
              </div>
              <div className="p-4 rounded-lg border border-secondary text-center">
                <div className="text-2xl font-semibold text-text mb-1">Chart.js</div>
                <p className="text-gray-500 text-sm">Visualizations</p>
              </div>
              <div className="p-4 rounded-lg border border-secondary text-center">
                <div className="text-2xl font-semibold text-text mb-1">MathJax</div>
                <p className="text-gray-500 text-sm">LaTeX Rendering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-semibold text-white mb-4">Ready to Explore?</h2>
            <p className="text-blue-100 text-lg mb-8">
              Use the interactive calculator to model different QIP scenarios, or dive into the mathematical framework behind the model.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/calculator"
                className="px-6 py-3 bg-white text-primary rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                Open Calculator
              </Link>
              <Link
                href="/formula"
                className="px-6 py-3 bg-transparent text-white border border-white/50 rounded-lg hover:bg-white/10 transition-colors font-medium"
              >
                Read the Formula
              </Link>
              <a
                href="https://github.com/RithvikS1/Dynamic-QIP"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-transparent text-white border border-white/50 rounded-lg hover:bg-white/10 transition-colors font-medium inline-flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-slate-400 text-sm">
              DynamicQIP - Open Source Healthcare Incentive Modeling
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/calculator" className="text-slate-400 hover:text-white transition-colors">
                Calculator
              </Link>
              <Link href="/formula" className="text-slate-400 hover:text-white transition-colors">
                Formula
              </Link>
              <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                About
              </Link>
              <a
                href="https://github.com/RithvikS1/Dynamic-QIP"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
