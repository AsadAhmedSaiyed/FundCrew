import React from 'react';
import Link from 'next/link';

function Footer() {
     const currentYear = new Date().getFullYear();

     return (
          <footer className="relative z-10 bg-black/40 backdrop-blur-md border-t border-white/5 mt-20">
               <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                         <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center text-xs font-bold text-white/50">
                                   F
                              </div>
                              <span className="text-white/40 font-semibold text-sm">FundCrew</span>
                         </div>

                         <div className="text-white/40 text-sm">
                              &copy; {currentYear} FundCrew. All rights reserved.
                         </div>

                         <div className="flex gap-6 text-sm text-white/40">
                              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                         </div>
                    </div>
               </div>
          </footer>
     );
}

export default Footer;