import React from "react";

import crashImage from "../../../Assets/images/VehicleCrashSimulation.jpg";
import vehicleImage from "../../../Assets/images/Full_Vehicle_FE_Modelling.jpg";
import structuralImage from "../../../Assets/images/Structural_&_FEA_Analysis.jpg";
import pressureImage from "../../../Assets/images/PressureVesselDesign&Analysis.jpg";

const projects = [
  {
    number: "01",
    category: "Automotive",
    title: "Vehicle Crash Simulation",
    description:
      "Crashworthiness simulations covering vehicle structures, impact scenarios and regulatory load cases.",
    image: crashImage,
  },
  {
    number: "02",
    category: "Automotive",
    title: "Full Vehicle FE Modelling",
    description:
      "Finite element modelling and integration of BIW, chassis, closures and automotive subsystems.",
    image: vehicleImage,
  },
  {
    number: "03",
    category: "General Engineering",
    title: "Structural & FEA Analysis",
    description:
      "Structural, modal, buckling and thermal analysis of industrial structures and equipment.",
    image: structuralImage,
  },
  {
    number: "04",
    category: "General Engineering",
    title: "Pressure Vessel Analysis",
    description:
      "Engineering assessment of pressure vessels, columns and industrial equipment.",
    image: pressureImage,
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-[#2454a3]">
            Engineering Applications
          </p>

          <h2 className="mb-4 text-3xl font-bold text-[#102748] md:text-4xl">
            Our Project Experience
          </h2>

          <p className="mx-auto max-w-2xl leading-7 text-gray-600">
            Engineering applications demonstrating our capabilities across
            automotive and general engineering disciplines.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.number}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-48 w-full object-cover"
                loading="lazy"
              />

              <div className="p-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#2454a3]">
                  {project.category}
                </p>

                <h3 className="mb-3 text-lg font-bold text-[#102748]">
                  {project.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
