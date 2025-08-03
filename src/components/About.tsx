
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Award, Clock, MapPin } from "lucide-react";
import trainersImage from "@/assets/trainers-section.jpg";

const achievements = [
  { icon: Award, number: "15+", label: "Years of Excellence" },
  { icon: CheckCircle, number: "10K+", label: "Success Stories" },
  { icon: Clock, number: "24/7", label: "Facility Access" },
  { icon: MapPin, number: "5", label: "Locations" },
];

const features = [
  "State-of-the-art equipment and facilities",
  "Certified personal trainers and nutritionists",
  "Flexible membership plans and pricing",
  "Community-focused environment",
  "Advanced fitness tracking technology",
  "Recovery and wellness services",
];

export function About() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Apex Motion
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We're more than just a gym – we're a community dedicated to transforming lives through fitness. 
              Our mission is to provide an inclusive, motivating environment where everyone can achieve their 
              personal best, regardless of their starting point.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div>
              <Button variant="hero" size="xl" className="mb-8">
                Join Our Community
              </Button>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index}>
                  <Card className="glass text-center p-4 hover:shadow-glow-primary/20 transition-all duration-300 hover-scale">
                    <CardContent className="p-0">
                      <achievement.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-primary mb-1">{achievement.number}</div>
                      <div className="text-sm text-muted-foreground">{achievement.label}</div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover-scale">
              <img 
                src={trainersImage} 
                alt="Professional trainers and modern gym equipment" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              
              {/* Floating elements */}
              <div className="absolute top-8 right-8 glass rounded-lg p-4 hover-scale">
                <div className="text-primary font-bold text-xl">98%</div>
                <div className="text-xs text-muted-foreground">Member Satisfaction</div>
              </div>

              <div className="absolute bottom-8 left-8 glass rounded-lg p-4 hover-scale">
                <div className="text-secondary font-bold text-xl">50+</div>
                <div className="text-xs text-muted-foreground">Expert Trainers</div>
              </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl opacity-40" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/10 rounded-full blur-xl opacity-30" />
          </div>
        </div>
      </div>
    </section>
  );
}