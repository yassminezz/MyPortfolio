import { motion } from "framer-motion";
import { Code, Network, Database, Smartphone, Wrench, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Full Stack Development",
    description: "End-to-end web application development using C#, ASP.NET Core, SQL Server, HTML, CSS, and JavaScript.",
  },
  {
    icon: Network,
    title: "API Development",
    description: "Creating secure RESTful APIs and connecting third-party services for seamless integration.",
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Designing efficient structures, writing optimized queries, and ensuring data integrity.",
  },
  {
    icon: Smartphone,
    title: "Responsive UI",
    description: "Building clean, mobile-friendly designs with focus on usability and user experience.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Providing updates, bug fixes, and ongoing technical support for your applications.",
  },
  {
    icon: Lightbulb,
    title: "Custom Solutions",
    description: "Tailoring applications to specific business goals with clear communication at every stage.",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            <span className="gradient-text">Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card rounded-2xl p-8 text-center group cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 mx-auto mb-6 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
              >
                <service.icon className="w-8 h-8 text-primary" />
              </motion.div>
              
              <h3 className="text-xl font-serif font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
