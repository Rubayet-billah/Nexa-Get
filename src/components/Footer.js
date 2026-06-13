import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 py-12 mt-auto font-sans">
      <div className="w-full max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Support Section */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Support</h3>
          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg border border-slate-700">
            <svg className="w-8 h-8 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">10am - 11pm</p>
              <p className="text-white font-bold">+8801537655108</p>
            </div>
          </div>
        </div>

        {/* About Us */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">About Us</h3>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Site Map</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div className="pt-0 md:pt-0 relative">
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider md:text-transparent md:select-none">Policies</h3>
          <ul className="space-y-3 text-sm font-medium">
            <li><Link href="#" className="hover:text-white transition-colors">Terms and Conditions</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Refund and Return Policy</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Shipping or Delivery</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Connected with US</h3>
          <div className="text-sm space-y-4">
            <div>
              <p className="font-bold text-white mb-1">Nexaget Enterprise</p>
              <p className="text-slate-400 leading-relaxed font-medium">
                152/A 2nd floor (in front of 2nd escalator) New Market City Complex, New Market, Dhaka, Bangladesh<br/>
                +8801537655108
              </p>
            </div>
            <div>
              <Link href="#" className="text-white hover:text-orange-400 transition-colors underline underline-offset-4 font-semibold">Contact US</Link>
            </div>
          </div>
        </div>
        
      </div>
      
      <div className="w-full max-w-6xl mx-auto px-4 mt-12 pt-6 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-medium text-slate-500">&copy; {new Date().getFullYear()} Nexaget Enterprise | Developed by Antigravity</p>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
            <span className="text-white font-bold text-sm">f</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
            <span className="text-white font-bold text-xs">YT</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors cursor-pointer">
            <span className="text-white font-bold text-xs">IN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
