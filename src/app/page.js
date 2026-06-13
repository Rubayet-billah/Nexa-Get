export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <main className="flex-grow w-full px-4 md:px-0 mx-auto max-w-6xl">
        {/* Hero Section */}
        <section className="py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
            Nexaget Holdings
          </h1>
          <p className="text-lg md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            Architecting modern consumer solutions, retail distributions, and lifestyle utility products for Bangladesh.
          </p>
        </section>

        {/* Our Sectors Section */}
        <section className="py-16">
          <h2 className="text-3xl font-bold mb-12 text-center tracking-tight">Our Sectors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">Nexaget Retail & Consumer Goods</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Active consumer product and utility validation testing via direct social channels.
              </p>
            </div>
            
            {/* Card 2 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">Nexaget Tech & Digital Solutions</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Future modern SaaS tools, workflow automation infrastructure, and digital consumer utilities.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300">
              <h3 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-100">Nexaget Logistics & Distribution</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Planned full-scale distribution network and automated third-party fulfillment services.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Compliance Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 bg-white dark:bg-slate-950 mt-auto">
        <div className="w-full px-4 md:px-0 mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400 font-medium">
          <p className="mb-4 md:mb-0 tracking-wide text-slate-600 dark:text-slate-400">Nexaget Enterprise</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
