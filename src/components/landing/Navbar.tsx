import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-heading font-extrabold">
            Promote<span className="text-gradient-orange">Me</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
          <a href="#categories" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">Categories</a>
          <a href="#pricing" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
          <Button variant="hero" size="sm" asChild>
            <Link to="/submit">Get Listed</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border px-4 pb-6 space-y-4">
          <a href="#how-it-works" onClick={() => setOpen(false)} className="block text-sm font-body text-muted-foreground">How It Works</a>
          <a href="#categories" onClick={() => setOpen(false)} className="block text-sm font-body text-muted-foreground">Categories</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="block text-sm font-body text-muted-foreground">Pricing</a>
          <a href="#faq" onClick={() => setOpen(false)} className="block text-sm font-body text-muted-foreground">FAQ</a>
          <Button variant="hero" size="sm" className="w-full" asChild>
            <Link to="/submit" onClick={() => setOpen(false)}>Get Listed</Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
