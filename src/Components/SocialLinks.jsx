import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from "react-icons/fa";

const SocialLinks = () => {
  const socialLinks = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      url: "https://github.com/Maruf-rahman11?tab=repositories",
      color: "btn-outline",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/in/marufrahmansohan/",
      color: "btn-primary",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      url: "https://www.instagram.com/itzstarkiee/",
      color: "btn-info",
    },
    {
      name: "Facebook",
      icon: <FaFacebook />,
      url: "https://www.facebook.com/maruf.rahman.sohan",
      color: "btn-secondary",
    },
  ];

  return (
    <div className="py-30">
 <div id="contact" className="border w-10/12 mx-auto rounded-2xl py-20 lg:mb-25">
<h2 className="text-4xl text-center my-8 font-bold text-primary mb-6">Find Me On</h2>
         <div  className="flex justify-center gap-4 my-8 flex-wrap">
        
      {socialLinks.map((social, index) => (
        <motion.a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0, }}
        whileInView={{ scale: 1, }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        >
          <button className={`btn lg:text-2xl lg:p-6 border-white bg-transparent border-2  rounded-full gap-2`}>
            {social.icon}
          </button>
        </motion.a>
      ))}
    </div>
  
    </div>

    </div>
   
   );
};

export default SocialLinks;
