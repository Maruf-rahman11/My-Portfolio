import { motion } from "motion/react";


const Projects = () => {
    const projects = [
      {
        name: "StudyNest",
        desc: "A digital blood donation platform with real-time donor tracking.",
        thumb: 'https://i.ibb.co.com/hFspBN3X/live-1.jpg',
        link: "https://studynest-web.web.app/",
      },
      {
        name: "ThreadHub",
        desc: "E-commerce app with wholesale pricing and Stripe payments.",
        thumb: 'https://i.ibb.co.com/RpVft5KB/live-2.jpg',
        link: "https://threadhub-web.web.app/",
      },
    ];
  
    return (
      <section
       id="projects" className="py-20 ">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
        <motion.div initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false  }} className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((p) => (
            <div key={p.name} className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p>{p.desc}</p>
                <img src={p.thumb} alt="" srcset="" />
                <a href={p.link} className=" btn  btn-secondary w-[150px] mt-3 mx-auto text-lg text-center ">
                  Live Link
                </a>
              </div>
            </div>
          ))}
        </motion.div>
      </section>
    );
  };
  
  export default Projects;
  