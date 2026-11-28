import React from "react";

import backgroundImage from "../../../Assets/images/OurEngineeringApproach.jpg";
import modellingImage from "../../../Assets/images/FiniteElementModelling.jpg";
import crashImage from "../../../Assets/images/Crashworthiness&ImpactAnalysis.jpg";
import structuralImage from "../../../Assets/images/Structural&ThermalAnalysis.jpg";
import meshingImage from "../../../Assets/images/Meshing.jpg";
import pipingImage from "../../../Assets/images/PipingStressAnalysis.jpg";
import pressureVesselImage from "../../../Assets/images/PressureVesselDesign&Analysis.jpg";

const expertiseAreas = [
  {
    number: "01",
    title: "Finite Element Modelling",
    description:
      "Development of detailed FE models, component assemblies, connections and full-system integration.",
    image: modellingImage,
  },
  {
    number: "02",
    title: "Crashworthiness & Impact Analysis",
    description:
      "Simulation of frontal, side and other impact load cases for automotive structures and components.",
    image: crashImage,
  },
  {
    number: "03",
    title: "Structural & Thermal Analysis",
    description:
      "Static, dynamic, modal, buckling, thermal and coupled-field analysis of industrial systems.",
    image: structuralImage,
  },
  {
    number: "04",
    title: "Meshing & Model Integration",
    description:
      "Shell, solid, tetrahedral and hexahedral meshing with subsystem and full-assembly integration.",
    image: meshingImage,
  },
  {
    number: "05",
    title: "Piping Stress Analysis",
    description:
      "Evaluation of piping systems under operating, thermal, seismic and wind loading conditions.",
    image: pipingImage,
  },
  {
    number: "06",
    title: "Pressure Vessel Analysis",
    description:
      "Engineering calculations and structural integrity assessments for pressure vessels and industrial equipment.",
    image: pressureVesselImage,
  },
];

function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-6 py-20 text-white"
      style={{
        backgroundImage: `linear-gradient(
          rgba(16, 39, 72, 0.86),
          rgba(16, 39, 72, 0.91)
        ), url(${backgroundImage})`,
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-300">
            Technical Capabilities
          </p>

          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Our Engineering Expertise
          </h2>

          <p className="mx-auto max-w-2xl leading-7 text-gray-300">
            Combining engineering fundamentals, advanced simulation techniques
            and numerical analysis to solve complex engineering challenges.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertiseAreas.map((item) => (
            <div
              key={item.number}
              className="overflow-hidden rounded-xl border border-white/15 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white/10"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
              )}

              <div className="p-7">
                <span className="mb-5 block text-3xl font-bold text-blue-300">
                  {item.number}
                </span>

                <h3 className="mb-4 text-xl font-bold">{item.title}</h3>

                <p className="text-sm leading-7 text-gray-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
