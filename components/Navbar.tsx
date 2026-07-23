import { Box, Sun, Moon, Menu, X } from "lucide-react";
import { useOutletContext } from "react-router";
import { useState, useEffect } from "react";

import Button from "../components/ui/Button";

type AuthContext = {
  isSignedIn: boolean;
  userName: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const Navbar = () => {
  const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
    setTheme(nextTheme);
  };

  const handleAuthClick = async () => {
    if (isSignedIn) {
      try {
        await signOut();
      } catch (e) {
        console.error(`Puter sign out failed: ${e}`);
      }

      return;
    }

    try {
      await signIn();
    } catch (e) {
      console.error(`Puter sign in failed: ${e}`);
    }
  };

  return (
    <>
      {/* 1. Header / Navbar Main */}
      <header className="navbar">
        <nav className="inner">
          <div className="left">
            <div className="brand">
              <Box className="logo" />
              <span className="name">Roomify</span>
            </div>

            <ul className="links">
              <a href="#hero">Product</a>
              <a href="#pricing">Pricing</a>
              <a href="#projects">Community</a>
              <a href="#footer">Contact</a>
            </ul>
          </div>

          <div className="actions">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-zinc-800/80 bg-zinc-900/40 text-foreground transition-all duration-300 hover:bg-zinc-800/60 active:scale-95 flex items-center justify-center cursor-pointer shadow-sm hover:shadow-[0_0_15px_rgba(14,165,233,0.15)] group"
              aria-label="Toggle theme"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <Moon
                  className={`w-5 h-5 absolute transition-all duration-500 ease-in-out transform ${
                    theme === "dark"
                      ? "rotate-0 scale-100 opacity-100 text-sky-400"
                      : "rotate-90 scale-0 opacity-0"
                  }`}
                />
                <Sun
                  className={`w-5 h-5 absolute transition-all duration-500 ease-in-out transform ${
                    theme === "light"
                      ? "rotate-0 scale-100 opacity-100 text-amber-500"
                      : "-rotate-90 scale-0 opacity-0"
                  }`}
                />
              </div>
            </button>

            {/* Desktop Auth Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {isSignedIn ? (
                <>
                  <span className="greeting">
                    {userName ? `Hi, ${userName}` : "Signed in"}
                  </span>

                  <Button size="sm" onClick={handleAuthClick} className="btn">
                    Log Out
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={handleAuthClick} size="sm" variant="ghost">
                    Log In
                  </Button>

                  <a href="#upload" className="cta">
                    Get Started
                  </a>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="flex md:hidden p-2 rounded-lg border border-zinc-800/80 bg-zinc-900/40 text-foreground hover:bg-zinc-800/60 transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* 2. Mobile Sidebar Overlay & Drawer (Được đưa ra ngoài header để tránh bị đè/bó hẹp) */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Sidebar Drawer Wrapper */}
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-white dark:bg-zinc-950 shadow-2xl border-l border-zinc-200 dark:border-zinc-800/50 transition-transform duration-300 ease-in-out transform ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Nội dung Sidebar */}
          <div className="flex flex-col h-full justify-between p-6 overflow-y-auto">
            {/* Top section: Header & Navigation */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2">
                  <Box className="w-6 h-6 text-zinc-900 dark:text-zinc-100" />
                  <span className="text-xl font-serif font-bold text-zinc-900 dark:text-zinc-100">
                    Roomify
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800/80 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors cursor-pointer dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col space-y-4 mb-8">
                <a
                  href="#hero"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:translate-x-1 transition-all py-2"
                >
                  Product
                </a>
                <a
                  href="#pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:translate-x-1 transition-all py-2"
                >
                  Pricing
                </a>
                <a
                  href="#projects"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:translate-x-1 transition-all py-2"
                >
                  Community
                </a>
                <a
                  href="#footer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:translate-x-1 transition-all py-2"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* Bottom section: Auth actions */}
            <div className="border-t border-zinc-200 dark:border-zinc-800/60 pt-6 mt-auto">
              {isSignedIn ? (
                <div className="flex flex-col space-y-4">
                  <div className="text-sm font-semibold uppercase tracking-wider text-zinc-500 px-1">
                    {userName ? `Hi, ${userName}` : "Signed in"}
                  </div>
                  <Button
                    size="md"
                    onClick={() => {
                      handleAuthClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full btn btn--secondary"
                  >
                    Log Out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-3">
                  <Button
                    onClick={() => {
                      handleAuthClick();
                      setIsMobileMenuOpen(false);
                    }}
                    size="md"
                    variant="ghost"
                    className="w-full justify-center animate-none dark:text-zinc-300"
                  >
                    Log In
                  </Button>
                  <a
                    href="#upload"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 px-4 py-2.5 text-sm uppercase tracking-wide bg-sky-500 text-white hover:bg-sky-400 shadow-sm shadow-sky-500/25 text-center"
                  >
                    Get Started
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;