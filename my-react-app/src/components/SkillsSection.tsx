import { motion } from "framer-motion";
import { Code, Server, Brain, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["HTML", "HTML5", "JavaScript", "jQuery", "CSS3", "Bootstrap"],
    // Sapphire / Sky Blue
    color: "from-sky-500/20 to-blue-600/20 border-sky-500/20",
    iconColor: "text-sky-400",
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["ASP.NET Core", "MVC", "LINQ", "Web API", "SQL Server"],
    // Amethyst / Violet
    color: "from-violet-500/20 to-purple-600/20 border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    title: "AI",
    icon: Brain,
    skills: ["Machine Learning", "NLP", "Pandas & NumPy", "Computer Vision"],
    // Emerald / Teal
    color: "from-emerald-500/20 to-teal-600/20 border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
  {
    title: "Languages",
    icon: Terminal,
    skills: ["C#", "C++", "Java", "JavaScript", "TypeScript", "Python", "SQL"],
    // Ruby / Rose (or you can keep this Gold to match your theme)
    color: "from-rose-500/20 to-red-600/20 border-rose-500/20",
    iconColor: "text-rose-400",
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
             {/* Uses your Champagne Gold Gradient */}
            <span className="gradient-text">Technical Proficiency</span>
          </h2>
          <div className="h-1 w-24 bg-primary/30 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl overflow-hidden group border border-white/5"
            >
              {/* Header with Tinted Glass Effect */}
              <div className={`bg-gradient-to-r ${category.color} p-4 border-b`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-black/20 ${category.iconColor}`}>
                    <category.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-semibold text-foreground tracking-wide">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Skills List */}
              <div className="p-6">
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors text-sm font-medium"
                    >
                      {/* Bullet point matches the category icon color */}
                      <span className={`w-1.5 h-1.5 rounded-full ${category.iconColor.replace('text-', 'bg-')}`} />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};