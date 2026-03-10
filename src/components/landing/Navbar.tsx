import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import seenHqIcon from "@/assets/seen-hq-icon.jpg";

const leftLinks = [
  { label: "Categories", href: "/categories" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

const rightLinks = [
  { label: "Results", href: "/results" },
  { label: "Media Hub", href: "/media-hub" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container px-4 h-16 flex items-center justify-between">
        {/* Left links */}
        <div className="hidden md:flex items-center gap-6 flex-1">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Center logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={seenHqIcon} alt="Seen HQ" className="w-8 h-8 rounded-lg object-cover" />
          <span className="text-xl font-heading font-extrabold">
            Seen<span className="text-gradient-orange">HQ</span>
          </span>
        </Link>

        {/* Right links + actions */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-end">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
          <Button variant="hero" size="sm" asChild>
            <Link to="/submit">List Your Business</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
          <button className="text-foreground" onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-4 pb-6 space-y-4">
          {allLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-body text-muted-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block text-sm font-body text-muted-foreground"
          >
            Contact
          </Link>
          <Button variant="hero" size="sm" className="w-full" asChild>
            <Link to="/submit" onClick={() => setOpen(false)}>List Your Business</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
