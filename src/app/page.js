import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full bg-slate-50 pb-20">
      
      {/* Hero Section */}
      <section className="w-full bg-white border-b border-neutral-100 pt-20 pb-24 text-center">
        <div className="w-full px-4 md:px-0 mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm mb-8 border border-orange-200">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path></svg>
            Welcome to Nexaget
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
            Architecting modern <span className="text-orange-600">consumer solutions</span> for Bangladesh.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
            We build and distribute lifestyle utility products, high-conversion retail solutions, and next-generation workflow automation infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products/aluminium-dry-mop-combo" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-md transition-colors w-full sm:w-auto">
              Explore Our Products
            </Link>
            <Link href="#sectors" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-8 py-4 rounded-lg font-bold text-lg transition-colors w-full sm:w-auto">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Our Sectors Section */}
      <section id="sectors" className="w-full px-4 md:px-0 mx-auto max-w-6xl pt-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">Our Core Sectors</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white border border-slate-200 p-10 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-8 relative z-10 shadow-sm">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900 relative z-10">Nexaget Retail & Consumer Goods</h3>
            <p className="text-slate-600 leading-relaxed font-medium relative z-10">
              Active consumer product and utility validation testing via direct social channels.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white border border-slate-200 p-10 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-8 relative z-10 shadow-sm">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900 relative z-10">Nexaget Tech & Digital Solutions</h3>
            <p className="text-slate-600 leading-relaxed font-medium relative z-10">
              Future modern SaaS tools, workflow automation infrastructure, and digital consumer utilities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-200 p-10 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-8 relative z-10 shadow-sm">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900 relative z-10">Nexaget Logistics & Distribution</h3>
            <p className="text-slate-600 leading-relaxed font-medium relative z-10">
              Planned full-scale distribution network and automated third-party fulfillment services.
            </p>
          </div>
          
        </div>
      </section>

    </div>
  );
}
