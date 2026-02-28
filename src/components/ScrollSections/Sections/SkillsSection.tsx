import { motion } from "framer-motion";
import Section from "./Section";

const skills = [
  {
    title: "Three.js / React Three Fiber",
    level: 60,
  },
  {
    title: "React / Nextjs / Remix",
    level: 80,
  },
  {
    title: "Tailwind CSS",
    level: 90,
  },
  {
    title: "Node.js / Express",
    level: 70,
  },
  {
    title: "Python / Flask",
    level: 60,
  },
  {
    title: "PostgreSQL",
    level: 70,
  },
  {
    title: "MongoDB",
    level: 60,
  },
];

const languages = [
  {
    title: "English",
    level: 80,
  },
  {
    title: "Italian",
    level: 100,
  },
  {
    title: "Spanish",
    level: 70,
  },
];

const SkillSection = () => {
  return (
    <Section>
      <motion.div whileInView={"visible"}>
        <h1 className="text-6xl font-extrabold leading-snug">Skills</h1>
        <div className="mt-8 space-y-4">
          {skills.map((skill, index) => (
            <div className="w-64" key={index}>
              <motion.h3
                className="text-xl font-bold text-gray-800"
                initial={{ opacity: 0 }}
                variants={{
                  visible: {
                    opacity: 1,
                    transition: { duration: 1, delay: index * 0.2 },
                  },
                }}
              >
                {skill.title}
              </motion.h3>
              <motion.div
                className="h-2 w-full bg-gray-200 rounded-full mt-2"
                initial={{ scaleX: 0, originX: 0 }}
                variants={{
                  visible: {
                    scaleX: 1,
                    transition: { duration: 1, delay: 1 + index * 0.2 },
                  },
                }}
              >
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </motion.div>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-5xl font-bold mt-10">Languages</h2>
          <div className="mt-8 space-y-4">
            {languages.map((language, index) => (
              <div className="w-64" key={index}>
                <motion.h3
                  className="text-xl font-bold text-gray-800"
                  initial={{ opacity: 0 }}
                  variants={{
                    visible: {
                      opacity: 1,
                      transition: { duration: 1, delay: 2 + index * 0.2 },
                    },
                  }}
                >
                  {language.title}
                </motion.h3>
                <motion.div
                  className="h-2 w-full bg-gray-200 rounded-full mt-2"
                  initial={{ originX: 0, scaleX: 0 }}
                  variants={{
                    visible: {
                      scaleX: 1,
                      transition: { duration: 1, delay: 2 + index * 0.2 },
                    },
                  }}
                >
                  <div
                    className="h-full bg-blue-600 rounded-full"
                    style={{ width: `${language.level}%` }}
                  ></div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
};

export default SkillSection;