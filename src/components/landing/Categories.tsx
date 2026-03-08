import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CATEGORIES } from "@/lib/constants";

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-gradient-hero">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            What do you want to <span className="text-gradient-orange">promote</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Choose your category to get started.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/submit?category=${cat.id}`}
                className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 card-glow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-heading font-semibold text-center leading-tight">
                  {cat.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
