import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/yasso.jpg";
const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/yasmine-ramadan", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/yassminezz", label: "GitHub" },
  { icon: Mail, href: "mailto:yassminramadan111@gmail.com", label: "Email" },
];

export const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20" style={{ background: "var(--gradient-hero)" }}>
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-4"
            >
              Hello! It's <span className="text-primary font-semibold">Yasmine</span> 👋
            </motion.h2>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
            >
              A Full Stack .NET{" "}
              <span className="gradient-text">Web Developer</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
            >
              From creating my first small .NET application to developing complete full-stack solutions, 
              I've built a passion for turning ideas into functional, user-friendly products. Skilled in 
              C#, ASP.NET Core, SQL Server, HTML, CSS, and JavaScript, I build applications that don't 
              just work today—they're engineered to handle tomorrow's growth without compromise. I focus 
              not only on writing clean, scalable code but also on understanding client needs and delivering 
              solutions that fit their goals and budget.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 mb-8"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all glow-effect"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:opacity-90 glow-effect"
              >
                <a href="https://drive.usercontent.google.com/u/0/uc?id=191jS9-WW7szdoOR_gLi1egE8Zp9AKQOH&export=download" download>
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
<img
  src={profilePhoto}
  alt="Yasmine Mohamed Ramadan"
  className="w-48 h-96 md:w-56 md:h-[28rem] lg:w-64 lg:h-[32rem] rounded-full object-cover shadow-2xl"
/>


              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
