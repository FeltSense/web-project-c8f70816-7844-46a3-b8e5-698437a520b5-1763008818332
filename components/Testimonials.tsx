import Image from 'next/image';

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
  {/* Decorative elements */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-30 -z-10"></div>
  
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="text-center mb-16 space-y-4">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Trusted by Innovators
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
        Real Stories,
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Real Results
        </span>
      </h2>
      <p className="text-lg text-slate-600 max-w-2xl mx-auto">
        See how our context-driven approach transformed their landing pages
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {/* Testimonial 1 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:-translate-y-1">
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <blockquote className="text-slate-700 leading-relaxed mb-6 italic">
          "Our conversion rate jumped <span className="font-bold text-blue-600 not-italic">47% in the first month</span> after implementing their context-aware landing page. The AI understood our brand voice perfectly and created copy that resonated with our audience immediately."
        </blockquote>
        <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" 
              width={56} 
              height={56} 
              alt="Sarah Mitchell"
              className="rounded-full ring-2 ring-blue-100"
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full ring-2 ring-white"></div>
          </div>
          <div>
            <div className="font-semibold text-slate-900">Sarah Mitchell</div>
            <div className="text-sm text-slate-500">Head of Marketing, TechFlow</div>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-indigo-200 hover:-translate-y-1">
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <blockquote className="text-slate-700 leading-relaxed mb-6 italic">
          "What used to take our team <span className="font-bold text-indigo-600 not-italic">3 weeks to design and write</span> now takes 10 minutes. The founder context feature pulled in our vision, values, and voice automatically. It&apos;s like having a mind reader on the team."
        </blockquote>
        <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" 
              width={56} 
              height={56} 
              alt="Marcus Chen"
              className="rounded-full ring-2 ring-indigo-100"
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full ring-2 ring-white"></div>
          </div>
          <div>
            <div className="font-semibold text-slate-900">Marcus Chen</div>
            <div className="text-sm text-slate-500">Founder, Spark Ventures</div>
          </div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-purple-200 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
        <div className="flex gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <blockquote className="text-slate-700 leading-relaxed mb-6 italic">
          "We A/B tested their AI-generated page against our agency&apos;s design. The AI version won with <span className="font-bold text-purple-600 not-italic">2.3x more signups</span>. The context understanding made all the difference—it captured nuances we didn&apos;t even brief."
        </blockquote>
        <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
          <div className="relative">
            <Image 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" 
              width={56} 
              height={56} 
              alt="Elena Rodriguez"
              className="rounded-full ring-2 ring-purple-100"
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full ring-2 ring-white"></div>
          </div>
          <div>
            <div className="font-semibold text-slate-900">Elena Rodriguez</div>
            <div className="text-sm text-slate-500">CEO, GrowthLabs Co.</div>
          </div>
        </div>
      </div>
    </div>

    {/* Stats Bar */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white">
      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-bold">12,500+</div>
          <div className="text-blue-100">Pages Generated</div>
        </div>
        <div className="space-y-2 border-x-0 md:border-x border-blue-400/30">
          <div className="text-4xl md:text-5xl font-bold">4.9/5</div>
          <div className="text-blue-100">Average Rating</div>
        </div>
        <div className="space-y-2">
          <div className="text-4xl md:text-5xl font-bold">89%</div>
          <div className="text-blue-100">Conversion Increase</div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}