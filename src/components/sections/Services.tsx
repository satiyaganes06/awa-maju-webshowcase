import { useEffect } from "react";
import { ChefHat, Coffee, Utensils, UtensilsCrossed, Salad, Users } from "lucide-react";

const tiles = [
  { icon: Utensils, title: "Corporate cafeteria management", text: "Full-service cafeteria operations with nutritious, varied meals for your people every day.", cls: "lg:col-span-2 lg:row-span-2 bg-[#15110E] text-white", big: true },
  { icon: ChefHat, title: "Executive dining", text: "Premium catering for board meetings, client visits and special corporate events.", cls: "bg-primary text-white" },
  { icon: Coffee, title: "Coffee corners & snack bars", text: "Refreshment stations with quality drinks and healthy snacks across your site.", cls: "bg-secondary" },
  { icon: UtensilsCrossed, title: "Event catering", text: "Celebrations, product launches and team-building days, catered to your brief.", cls: "bg-[#F5B82E] text-[#15110E]" },
  { icon: Salad, title: "Meal planning & nutrition", text: "Balanced meal programmes designed by nutritionists to support health and productivity.", cls: "bg-secondary" },
  { icon: Users, title: "Food service consulting", text: "Practical advice to make your food operations more efficient and better liked.", cls: "bg-[#123F33] text-white lg:col-span-2" },
];

const Services = () => {
  useEffect(() => {
    const els = document.querySelectorAll("#services .reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("active")),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-8">
        <div className="max-w-4xl mb-14 reveal">
          <p className="text-primary font-semibold mb-4">What we do</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05]">
            Everything your site needs to <span className="turmeric-underline">eat well</span>, run by one team.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(220px,auto)] gap-4">
          {tiles.map((t, i) => (
            <article
              key={t.title}
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`reveal group relative rounded-3xl p-7 md:p-8 flex flex-col justify-between overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-shadow ${t.cls}`}
            >
              <t.icon className={`${t.big ? "w-12 h-12 text-[#F5B82E]" : "w-8 h-8"} mb-8`} strokeWidth={1.5} />
              <div>
                <h3 className={`font-display font-bold leading-tight mb-2 ${t.big ? "text-3xl md:text-4xl" : "text-xl"}`}>{t.title}</h3>
                <p className={`${t.big ? "text-lg max-w-md" : "text-sm"} opacity-80`}>{t.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
