"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import Button from "./Button";
import Search from "./Search";
import { useState, useEffect } from "react";

function Navbar() {
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  console.log("user data : ",session);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled || isOpen ? "bg-black/80 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Link href={"/"} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                F
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                FundCrew
              </span>
            </Link>
          </div>

          <div className="hidden md:block flex-1 max-w-md mx-4">
            {session && <Search />}
          </div>

          {/* Actions - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            {session ? (
              <>
                <Link href={`/${session.user.name}`}>
                  <Button variant="glass" className="!px-4 !py-2 !text-sm !rounded-xl">
                    Your Page
                  </Button>
                </Link>
                <Link href={"/profile"}>
                  <Button variant="glass" className="!px-4 !py-2 !text-sm !rounded-xl">
                    Profile
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="!px-4 !py-2 !text-sm !rounded-xl border-red-500/50 text-red-400 hover:bg-red-500/10 hover:border-red-500"
                  onClick={() => signOut()}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Link href={"/login"}>
                <Button variant="primary" className="!px-6 !py-2.5 !rounded-xl shadow-lg shadow-violet-500/20">
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Hamburger Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none"
            >
              {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 animate-fade-in-down border-t border-white/5 pt-4">
            <div className="flex flex-col gap-4">
              {session && (
                <div className="mb-2">
                  <Search />
                </div>
              )}

              {session ? (
                <>
                  <Link href={`/${session.user.name}`} onClick={() => setIsOpen(false)}>
                    <Button variant="glass" className="w-full justify-center !rounded-xl">
                      Your Page
                    </Button>
                  </Link>
                  <Link href={"/profile"} onClick={() => setIsOpen(false)}>
                    <Button variant="glass" className="w-full justify-center !rounded-xl">
                      Profile
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full justify-center !rounded-xl border-red-500/50 text-red-400 hover:bg-red-500/10"
                    onClick={() => { signOut(); setIsOpen(false); }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Link href={"/login"} onClick={() => setIsOpen(false)}>
                  <Button variant="primary" className="w-full justify-center !rounded-xl">
                    Login
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
