export default function Services() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section header */}
    <div className="max-w-3xl mx-auto text-center mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        What Sets Us Apart
      </div>
      <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
        Built on Deep <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Expertise</span> & Real Results
      </h2>
      <p className="text-lg text-slate-600 leading-relaxed">
        We don&apos;t just build solutions—we leverage proven experience and cutting-edge innovation to deliver measurable impact for your business.
      </p>
    </div>

    {/* Services grid - asymmetric layout */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
      {/* Service 1 - Large featured */}
      <div className="lg:col-span-7 group">
        <div className="relative h-full bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative p-8 lg:p-12 flex flex-col h-full">
            <div className="flex items-start gap-6 mb-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-500">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  Founder&apos;s Proven Track Record
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Led by a founder with 15+ years scaling companies from seed to Series C, our team brings battle-tested expertise in growth strategy, product development, and market positioning that transforms startups into industry leaders.
                </p>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t border-slate-100">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium">15+ Years Experience</span>
                <span className="px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">3 Successful Exits</span>
                <span className="px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm font-medium">$200M+ Raised</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 2 - Medium */}
      <div className="lg:col-span-5 group">
        <div className="relative h-full bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500"></div>
          
          <div className="relative p-8 lg:p-10 flex flex-col h-full text-white">
            <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-500">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-bold mb-4 group-hover:scale-105 transition-transform duration-300">
              Perfect Problem-Solution Alignment
            </h3>
            <p className="text-white/90 leading-relaxed mb-6 flex-1">
              We&apos;ve spent 1,000+ hours in customer discovery, validating pain points with 200+ potential users. Our solution directly addresses the #1 challenge in the market with laser precision.
            </p>
            
            <div className="flex items-center gap-3 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                <span>Market-Validated</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse delay-150"></div>
                <span>User-Centric</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom row - Two equal cards */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Service 3 */}
      <div className="group">
        <div className="relative h-full bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl transform translate-x-32 -translate-y-32 group-hover:scale-150 transition-transform duration-700"></div>
          
          <div className="relative p-8 lg:p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform duration-500">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors duration-300">
                Breakthrough Technology Edge
              </h3>
            </div>
            
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              Our proprietary AI-powered platform delivers 10x faster results than traditional approaches. We&apos;ve patented core technology that creates sustainable competitive advantages in efficiency and accuracy.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
                <div className="text-3xl font-bold text-emerald-600 mb-1">10x</div>
                <div className="text-sm text-slate-600">Faster Processing</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
                <div className="text-3xl font-bold text-emerald-600 mb-1">98%</div>
                <div className="text-sm text-slate-600">Accuracy Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 4 */}
      <div className="group">
        <div className="relative h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative p-8 lg:p-10 text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg transform group-hover:-rotate-6 transition-transform duration-500">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold group-hover:text-blue-300 transition-colors duration-300">
                Validated Market Traction
              </h3>
            </div>
            
            <p className="text-white/90 leading-relaxed mb-8 text-lg">
              We&apos;re not just a concept. With 500+ active users, $250K ARR, and 40% month-over-month growth, we&apos;ve proven product-market fit and are ready to scale with the right partners.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="text-sm font-medium">Active Users</span>
                <span className="text-xl font-bold">500+</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="text-sm font-medium">Monthly Growth</span>
                <span className="text-xl font-bold text-green-400">+40%</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="text-sm font-medium">Annual Revenue</span>
                <span className="text-xl font-bold">$250K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom CTA */}
    <div className="mt-16 text-center">
      <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-xl">
        <div className="text-white text-left">
          <p className="text-lg font-semibold mb-1">Ready to leverage our expertise?</p>
          <p className="text-blue-100 text-sm">Join innovative companies already seeing results.</p>
        </div>
        <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap">
          Get Started Today
        </button>
      </div>
    </div>
  </div>
</section>
  );
}