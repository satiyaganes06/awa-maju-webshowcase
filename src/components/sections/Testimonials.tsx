
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "Awa Maju has transformed our corporate dining experience. Their attention to detail and flexible menu options have received outstanding feedback from our employees.",
    author: "Muhm. Abu Bakar",
    role: "Facility Manager",
    company: ""
  },
  {
    quote: "Working with Awa Maju has been seamless. Their team consistently delivers high-quality food services that accommodate our diverse workforce's dietary preferences.",
    author: "Michael Wong",
    role: "HR Director",
    company: ""
  },
  {
    quote: "The quality and variety of food provided by Awa Maju has significantly improved employee satisfaction. Their team is responsive and always ready to accommodate special requests.",
    author: "Lisa Tan",
    role: "Operations Manager",
    company: ""
  },
  {
    quote: "We've partnered with Awa Maju for our executive dining needs for over 5 years. Their professionalism and ability to deliver exceptional service consistently has made them an invaluable partner.",
    author: "David Lim",
    role: "Facility Manager",
    company: ""
  }
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handlePrev = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setActiveIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#123F33] text-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-8">
        <div className="max-w-4xl mb-10 md:mb-12 reveal">
          <p className="text-[#F5B82E] font-semibold mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05]">
            What our clients say
          </h2>
        </div>

        <div className="max-w-5xl reveal">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((t, index) => (
                <figure
                  key={index}
                  className="w-full flex-shrink-0 bg-white/[0.07] border border-white/10 rounded-3xl p-8 md:p-12"
                  aria-hidden={activeIndex !== index}
                >
                  <span className="block font-display text-7xl leading-none text-[#F5B82E] h-10">“</span>
                  <blockquote className="font-display text-2xl md:text-4xl font-semibold leading-snug mt-4">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5B82E] font-display text-lg font-bold text-[#15110E]">
                      {t.author.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.author}</span>
                      <span className="block text-sm text-white/70">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === index ? "w-8 bg-[#F5B82E]" : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View testimonial ${index + 1}`}
                  aria-current={activeIndex === index}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={handlePrev} disabled={isAnimating} aria-label="Previous testimonial">
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={handleNext} disabled={isAnimating} aria-label="Next testimonial">
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
