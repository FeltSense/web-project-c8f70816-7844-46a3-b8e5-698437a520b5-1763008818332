export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
  {/* Subtle animated background elements */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }}></div>
  </div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      
      {/* Left Content */}
      <div className="text-center lg:text-left space-y-8 lg:space-y-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Built by founders, for founders
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
          Your Story.
          <span className="block mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Perfectly Told.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
          Transform your founder journey into compelling landing pages that convert. 
          We use your unique context, expertise, and vision to create experiences 
          that <span className="font-semibold text-slate-900">actually resonate</span> with your audience.
        </p>

        {/* Feature highlights */}
        <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-slate-700">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Context-Driven Design
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Authentic Storytelling
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Conversion Focused
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
          <button 
            type="button"
            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg"
          >
            Start Your Story
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-200">→</span>
          </button>
          
          <button 
            type="button"
            className="px-8 py-4 bg-white text-slate-700 rounded-xl font-semibold border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all duration-200 text-lg shadow-sm"
          >
            See How It Works
          </button>
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3 justify-center lg:justify-start pt-6 text-sm text-slate-600">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 border-2 border-white"></div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
          </div>
          <span className="font-medium text-slate-700">Join 500+ founders</span>
          <span>who tell their story better</span>
        </div>
      </div>

      {/* Right Visual */}
      <div className="relative lg:pl-8">
        {/* Main image container with decorative elements */}
        <div className="relative">
          {/* Decorative background card */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-3xl blur-2xl"></div>
          
          {/* Main visual */}
          <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
            {/* Mock browser/dashboard interface */}
            <div className="space-y-6">
              {/* Header bar */}
              <div className="flex items-center gap-2 pb-4 border-b border-slate-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="flex-1 text-center text-xs text-slate-400">yourfounder.story</div>
              </div>
              
              {/* Content preview */}
              <div className="space-y-4">
                <div className="h-4 bg-gradient-to-r from-blue-200 to-indigo-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-full"></div>
                <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg"></div>
                  <div className="h-24 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-lg"></div>
                </div>
                
                <div className="h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-lg"></div>
              </div>
            </div>
          </div>

          {/* Floating accent cards */}
          <div className="absolute -right-4 top-8 bg-white rounded-xl shadow-xl p-4 border border-slate-200 transform rotate-3 hidden lg:block">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span>+342% engagement</span>
            </div>
          </div>

          <div className="absolute -left-4 bottom-12 bg-white rounded-xl shadow-xl p-4 border border-slate-200 transform -rotate-2 hidden lg:block">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>Story aligned</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
  );
}