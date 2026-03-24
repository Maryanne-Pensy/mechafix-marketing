import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const SolutionSection = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex-1 w-full text-center lg:text-left"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent mb-6 mx-auto lg:mx-0">
          <Zap className="w-7 h-7 text-accent-foreground" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 lg:max-w-xl lg:mx-0 mx-auto">
          There's now a faster way to get help.
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-2 lg:max-w-xl lg:mx-0 mx-auto">
          With <span className="text-primary font-semibold">MechaFix</span>, you don't need to call anyone or guess.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8 lg:max-w-xl lg:mx-0 mx-auto">
          Just tap once and get matched with a nearby mechanic in minutes.
        </p>
        <div className="flex items-center justify-center lg:justify-start gap-6 text-foreground font-display font-semibold text-lg">
          <span>Simple.</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>Fast.</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>Reliable.</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 w-full max-w-lg lg:max-w-none mx-auto"
      >
        <img
          src="/solution-illustration.png"
          alt="Solution Illustration"
          className="w-full h-auto object-contain drop-shadow-xl rounded-2xl"
        />
      </motion.div>
    </div>
  </section>
);

export default SolutionSection;
