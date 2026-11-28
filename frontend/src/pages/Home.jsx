import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import About from "../components/home/About.jsx";
import Services from "../components/home/Services.jsx";
import BusinessSegments from "../components/home/BusinessSegments.jsx";
import Expertise from "../components/home/Expertise.jsx";
import Projects from "../components/home/Projects.jsx";
import Contact from "../components/home/Contact.jsx";
import Hero from "../components/home/Hero.jsx";

function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
      <Hero />

      {/* About ECHELON */}
      <About />

      {/* Services Overview */}
      <Services />

      {/* Business Segments */}
      <BusinessSegments />

      {/* Engineering Expertise */}
      <Expertise />

      {/* Projects Showcase */}
      <Projects />

      {/* Contact Section */}
      <Contact />

      <Footer />
    </main>
  );
}

export default Home;
