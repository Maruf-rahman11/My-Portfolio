import React from 'react';

import Hero from '../Components/Hero';
import About from '../Components/About';
import Skills from '../Components/Skills';
import Projects from '../Components/Projects';
import Footer from '../Components/Footer';
import SideNavbar from '../Components/SideNavbar';
import SocialLinks from '../Components/SocialLinks';

const HomeLayout = () => {
    return (
        <div className="bg-cover bg-fixed bg-center bg-no-repeat" style={{
            backgroundImage:
              "url('https://i.ibb.co.com/vvM5mR31/912e6adb-14da-4632-a93c-dfbdcec83820.jpg')",
          }}>
            <SideNavbar></SideNavbar>
            <Hero></Hero>
            <Skills></Skills>
            <Projects></Projects>
            <SocialLinks></SocialLinks>
            <About></About>
           
            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;