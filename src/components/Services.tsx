import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Heart, Zap, Target, Trophy } from "lucide-react";

const services = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Build muscle and increase strength with our comprehensive weight training programs and state-of-the-art equipment.",
    features: ["Free Weights", "Olympic Platforms", "Resistance Machines"]
  },
  {
    icon: Heart,
    title: "Cardio Workouts",
    description: "Boost your cardiovascular health with our varied cardio programs designed for all fitness levels.",
    features: ["HIIT Classes", "Endurance Training", "Heart Rate Monitoring"]
  },
  {
    icon: Users,
    title: "Group Classes",
    description: "Join our energetic group fitness classes and train alongside like-minded individuals in a motivating environment.",
    features: ["Yoga & Pilates", "Spin Classes", "Dance Fitness"]
  },
  {
    icon: Target,
    title: "Personal Training",
    description: "Get personalized attention with our certified personal trainers who will design a custom program just for you.",
    features: ["1-on-1 Sessions", "Custom Programs", "Progress Tracking"]
  },
  {
    icon: Zap,
    title: "Functional Fitness",
    description: "Improve your daily movement patterns with functional training that enhances real-world strength and mobility.",
    features: ["Movement Patterns", "Mobility Work", "Core Stability"]
  },
  {
    icon: Trophy,
    title: "Athletic Performance",
    description: "Take your athletic performance to the next level with sport-specific training and advanced conditioning programs.",
    features: ["Sport-Specific", "Performance Testing", "Recovery Protocols"]
  }
];

export function Services() {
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
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our comprehensive range of fitness services designed to help you achieve your goals
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="h-full"
            >
              <Card className="h-full glass border-border/50 group hover:shadow-glow-primary/30 transition-all duration-300">
                <CardHeader>
                  <motion.div
                    className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow-primary"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:border-primary group-hover:text-primary transition-colors">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button variant="hero" size="xl">
            View All Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}