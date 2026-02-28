import { motion } from "framer-motion";
import Section from "./Section";

const AboutSection = () => {
  return (
    <Section>
      <h1 className="text-6xl font-extrabold leading-snug">
        Hi, I'm
        <br />
        <motion.span
          initial={{ opacity: 0, y: 25 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 1, delay: 1.5 },
          }}
          className="bg-white px-1 italic"
        >
          Ilenia Carboni
        </motion.span>
      </h1>
    </Section>
  );
};

export default AboutSection;