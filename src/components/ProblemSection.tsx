import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

const problems = [
  "You're stuck on the road.",
  "You don't know who to call.",
  "You start asking around or searching online.",
  "You're not sure who to trust.",
  "You wait too long… or end up overpaying.",
];

const ProblemSection = () => (
  <section className="py-20 md:py-28 bg-muted/50">
    <div className="container mx-auto px-4 flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex-1 w-full text-center lg:text-left"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-destructive/10 mb-6 mx-auto lg:mx-0">
          <AlertTriangle className="w-7 h-7 text-destructive" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 lg:max-w-xl lg:mx-0 mx-auto">
          Car breakdowns don't wait for the right moment.
        </h2>
        <div className="space-y-3 mt-10">
          {problems.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-lg text-muted-foreground"
            >
              {p}
            </motion.p>
          ))}
        </div>
        <p className="text-lg text-foreground font-medium mt-8 lg:max-w-xl lg:mx-0 mx-auto">
          And the whole time, you're just trying to get back on the road.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 w-full max-w-lg lg:max-w-none mx-auto"
      >
        <img
          src="/problem-illustration.png"
          alt="Problem Illustration"
          className="w-full h-auto object-contain drop-shadow-xl rounded-2xl"
        />
      </motion.div>
    </div>
  </section>
);

export default ProblemSection;
