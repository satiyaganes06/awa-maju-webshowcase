import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto max-w-6xl flex items-center justify-between rounded-full border border-white/15 px-4 md:px-6 transition-all duration-300 backdrop-blur-xl ${
          isScrolled ? "py-2 bg-black/80 shadow-2xl" : "py-3 bg-black/40"
        }`}
      >
        <a href="#home" className="flex items-center" aria-label="AWA MAJU home">
          <img src="/lovable-uploads/logo.png" alt="AWA MAJU Logo" className="h-10 w-auto" />
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="px-4 py-2 rounded-full text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="ml-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-red-600 transition-colors">
            Contact us
          </a>
        </nav>

        <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div className={`md:hidden fixed inset-0 -z-10 bg-[#15110E] pt-28 px-8 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <ul className="flex flex-col gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-display text-4xl font-bold text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-6">
            <a href="#contact" onClick={() => setOpen(false)} className="block text-center rounded-full bg-primary py-4 font-semibold text-white">
              Contact us
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
