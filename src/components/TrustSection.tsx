import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const TrustSection = () => (
  <section className="py-20 md:py-28 bg-muted/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent mb-6">
          <Shield className="w-7 h-7 text-accent-foreground" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Launching soon in Nairobi.
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          We're building MechaFix with early users who want faster, more reliable roadside help.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          If you've ever been stuck and didn't know who to call… <span className="text-foreground font-medium">this is for you.</span>
        </p>
        <p className="text-primary font-semibold text-lg">
          Spots for early access are limited.
        </p>
      </motion.div>
    </div>
  </section>
);

export default TrustSection;
