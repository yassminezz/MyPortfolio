import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import gym1 from "@/assets/img/gm1.png";
import gym2 from "@/assets/img/gm2.png";
import gym3 from "@/assets/img/gm3.png";
import gym4 from "@/assets/img/gm4.png";
import gym5 from "@/assets/img/gm5.png";
import mp1 from "@/assets/img/mp1.jpeg";
import mp2 from "@/assets/img/mp2.jpeg";
import mp3 from "@/assets/img/mp3.jpeg";
import conn from "@/assets/img/conn.jpeg";
import conn2 from "@/assets/img/conn2.jpeg";
import con1 from "@/assets/img/con1.png";
import con2 from "@/assets/img/con2.png";
import con3 from "@/assets/img/con3.png";
import con4 from "@/assets/img/con4.png";
import con5 from "@/assets/img/con5.png";
import mt from "@/assets/img/mt11.jpeg";
import mt1 from "@/assets/img/mt1.jpeg";
import mt2 from "@/assets/img/mt2.jpeg";
import mt3 from "@/assets/img/mt3.jpeg";
import mt4 from "@/assets/img/mt4.jpeg";
import mt5 from "@/assets/img/mt5.jpeg";
import mt6 from "@/assets/img/mt6.jpeg";
import mt7 from "@/assets/img/mt7.jpeg";
import mt8 from "@/assets/img/mt8.jpeg";
import mt9 from "@/assets/img/mt9.jpeg";
import uni1 from "@/assets/img/uni1.jpeg";
import uni2 from "@/assets/img/uni2.jpeg";
import uni3 from "@/assets/img/uni3.jpeg";
import uni4 from "@/assets/img/uni4.jpeg";
import uni5 from "@/assets/img/uni9.jpeg";
import uni6 from "@/assets/img/uni99.jpeg";
import uni7 from "@/assets/img/uni8.jpeg";
import uni8 from "@/assets/img/uni88.jpeg";
import uni9 from "@/assets/img/uni10.jpeg";
import qr from "@/assets/img/QR11.jpeg";
import qr11 from "@/assets/img/QR111.jpeg";
import qr1 from "@/assets/img/qr1.jpeg";
import qr2 from "@/assets/img/qr2.jpeg";
import qr3 from "@/assets/img/qr3.jpeg";
import qr4 from "@/assets/img/qr4.jpeg";

const projects = [
    {
    title: "Medical Tourism Website",
    description: "ASP.NET Core, React, MS SQL Server: Developed a full-stack web app for booking medical tourism packages with user authentication, admin panel, and payment integration.",
    images: [
      mt,
      mt1,
      mt2,
      mt3,
      mt4,
      mt5,
      mt6,
      mt7,
      mt8,
      mt9
    ],
    tags: [".Net Web API", "React", "MS SQL server", "AI Integration"],
  },
     {
    title: "University Management System",
    description: "MVC, C#, MS SQL Server: Created a university management system with role-based access, course management, and student enrollment features.",
    images: [
      uni1,
      uni2,
      uni3,
      uni4,
      uni5,
      uni6,
      uni7,
      uni8,
      uni9
    ],
    tags: ["MVC", "CSS/HTML5", "MS SQL server"],
  },
  {
    
    title: "GYM Website",
    description: "HTML, CSS, JavaScript: Fully responsive website with class scheduling, contact forms, and modern UI.",
    images: [gym1, gym2, gym3, gym4, gym5],
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
  },
    {
    title: "Event QR Code Generator",
    description: "MVC, C#, EXcel Sheet: Developed a QR code generator for event management with saving info in Excel sheets and user-friendly interface.",
    images: [
      qr,
      qr11,
      qr1,
      qr2,
      qr3,
      qr4
    ],
    tags: ["MVC", "C#", "Excel Sheet"],
  },
  {
    title: "Map Routing",
    description: "C#, WinForms, Graph Algorithms: Built a map routing app using modified Dijkstra's algorithm with interactive route visualization.",
    images: [
      mp1,
      mp2,
      mp3,
    ],
    tags: ["C#", "WinForms", "Algorithms", "Dijkstra"],
  },
  {
    title: "Admin Control Panels",
    description: "A sleek, responsive dashboard for managing users, monitoring data, and controlling system settings efficiently. Features interactive tables and real-time updates.",
    images: [
      conn,
      conn2,
      con1,
      con2,
      con3,
      con4,
      con5,
    ],
    tags: ["Dashboard", "Admin", "Real-time", "Responsive"],
  },
  
];

const ProjectCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative group">
      <div className="overflow-hidden rounded-xl aspect-video">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt="Project screenshot"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? "bg-primary w-6" : "bg-foreground/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className={`grid lg:grid-cols-2 gap-8 p-6 md:p-8 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <ProjectCarousel images={project.images} />
                </div>

                <div className={`flex flex-col justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
