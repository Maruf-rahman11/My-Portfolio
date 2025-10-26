
import { motion } from "motion/react";

const Skills = () => {
  const frontend = [
    "React.js",
    "Next.js",
    "Context API",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Axios",
    "Performance Optimization",
  ];

  const backend = [
    "Node.js",
    "Express.js",
    "MongoDB (CRUD)",
    "Firebase",
  ];

  return (
    <section id="skills" className="py-20 w-10/12 mx-auto rounded-2xl  border-amber-50 border-2">
      <div className="max-w-5xl mx-auto text-center px-4">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false  }}
          className="text-4xl font-bold mb-10 text-emerald-50"
        >
          My Skills
        </motion.h2>

        {/* Frontend Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false  }}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold mb-6 text-secondary">Frontend</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {frontend.map((skill, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.1 }}
                className="badge bg-emerald-50 text-[#111111] p-4 rounded-lg shadow-md cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Backend Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false  }}
        >
          <h3 className="text-2xl font-semibold mb-6 text-secondary">Backend</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {backend.map((skill, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.1 }}
                className="badge bg-emerald-50 text-[#111111] p-4 rounded-lg shadow-md cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
