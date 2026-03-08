import { motion } from "framer-motion";
import { ClipboardList, Video, Megaphone } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Submit your listing",
    description: "Choose your category, pick a package, and fill in your details.",
  },
  {
    icon: Video,
    title: "We film & create",
    description: "Our team creates professional short-form video content for your listing.",
  },
  {
    icon: Megaphone,
    title: "We post & you get seen",
    description: "Your content goes live across social media platforms for maximum reach.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            How it <span className="text-gradient-orange">works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Three simple steps to getting your listing promoted across social media.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
                <step.icon className="w-8 h-8" />
              </div>
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-orange flex items-center justify-center text-primary-foreground font-heading font-bold text-sm -mt-3 -ml-12">
                {i + 1}
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground font-body">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
