import automotiveImage from "../../../Assets/images/AutomotiveEngineering.jpg";
import generalImage from "../../../Assets/images/GeneralEngineering.jpg";
import caeImage from "../../../Assets/images/CAE&Simulation.jpg";
import expertiseImage from "../../../Assets/images/EngineeringExpertise.jpg";

const capabilities = [
  {
    title: "Automotive Engineering",
    description: "Vehicle modelling, crashworthiness and impact analysis.",
    image: automotiveImage,
  },
  {
    title: "General Engineering",
    description: "Structural, mechanical and industrial engineering analysis.",
    image: generalImage,
  },
  {
    title: "CAE & Simulation",
    description: "Advanced modelling, meshing and numerical simulation.",
    image: caeImage,
  },
  {
    title: "Engineering Expertise",
    description: "Technical solutions for complex engineering challenges.",
    image: expertiseImage,
  },
];

function About() {
  return (
    <section id="about" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-widest text-[#2454a3]">
              About Echelon
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#102748] md:text-4xl">
              Engineering Solutions Built on Technical Excellence
            </h2>

            <p className="mb-5 leading-8 text-gray-600">
              Echelon CAE Services Pvt. Ltd. delivers engineering,
              computer-aided engineering (CAE), finite element analysis (FEA),
              simulation and design support services for the automotive and
              general engineering industries.
            </p>

            <p className="mb-5 leading-8 text-gray-600">
              Our engineering capabilities cover complex product modelling,
              meshing, crash analysis, structural analysis, piping stress
              analysis and pressure vessel design and assessment.
            </p>

            <p className="leading-8 text-gray-600">
              We work with engineering service providers and manufacturers,
              supporting projects through technical expertise, engineering
              analysis and practical problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="mb-2 font-bold text-[#102748]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-gray-100 pt-12">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="mb-4 text-2xl font-bold text-[#102748]">
              Our Engineering Approach
            </h3>

            <p className="leading-8 text-gray-600">
              We combine engineering fundamentals, simulation technologies and
              practical experience to address demanding technical requirements.
              Our focus is on reliable analysis, effective engineering workflows
              and solutions aligned with project objectives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
