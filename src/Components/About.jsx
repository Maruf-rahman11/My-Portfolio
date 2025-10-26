import React from "react";
import { motion } from "framer-motion";
import SocialLinks from "./SocialLinks";

const AboutMe = () => {
  return (
    <section id="about" style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }} className=" py-16 px-6 md:px-20">
        
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold text-primary mb-6">About Me</h2>
        <p className="text-lg md:text-xl text-base-content mb-4">
          Hi! I'm <span className="font-semibold">Maruf Rahman Sohan</span>, a passionate
          <span className="text-secondary font-semibold"> Web Developer</span> with a love for building
          interactive and scalable applications. My programming journey began with HTML & CSS, and over
          time, I’ve mastered <span className="text-secondary">JavaScript, React, and the MERN stack</span>.
        </p>

        <p className="text-lg md:text-xl text-base-content mb-4">
          I enjoy creating projects that combine both <span className="font-semibold">design</span> and
          <span className="font-semibold"> functionality</span>. Whether it’s crafting smooth user
          experiences or building robust backends, I love seeing my code come to life.
        </p>

        <p className="text-lg md:text-xl text-base-content mb-6">
          Outside of programming, I am a <span className="font-semibold">fitness enthusiast</span> and
          enjoy <span className="font-semibold">sports</span>. I also love spending time volunteering for
          community events and exploring new creative hobbies like <span className="font-semibold">graphic
          design</span>.
        </p>
      </motion.div>
      <div>
      </div>
    </section>
  );
};

export default AboutMe;
