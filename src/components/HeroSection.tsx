import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

const HeroSection = () => (
  <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
    {/* Subtle gradient blob */}
    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
    
    <div className="container mx-auto px-4 relative flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex-1 text-center lg:text-left"
      >
        <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-8">
          <MapPin className="w-4 h-4" />
          Launching soon in Nairobi
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6 tracking-tight">
          Car breakdown? Get a nearby mechanic to your location{" "}
          <span className="text-primary">in minutes.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground w-full lg:max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
          Tap once and get matched with a nearby mechanic fast.
          No calls. No stress. Pay easily with M-Pesa.
        </p>

        <Button variant="hero" size="lg" className="h-14 px-10 text-lg" asChild>
          <a href="#waitlist">Get Priority Access</a>
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-1 w-full max-w-lg lg:max-w-none mx-auto"
      >
        <img
          src="/hero-illustration.png"
          alt="MechaFix Hero"
          className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
        />
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
