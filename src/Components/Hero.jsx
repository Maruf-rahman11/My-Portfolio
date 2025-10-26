import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "motion/react";
import { div } from "motion/react-client";
import { BsTelephone } from "react-icons/bs";


const Hero = () => {
  return (
    <div>  <motion.section 
    initial={{ opacity: 0, x: -50 }}  // start invisible and 50px left
      whileInView={{ opacity: 1, x: 0 }} // animate to visible
      viewport={{ once: false, amount: 0.3 }} // triggers when 30% of the div is in view
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-white py-15 lg:flex flex lg:flex-row flex-col-reverse overflow-hidden text-lg w-10/12 mx-auto" id="home" > 
      
      <div className="lg:w-[60%]  pl-3">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
     I’m <span className="text-primary">Maruf Rahman Sohan</span>
      </h1>
      <p className="text-lg md:text-xl mb-6">
        Web Developer | MERN Stack | Graphics Designer
      </p>
      <div className="flex gap-4">
        <a href="https://github.com/Maruf-rahman11?tab=repositories" target="_blank" rel="noreferrer" className="btn hover:bg-white btn-outline hover:text-[#111111] ">
          <FaGithub /> GitHub
        </a>
        <a href="https://www.linkedin.com/in/marufrahmansohan/" target="_blank" rel="noreferrer" className="btn text-black bg-white">
          <FaLinkedin /> LinkedIn
        </a>
      </div>
      <div>
        
      </div>
     <div className="mt-20">
        <p className="flex items-center mb-2 gap-2"><FaEnvelope /> Mail : mrsohan34@gmail.com</p>
        <p className="flex items-center gap-2"><BsTelephone/> Number : +8801968667911 </p>
     <a 
      href="https://drive.google.com/uc?export=download&id=1Yutq9WpJp3z6ghqVvlfKpPL4QfG9yOil"     
      download='SOHAN_RESUME.pdf'                 
      className="btn w-[200px] mt-10 btn-primary gap-2 flex items-center"
    >
      <FaDownload />
      My Resume
    </a>
     </div>
      </div>
      <div className="lg:w-[40%] mb-3 lg:mb-0">
        <img className=" border-[#111111] rounded-2xl lg:border-b-2 lg:border-r-2" src={"https://i.ibb.co.com/DPvBN5G4/stark.png"} alt="" srcset="" />
      </div>
     
    </motion.section>
    </div>
  
  );
};

export default Hero;
