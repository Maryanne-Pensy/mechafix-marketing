import { motion } from "framer-motion";
import { Clock, Users, MapPin, Smartphone } from "lucide-react";

const features = [
  { icon: Clock, title: "Request help in seconds", description: "Open the app, tap once, and your request is live." },
  { icon: Users, title: "Get matched instantly", description: "We connect you with a nearby verified mechanic." },
  { icon: MapPin, title: "Track their arrival", description: "See exactly when help reaches your location." },
  { icon: Smartphone, title: "Pay with M-Pesa", description: "Pay safely and easily — no cash needed." },
];

const FeaturesSection = () => (
  <section className="py-20 md:py-28 bg-muted/50">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">What You Get</h2>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-2xl p-6 border shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
              <f.icon className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
