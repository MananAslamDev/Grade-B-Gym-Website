import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Membership } from "@/components/Membership";
import { CTA } from "@/components/CTA";

const Index = () => {
  return (
    <AnimatePresence>
      <motion.div
        className="min-h-screen bg-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navigation />
        
        <main>
          <section id="home">
            <Hero />
          </section>
          
          <section id="about">
            <About />
          </section>
          
          <section id="services">
            <Services />
          </section>
          
          <section id="membership">
            <Membership />
          </section>
          
          <section id="contact">
            <CTA />
          </section>
        </main>
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;
