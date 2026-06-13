import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="w-full flex flex-col font-sans border-b border-neutral-100">
      {/* Top Banner / Logo Bar */}
      <div className="w-full bg-white py-4">
        <div className="w-full max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl font-extrabold text-orange-600 tracking-tight">Nexaget</span>
            <span className="text-sm font-semibold text-neutral-500 mt-1">Enterprise</span>
          </Link>
          
          <div className="flex-1 w-full max-w-2xl flex items-center gap-2">
            <input 
              type="text" 
              placeholder="I'm looking for..." 
              className="w-full border border-neutral-300 rounded-md py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-md font-semibold text-sm transition-colors shadow-sm">
              Search
            </button>
          </div>
          
          <div className="flex items-center gap-4 shrink-0">
            <Link href="/cart" className="relative p-2.5 bg-orange-50 text-orange-600 rounded-full hover:bg-orange-100 transition-colors border border-orange-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <span className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">0</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Links Bar */}
      <nav className="w-full bg-orange-500 text-white shadow-sm">
        <div className="w-full max-w-6xl mx-auto px-4 flex items-center justify-between py-3.5">
          <ul className="flex items-center gap-8 overflow-x-auto text-sm font-bold whitespace-nowrap scrollbar-hide">
            <li><Link href="/" className="hover:text-orange-100 transition-colors">Home</Link></li>
            <li><Link href="/products/aluminium-dry-mop-combo" className="hover:text-orange-100 transition-colors">Mop Combo</Link></li>
            <li><Link href="#" className="hover:text-orange-100 transition-colors text-white/90">Kitchen Accessories</Link></li>
            <li><Link href="#" className="hover:text-orange-100 transition-colors text-white/90">Cleaning Combo</Link></li>
            <li><Link href="#" className="hover:text-orange-100 transition-colors text-white/90">BBQ Combo</Link></li>
          </ul>
          <div className="hidden md:flex items-center gap-2 text-sm font-bold shrink-0 bg-orange-600 px-3 py-1.5 rounded-full shadow-inner">
            <svg className="w-4 h-4 text-orange-100" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
            <span>Hotline: +8801537655108</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
