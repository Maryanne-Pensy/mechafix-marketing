import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Tap to request help", desc: "Open MechaFix and describe your issue." },
  { num: "02", title: "Get matched with a nearby mechanic", desc: "We find the closest available mechanic for you." },
  { num: "03", title: "Get back on the road fast", desc: "Your mechanic arrives, fixes the issue, and you're on your way." },
];

const HowItWorksSection = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16"
      >
        How It Works
      </motion.h2>
      <div className="max-w-3xl mx-auto space-y-0">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="flex items-start gap-6 relative pb-12 last:pb-0"
          >
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="absolute left-6 top-14 w-px h-full bg-border" />
            )}
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="text-primary-foreground font-display font-bold text-sm">{s.num}</span>
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-1">{s.title}</h3>
              <p className="text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
