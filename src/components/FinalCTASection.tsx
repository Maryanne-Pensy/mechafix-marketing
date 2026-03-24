import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FinalCTASection = () => (
  <section className="py-20 md:py-28 bg-foreground relative overflow-hidden">
    {/* Accent glow */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/20 rounded-full blur-3xl" />
    <div className="container mx-auto px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
          Next time your car breaks down…
        </h2>
        <p className="text-lg text-background/70 mb-2">
          You won't have to search, guess, or wait.
        </p>
        <p className="text-lg text-background/70 mb-10">
          You'll already know exactly what to do.
        </p>
        <Button variant="hero" size="lg" className="h-14 px-10 text-lg" asChild>
          <a href="#waitlist">
            Join Now <ArrowRight className="w-5 h-5 ml-1" />
          </a>
        </Button>
        <p className="text-background/50 text-sm mt-4">Skip the stress when it matters most.</p>
      </motion.div>
    </div>
  </section>
);

export default FinalCTASection;
