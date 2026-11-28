import React from "react";

import engineeringImage from "../../../Assets/images/EngineeringServices.jpg";
import meshingImage from "../../../Assets/images/Meshing.jpg";
import crashImage from "../../../Assets/images/CrashAnalysis.jpg";
import pipingImage from "../../../Assets/images/PipingStressAnalysis.jpg";
import feaImage from "../../../Assets/images/FiniteElementAnalysis.jpg";
import pressureVesselImage from "../../../Assets/images/PressureVesselDesign&Analysis.jpg";

const services = [
  {
    number: "01",
    title: "Engineering Services",
    description:
      "Advanced engineering solutions including structural, thermal, modal, transient and coupled-field analysis for complex engineering systems.",
    tags: ["CAE", "Engineering Analysis"],
    image: engineeringImage,
  },
  {
    number: "02",
    title: "Meshing",
    description:
      "High-quality shell, solid, tetrahedral and hexahedral meshing, FE modelling and assembly integration for automotive and industrial components.",
    tags: ["HyperMesh", "ANSA"],
    image: meshingImage,
  },
  {
    number: "03",
    title: "Crash Analysis",
    description:
      "Crashworthiness and impact simulations covering full-vehicle integration, frontal and side impacts, occupant protection and regulatory load cases.",
    tags: ["LS-DYNA", "PAM-CRASH"],
    image: crashImage,
  },
  {
    number: "04",
    title: "Piping Stress Analysis",
    description:
      "Piping flexibility, stress and equipment connection assessments under operating, thermal, seismic and wind loading conditions.",
    tags: ["CAESAR II", "Pipe Stress"],
    image: pipingImage,
  },
  {
    number: "05",
    title: "Finite Element Analysis",
    description:
      "Structural, thermal, vibration, buckling, fatigue, modal and response-spectrum analysis for industrial structures and equipment.",
    tags: ["FEA", "Structural Analysis"],
    image: feaImage,
  },
  {
    number: "06",
    title: "Pressure Vessel Design & Analysis",
    description:
      "Pressure vessel design assessments, structural integrity calculations, repair evaluations and engineering analysis for industrial equipment.",
    tags: ["ASME Section VIII", "API 510"],
    image: pressureVesselImage,
  },
];

function Services() {
  return (
    <section id="services" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-[#2454a3]">
            What We Do
          </p>

          <h2 className="mb-4 text-3xl font-bold text-[#102748] md:text-4xl">
            Our Engineering Services
          </h2>

          <p className="mx-auto max-w-2xl leading-7 text-gray-600">
            Comprehensive engineering, CAE and simulation services supporting
            automotive and general engineering applications.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#2454a3] hover:shadow-xl"
            >
              <img
                src={service.image}
                alt={service.title}
                className="h-52 w-full object-cover"
                loading="lazy"
              />

              <div className="p-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-3xl font-bold text-blue-100 transition group-hover:text-[#2454a3]">
                    {service.number}
                  </span>

                  <span className="h-1 w-12 rounded-full bg-[#2454a3]" />
                </div>

                <h3 className="mb-4 text-xl font-bold text-[#102748]">
                  {service.title}
                </h3>

                <p className="mb-6 min-h-24 text-sm leading-7 text-gray-600">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#2454a3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
