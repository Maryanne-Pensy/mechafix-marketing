import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Sparkles, Zap, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const perks = [
  { icon: Sparkles, text: "Priority access when we launch" },
  { icon: Zap, text: "Faster help when you need it most" },
  { icon: Star, text: "Early access to new features and updates" },
];

const WaitlistSection = () => {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || !email.trim()) {
      toast({ title: "Phone number and email are required", variant: "destructive" });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbx-yZbFqYiMm_FO0AmwsqmmTFddw5Vo5wbSIhOoXr9_7Pk5YePoKaA4zSpX1T8St0Tt/exec", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          issue: issue.trim()
        }),
      });
      
      const result = await response.json();
      
      if (result.status === "error" && result.message === "already_exists") {
        toast({ title: "Already on the list! 🙌", description: "This phone number or email is already registered.", variant: "destructive" });
        return;
      }
      
      setSubmitted(true);
      toast({ title: "You're on the list! 🎉", description: "We'll reach out when MechaFix launches." });
    } catch (error) {
      toast({ title: "Oops!", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Join the MechaFix waitlist today
            </h2>
            <div className="space-y-3 mt-6">
              {perks.map((p, i) => (
                <div key={i} className="flex items-center justify-center gap-3 text-muted-foreground">
                  <p.icon className="w-5 h-5 text-primary shrink-0" />
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-accent rounded-2xl p-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">You're on the list!</h3>
              <p className="text-muted-foreground">We'll notify you as soon as MechaFix launches in Nairobi.</p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-8 border shadow-lg space-y-4"
            >
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Name <span className="text-muted-foreground">(optional)</span></label>
                <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone number <span className="text-destructive">*</span></label>
                <Input placeholder="+254 7XX XXX XXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email <span className="text-destructive">*</span></label>
                <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">What car issue do you usually face? <span className="text-muted-foreground">(optional)</span></label>
                <Input placeholder="e.g. Flat tyre, engine trouble..." value={issue} onChange={(e) => setIssue(e.target.value)} />
              </div>
              <Button variant="hero" size="lg" className="w-full h-13 text-base mt-2" type="submit" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Get Priority Access Now"}
              </Button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
