import React from "react";
import { ArrowUpRight } from "lucide-react";

import heroImage from "../../../Assets/images/hero-engineering.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center px-6 py-24 text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(10, 30, 55, 0.78), rgba(10, 30, 55, 0.78)), url(${heroImage})`,
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            Echelon CAE Services Pvt. Ltd.
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Engineering
            <span className="block text-blue-300">Excellence</span>
            Through Innovation.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
            Delivering advanced engineering, simulation and analysis solutions
            for the automotive and general engineering industries.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded-md bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Our Services
              <ArrowUpRight size={20} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-md border border-white/50 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102748]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
