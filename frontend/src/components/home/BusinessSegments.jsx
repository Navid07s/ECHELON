import React from "react";

function BusinessSegments() {
  return (
    <section id="business-segments" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-[#2454a3]">
            Industries We Serve
          </p>

          <h2 className="mb-4 text-3xl font-bold text-[#102748] md:text-4xl">
            Our Business Segments
          </h2>

          <p className="mx-auto max-w-2xl leading-7 text-gray-600">
            Engineering capabilities supporting automotive manufacturers,
            engineering service providers and general industrial applications.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Automotive Engineering */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition hover:shadow-xl">
            <div className="mb-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#2454a3]">
                Segment 01
              </span>

              <h3 className="mt-2 text-2xl font-bold text-[#102748]">
                Automotive Engineering
              </h3>
            </div>

            <p className="mb-7 leading-7 text-gray-600">
              Supporting automotive manufacturers and engineering service
              providers with CAE modelling, simulation and analysis. Project
              execution can be supported from our Pune technical centre or at
              client locations.
            </p>

            <h4 className="mb-4 font-bold text-[#102748]">
              Key Engineering Capabilities
            </h4>

            <div className="space-y-5">
              <div>
                <h5 className="mb-2 font-semibold text-gray-800">
                  Full Vehicle Engineering
                </h5>
                <p className="text-sm leading-6 text-gray-600">
                  Finite element modelling and full vehicle integration for
                  complex automotive assemblies.
                </p>
              </div>

              <div>
                <h5 className="mb-2 font-semibold text-gray-800">
                  Sheet Metal Subsystems
                </h5>
                <p className="text-sm leading-6 text-gray-600">
                  BIW, chassis, suspension systems, bumper systems and vehicle
                  closures.
                </p>
              </div>

              <div>
                <h5 className="mb-2 font-semibold text-gray-800">
                  Plastic Components
                </h5>
                <p className="text-sm leading-6 text-gray-600">
                  FE modelling and meshing of instrument panels, door trims,
                  headlamps and fog lamps.
                </p>
              </div>

              <div>
                <h5 className="mb-2 font-semibold text-gray-800">
                  Powertrain Components
                </h5>
                <p className="text-sm leading-6 text-gray-600">
                  Tetrahedral and hexahedral meshing of cylinder heads, cylinder
                  blocks, crankshafts and transmission systems.
                </p>
              </div>
            </div>
          </div>

          {/* General Engineering */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 transition hover:shadow-xl">
            <div className="mb-6">
              <span className="text-sm font-bold uppercase tracking-widest text-[#2454a3]">
                Segment 02
              </span>

              <h3 className="mt-2 text-2xl font-bold text-[#102748]">
                General Engineering
              </h3>
            </div>

            <p className="mb-7 leading-7 text-gray-600">
              Engineering analysis and design support for industrial
              applications, particularly in the oil and gas sector. Our current
              capabilities focus on piping and structural engineering, with
              broader multidisciplinary support.
            </p>

            <div className="space-y-6">
              <div className="border-l-4 border-[#2454a3] pl-5">
                <h4 className="mb-2 font-bold text-[#102748]">
                  Piping Engineering
                </h4>
                <p className="text-sm leading-6 text-gray-600">
                  Piping design, pipe stress analysis, piping layouts and
                  equipment layouts.
                </p>
              </div>

              <div className="border-l-4 border-[#2454a3] pl-5">
                <h4 className="mb-2 font-bold text-[#102748]">
                  Structural Engineering
                </h4>
                <p className="text-sm leading-6 text-gray-600">
                  Structural scantling calculations, 3D framework analysis,
                  platform global analysis and finite element structural
                  assessments.
                </p>
              </div>

              <div className="border-l-4 border-[#2454a3] pl-5">
                <h4 className="mb-2 font-bold text-[#102748]">
                  Mechanical Engineering
                </h4>
                <p className="text-sm leading-6 text-gray-600">
                  Structural, thermal, coupled-field and transient analysis,
                  including fatigue life evaluation.
                </p>
              </div>

              <div className="border-l-4 border-[#2454a3] pl-5">
                <h4 className="mb-2 font-bold text-[#102748]">
                  Instrumentation Engineering
                </h4>
                <p className="text-sm leading-6 text-gray-600">
                  DCS/PLC engineering, I/O lists, cause-and-effect diagrams,
                  instrumentation layouts, cable schedules and communication
                  network design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BusinessSegments;
