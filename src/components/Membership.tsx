import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: 29,
    icon: Zap,
    description: "Perfect for getting started on your fitness journey",
    badge: null,
    features: [
      "Access to gym floor",
      "Basic equipment usage",
      "Locker room access",
      "Mobile app access",
      "Community support",
    ],
    limitations: [
      "Limited class access",
      "No personal training",
    ]
  },
  {
    name: "Pro",
    price: 59,
    icon: Star,
    description: "Most popular choice for serious fitness enthusiasts",
    badge: "Most Popular",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Guest passes (2/month)",
      "Priority booking",
      "Nutrition consultations",
      "Recovery room access",
      "Advanced fitness tracking",
    ],
    limitations: []
  },
  {
    name: "Elite",
    price: 99,
    icon: Crown,
    description: "Ultimate experience with premium services",
    badge: "Premium",
    features: [
      "Everything in Pro",
      "Personal training sessions (4/month)",
      "VIP amenities",
      "24/7 facility access",
      "Massage therapy credits",
      "Exclusive member events",
      "Custom meal planning",
      "Concierge services",
    ],
    limitations: []
  }
];

export function Membership() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Membership Plans
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan that fits your lifestyle and fitness goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative h-full"
            >
              <Card className={`h-full glass border-border/50 relative overflow-hidden transition-all duration-300 ${
                plan.badge === "Most Popular" 
                  ? "ring-2 ring-primary shadow-glow-primary/30" 
                  : "hover:shadow-glow-primary/20"
              }`}>
                {plan.badge && (
                  <motion.div
                    className="absolute top-0 right-0"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Badge 
                      variant="secondary" 
                      className="rounded-tl-none rounded-br-none bg-gradient-secondary text-secondary-foreground"
                    >
                      {plan.badge}
                    </Badge>
                  </motion.div>
                )}

                <CardHeader className="text-center pb-2">
                  <motion.div
                    className={`w-16 h-16 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                      plan.badge === "Most Popular"
                        ? "bg-gradient-primary shadow-glow-primary"
                        : "bg-gradient-card"
                    }`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <plan.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {plan.description}
                  </CardDescription>
                  
                  <motion.div 
                    className="mt-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-4xl font-bold text-primary">
                      ${plan.price}
                      <span className="text-lg text-muted-foreground font-normal">/month</span>
                    </div>
                  </motion.div>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Check className="w-4 h-4 text-secondary mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                    {plan.limitations.map((limitation, idx) => (
                      <motion.li
                        key={`limitation-${idx}`}
                        className="flex items-center text-sm text-muted-foreground/60"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + (plan.features.length + idx) * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-4 h-4 mr-3 flex-shrink-0 flex items-center justify-center">
                          <div className="w-1 h-1 bg-muted-foreground/60 rounded-full" />
                        </div>
                        <span className="line-through">{limitation}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Button 
                      variant={plan.badge === "Most Popular" ? "hero" : "outline"} 
                      className="w-full"
                      size="lg"
                    >
                      {plan.badge === "Most Popular" ? "Get Started" : "Choose Plan"}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>

              {/* Background decoration for popular plan */}
              {plan.badge === "Most Popular" && (
                <motion.div
                  className="absolute -inset-1 bg-gradient-primary rounded-lg blur opacity-20 -z-10"
                  animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16 glass rounded-2xl p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Start Your Free Trial</h3>
          <p className="text-muted-foreground mb-6">
            Try any membership plan for 7 days absolutely free. No commitment required.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="hero" size="xl">
              Start Free Trial
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}