
import { useEffect } from "react";
import FeatureCard from "../ui/FeatureCard";
import { BadgeCheck, Medal, Clock, Sparkles, Heart, Leaf } from "lucide-react";

const WhyUs = () => {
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

  return (
    <section id="why-us" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-8">
        <div className="max-w-4xl mb-14 reveal">
          <p className="text-primary font-semibold mb-4">Why Awa Maju</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05]">
            Why Penang's multinationals <span className="turmeric-underline">keep us</span> on the contract.
          </h2>
          <p className="text-lg text-muted-foreground mt-6 max-w-2xl">
            Awa Maju Jaya (M) Sdn Bhd has served leading companies in Penang for over a decade. Here is what they get from us.
          </p>
        </div>

        <div className="rounded-3xl bg-secondary p-4 md:p-8 reveal">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<BadgeCheck className="w-5 h-5" />}
              title="Quality Assurance"
              description="Rigorous quality control processes ensuring the highest standards of food preparation, safety, and hygiene."
              delay={100}
            />
            <FeatureCard
              icon={<Medal className="w-5 h-5" />}
              title="Industry Experience"
              description="Over a decade of experience serving multinational companies across various industries in Penang."
              delay={200}
            />
            <FeatureCard
              icon={<Clock className="w-5 h-5" />}
              title="Reliability"
              description="Consistent, punctual service delivery you can depend on, day after day, year after year."
              delay={300}
            />
            <FeatureCard
              icon={<Sparkles className="w-5 h-5" />}
              title="Menu Innovation"
              description="Regularly updated menus featuring both local and international cuisines to provide variety and excitement."
              delay={400}
            />
            <FeatureCard
              icon={<Heart className="w-5 h-5" />}
              title="Client-Centric Approach"
              description="Tailored solutions designed specifically for your organization's unique needs and preferences."
              delay={500}
            />
            <FeatureCard
              icon={<Leaf className="w-5 h-5" />}
              title="Sustainability Focus"
              description="Commitment to sustainable practices, local sourcing, and reducing environmental impact."
              delay={600}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12 rounded-3xl border border-border px-8 py-6 reveal">
          <p className="font-display text-xl font-bold md:max-w-[14rem] leading-snug">Trusted by leading companies in Penang</p>
          <div className="flex flex-1 flex-wrap items-center justify-start md:justify-end gap-x-14 gap-y-6">
            <img
              src="https://amcham.com.my/wp-content/uploads/640px-Flex_logo_2015.svg_.png"
              alt="Flex"
              className="h-10 w-auto"
            />
            <img
              src="/lovable-uploads/uct_logo.png"
              alt="UCT"
              className="h-10 w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
