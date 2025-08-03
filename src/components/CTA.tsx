
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567"
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@apexmotion.com",
    href: "mailto:hello@apexmotion.com"
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "123 Fitness Street, City, State 12345",
    href: "#"
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Sun: 5AM - 11PM",
    href: "#"
  }
];

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary/10 rounded-full blur-xl opacity-40" />
        <div className="absolute bottom-20 right-20 w-52 h-52 bg-secondary/10 rounded-full blur-xl opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main CTA Section */}
        <div className="text-center mb-20">
          <div className="glass rounded-3xl p-12 lg:p-20 relative overflow-hidden hover-scale">
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Ready to Transform?
              </h2>
              
              <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto">
                Join thousands of members who have already transformed their lives at Apex Motion. 
                Your fitness journey starts with a single step.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                <div>
                  <Button variant="hero" size="xl" className="group hover-scale">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
                
                <div>
                  <Button variant="glass" size="xl" className="hover-scale">
                    Schedule a Tour
                  </Button>
                </div>
              </div>

              {/* Special Offer */}
              <div className="inline-flex items-center glass rounded-full px-6 py-3 text-sm font-medium hover-scale">
                <span className="w-2 h-2 bg-secondary rounded-full mr-3 animate-pulse" />
                Limited Time: 50% off first month for new members
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div key={index}>
              <Card className="glass hover:shadow-glow-primary/20 transition-all duration-300 h-full hover-scale">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 hover-scale">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{info.label}</h3>
                  {info.href.startsWith('#') ? (
                    <p className="text-muted-foreground text-sm">{info.value}</p>
                  ) : (
                    <a
                      href={info.href}
                      className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200 story-link"
                    >
                      {info.value}
                    </a>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-20 pt-8 border-t border-border/20">
          <p className="text-muted-foreground">
            © 2024 Apex Motion Gym. All rights reserved. | Built with 💪 for fitness enthusiasts
          </p>
        </div>
      </div>
    </section>
  );
}