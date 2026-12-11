import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";

const dishes = [
  "Nasi Campur", "Mee Goreng Mamak", "Roti Canai", "Char Kuey Teow", "Ayam Percik",
  "Nasi Kandar", "Laksa Penang", "Teh Tarik", "Rojak Buah", "Kuih-Muih",
];

const Hero = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  const rise = (d: number) => ({
    style: { transitionDelay: `${d}ms` },
    className: `transition-all duration-1000 ease-out ${ready ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
  });

  return (
    <section id="home" className="relative bg-[#15110E] text-white overflow-hidden">
      <img
        src="/lovable-uploads/hero.jpeg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#15110E] via-[#15110E]/50 to-[#15110E]/70" />

      <div className="relative container mx-auto px-6 md:px-8 pt-36 md:pt-44 pb-16 min-h-[88vh] flex flex-col justify-end">
        <div {...rise(0)} className={`${rise(0).className} inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur px-4 py-1.5 text-sm mb-8`}>
          <MapPin className="w-4 h-4 text-[#F5B82E]" /> Food contract services · Penang, Malaysia
        </div>

        <h1 {...rise(100)} className={`${rise(100).className} font-display font-extrabold leading-[0.95] tracking-tight text-5xl sm:text-7xl lg:text-[8.5rem] max-w-5xl`}>
          Good food,<br />
          <span className="text-[#F5B82E]">on the dot,</span><br />
          every shift.
        </h1>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <p {...rise(250)} className={`${rise(250).className} text-lg md:text-xl text-white/80 max-w-xl`}>
            We run cafeterias and catering for multinational companies across Penang — local and international menus, quality ingredients, and service you can set your clock by.
          </p>
          <div {...rise(400)} className={`${rise(400).className} flex flex-col sm:flex-row gap-3`}>
            <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold hover:bg-red-600 transition-colors">
              Request a proposal <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold hover:bg-white/10 transition-colors">
              What we serve <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative marquee overflow-hidden border-y border-white/10 bg-primary py-4" aria-hidden="true">
        <div className="marquee-track flex gap-10 font-display text-xl md:text-2xl font-semibold whitespace-nowrap">
          {[...dishes, ...dishes].map((d, i) => (
            <span key={i} className="flex items-center gap-10">
              {d} <span className="text-[#F5B82E]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
