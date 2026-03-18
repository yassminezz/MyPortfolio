import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-10">
          {/* ===== DEPI ===== */}
          <ExperienceCard
            title="Digital Egypt Pioneers Initiative (DEPI)"
            date="Jul 2025 - Jan 2026"
            location="Ministry of Communications and IT"
            description="Enrolled in the Full Stack .NET Development track, working on structured assignments and real-world projects covering frontend, backend, and database development."
            tags={["Full Stack", ".NET", "Frontend", "Backend", "Database"]}
          />

          {/* ===== ITI Internship ===== */}
          <ExperienceCard
            title=".NET Development Intern (MVC)"
            date="Oct 2025"
            location="Information Technology Institute (ITI), Cairo"
            description="Completed a 1-month intensive full-stack .NET training. Gained hands-on experience with C#, ASP.NET Core MVC, and SQL Server while building small projects integrating frontend and backend components."
            tags={["C#", "ASP.NET Core MVC", "SQL Server", "Full Stack"]}
          />

          {/* ===== Ejada Internship ===== */}
          <ExperienceCard
            title="Data Engineer Intern"
            date="Jul 2025 - Aug 2025"
            location="Ejada, Almazah – Heliopolis"
            description="Collaborated with the Data Management team on ETL workflows, SQL query optimization, and data cleansing. Supported enterprise data warehousing initiatives and gained exposure to large-scale data architecture."
            tags={["ETL", "SQL", "Data Warehousing", "Data Engineering"]}
          />
        </div>
      </div>
    </section>
  );
};

/* ===== Reusable Card Component ===== */
const ExperienceCard = ({ title, date, location, description, tags }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="glass-card rounded-2xl p-8 md:p-12 relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
    <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

    <div className="relative z-10">
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
          <Briefcase className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2">
            {title}
          </h3>
          <div className="flex flex-wrap gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-secondary/30 rounded-xl p-6">
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);
