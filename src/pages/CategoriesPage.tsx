import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Home,
  UtensilsCrossed,
  Car,
  CalendarDays,
  Briefcase,
  ShoppingBag,
  Heart,
  Cpu,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

const categories = [
  { id: "businesses", icon: Building2, name: "Businesses & Brands", desc: "Get your brand in front of thousands of local and national customers." },
  { id: "property", icon: Home, name: "Property (Houses / Apartments / Commercial)", desc: "Sell faster with a professional short-form video tour of your property." },
  { id: "restaurants", icon: UtensilsCrossed, name: "Restaurants & Food", desc: "Showcase your menu, atmosphere, and deals to hungry local audiences." },
  { id: "cars", icon: Car, name: "Cars & Vehicles", desc: "Reach serious buyers with a dynamic video walkthrough of your vehicle." },
  { id: "events", icon: CalendarDays, name: "Events & Experiences", desc: "Sell more tickets and build hype for your upcoming event." },
  { id: "services", icon: Briefcase, name: "Services & Freelancers", desc: "Promote your skills and services to clients actively searching online." },
  { id: "fashion", icon: ShoppingBag, name: "Fashion & Retail", desc: "Put your products in front of style-conscious shoppers on every platform." },
  { id: "health", icon: Heart, name: "Health & Wellness", desc: "Reach people who are actively investing in their wellbeing." },
  { id: "tech", icon: Cpu, name: "Tech & Gadgets", desc: "Showcase your product to an engaged, tech-savvy audience." },
  { id: "education", icon: GraduationCap, name: "Education & Coaching", desc: "Grow your student base with compelling promotional content." },
];

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 text-center">
        <div className="container px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-heading font-extrabold mb-4"
          >
            What Can We <span className="text-gradient-orange">Promote?</span>
          </motion.h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            From local restaurants to luxury properties — if you want it seen, we'll promote it.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-gradient-card p-8 flex flex-col"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5">
                  <cat.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">{cat.name}</h3>
                <p className="text-muted-foreground font-body mb-6 flex-1">{cat.desc}</p>
                <Button variant="hero" size="sm" className="self-start" asChild>
                  <Link to={`/submit?category=${cat.id}`}>
                    List in this category <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Not Sure Banner */}
      <section className="py-12">
        <div className="container px-4">
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="text-2xl font-heading font-bold mb-2">Not sure which category fits you?</h3>
            <p className="text-muted-foreground font-body mb-6">
              Contact us and we'll help you find the right fit.
            </p>
            <Button variant="hero" asChild>
              <a href="mailto:hello@promoteme.co.uk">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoriesPage;
