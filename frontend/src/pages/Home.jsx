import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import heroImage from "../../Assets/images/hero-engineering.jpg";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import ConfirmEnquiryDialog from "../components/ConfirmEnquiryDialog.jsx";

function Home() {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    contactNumber: "",
    supportMessage: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnquiryMessage("");
    setIsConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    setIsSubmitting(true);
    setEnquiryMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to submit enquiry");
      }

      setEnquiryMessage("Your enquiry has been submitted successfully!");
      setIsConfirmOpen(false);

      setFormData({
        name: "",
        companyName: "",
        email: "",
        contactNumber: "",
        supportMessage: "",
      });
    } catch (error) {
      setEnquiryMessage(
        error.message || "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />
      {/* Hero Section */}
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

      {/* About ECHELON */}
      <section id="about" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Company Introduction */}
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

            {/* Capability Cards */}
            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  title: "Automotive Engineering",
                  description:
                    "Vehicle modelling, crashworthiness and impact analysis.",
                },
                {
                  title: "General Engineering",
                  description:
                    "Structural, mechanical and industrial engineering analysis.",
                },
                {
                  title: "CAE & Simulation",
                  description:
                    "Advanced modelling, meshing and numerical simulation.",
                },
                {
                  title: "Engineering Expertise",
                  description:
                    "Technical solutions for complex engineering challenges.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="mb-3 font-bold text-[#102748]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering Approach */}
          <div className="mt-16 border-t border-gray-100 pt-12">
            <div className="mx-auto max-w-3xl text-center">
              <h3 className="mb-4 text-2xl font-bold text-[#102748]">
                Our Engineering Approach
              </h3>

              <p className="leading-8 text-gray-600">
                We combine engineering fundamentals, simulation technologies and
                practical experience to address demanding technical
                requirements. Our focus is on reliable analysis, effective
                engineering workflows and solutions aligned with project
                objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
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
            {[
              {
                number: "01",
                title: "Engineering Services",
                description:
                  "Advanced engineering solutions including structural, thermal, modal, transient and coupled-field analysis for complex engineering systems.",
                tags: ["CAE", "Engineering Analysis"],
              },
              {
                number: "02",
                title: "Meshing",
                description:
                  "High-quality shell, solid, tetrahedral and hexahedral meshing, FE modelling and assembly integration for automotive and industrial components.",
                tags: ["HyperMesh", "ANSA"],
              },
              {
                number: "03",
                title: "Crash Analysis",
                description:
                  "Crashworthiness and impact simulations covering full-vehicle integration, frontal and side impacts, occupant protection and regulatory load cases.",
                tags: ["LS-DYNA", "PAM-CRASH"],
              },
              {
                number: "04",
                title: "Piping Stress Analysis",
                description:
                  "Piping flexibility, stress and equipment connection assessments under operating, thermal, seismic and wind loading conditions.",
                tags: ["CAESAR II", "Pipe Stress"],
              },
              {
                number: "05",
                title: "Finite Element Analysis",
                description:
                  "Structural, thermal, vibration, buckling, fatigue, modal and response-spectrum analysis for industrial structures and equipment.",
                tags: ["FEA", "Structural Analysis"],
              },
              {
                number: "06",
                title: "Pressure Vessel Design & Analysis",
                description:
                  "Pressure vessel design assessments, structural integrity calculations, repair evaluations and engineering analysis for industrial equipment.",
                tags: ["ASME Section VIII", "API 510"],
              },
            ].map((service) => (
              <div
                key={service.number}
                className="group rounded-xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#2454a3] hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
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
            ))}
          </div>
        </div>
      </section>

      {/* Business Segments */}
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
            {/* Automotive */}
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
                    Tetrahedral and hexahedral meshing of cylinder heads,
                    cylinder blocks, crankshafts and transmission systems.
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
                applications, particularly in the oil and gas sector. Our
                current capabilities focus on piping and structural engineering,
                with broader multidisciplinary support.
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

      {/* Engineering Expertise */}
      <section
        id="expertise"
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-6 py-20 text-white"
        style={{
          backgroundImage: `
  linear-gradient(
    rgba(16, 39, 72, 0.86),
    rgba(16, 39, 72, 0.91)
  ),
  url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=85")
`,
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
            {[
              {
                number: "01",
                title: "Finite Element Modelling",
                description:
                  "Development of detailed FE models, component assemblies, connections and full-system integration.",
              },
              {
                number: "02",
                title: "Crashworthiness & Impact Analysis",
                description:
                  "Simulation of frontal, side and other impact load cases for automotive structures and components.",
              },
              {
                number: "03",
                title: "Structural & Thermal Analysis",
                description:
                  "Static, dynamic, modal, buckling, thermal and coupled-field analysis of industrial systems.",
              },
              {
                number: "04",
                title: "Meshing & Model Integration",
                description:
                  "Shell, solid, tetrahedral and hexahedral meshing with subsystem and full-assembly integration.",
              },
              {
                number: "05",
                title: "Piping Stress Analysis",
                description:
                  "Evaluation of piping systems under operating, thermal, seismic and wind loading conditions.",
              },
              {
                number: "06",
                title: "Pressure Vessel Analysis",
                description:
                  "Engineering calculations and structural integrity assessments for pressure vessels and industrial equipment.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-white/15 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white/10"
              >
                <span className="mb-5 block text-3xl font-bold text-blue-300">
                  {item.number}
                </span>

                <h3 className="mb-4 text-xl font-bold">{item.title}</h3>

                <p className="text-sm leading-7 text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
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
            {[
              {
                number: "01",
                category: "Automotive",
                title: "Vehicle Crash Simulation",
                description:
                  "Crashworthiness simulations covering vehicle structures, impact scenarios and regulatory load cases.",
                visual: "🚘",
                background: "from-blue-100 to-slate-200",
              },
              {
                number: "02",
                category: "Automotive",
                title: "Full Vehicle FE Modelling",
                description:
                  "Finite element modelling and integration of BIW, chassis, closures and automotive subsystems.",
                visual: "🧩",
                background: "from-indigo-100 to-blue-200",
              },
              {
                number: "03",
                category: "General Engineering",
                title: "Structural & FEA Analysis",
                description:
                  "Structural, modal, buckling and thermal analysis of industrial structures and equipment.",
                visual: "🏗️",
                background: "from-slate-200 to-gray-300",
              },
              {
                number: "04",
                category: "General Engineering",
                title: "Pressure Vessel Analysis",
                description:
                  "Engineering assessment of pressure vessels, columns and industrial equipment.",
                visual: "⚙️",
                background: "from-cyan-100 to-blue-200",
              },
            ].map((project) => (
              <div
                key={project.number}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-48 items-center justify-center bg-gradient-to-br ${project.background}`}
                >
                  <span className="text-6xl" aria-hidden="true">
                    {project.visual}
                  </span>
                </div>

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

      {/* Contact Section */}
      <section id="contact" className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-semibold uppercase tracking-widest text-[#2454a3]">
              Contact Us
            </p>

            <h2 className="mb-4 text-3xl font-bold text-[#102748] md:text-4xl">
              Let's Discuss Your Engineering Requirements
            </h2>

            <p className="mx-auto max-w-2xl text-gray-600">
              Connect with our engineering team to discuss your project,
              technical requirements and potential collaboration.
            </p>
          </div>

          {/* Send Enquiry Form */}
          <div className="mt-6 mb-12 rounded-xl bg-white p-8 shadow-sm">
            <h3 className="mb-2 text-2xl font-bold text-[#102748]">
              Send Us an Enquiry
            </h3>

            <p className="mb-8 text-gray-600">
              Tell us about your engineering requirements. Our team will get
              back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                    placeholder="Enter your company name"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    required
                    pattern="[+]?[0-9\s()-]{7,20}"
                    title="Please enter a valid contact number"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                    placeholder="Enter your contact number"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Message *
                </label>
                <textarea
                  name="supportMessage"
                  value={formData.supportMessage}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                  placeholder="Describe your engineering requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </button>

              {enquiryMessage && (
                <div className="mt-5 flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 px-5 py-4 text-green-800 shadow-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                    ✓
                  </span>
                  <p className="font-semibold">{enquiryMessage}</p>
                </div>
              )}
            </form>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#102748]">
                Pune – India
              </h3>
              <p className="mb-3 text-sm leading-7 text-gray-600">
                Echelon CAE Services Pvt. Ltd.
                <br />
                B Wing, Vishwa Arcade,
                <br />
                Bangalore Mumbai Highway,
                <br />
                Pune, Maharashtra – 411041, India
              </p>
              <p className="text-sm text-gray-700">+91 88284 75236</p>
              <a
                href="mailto:info@echeloncs.co.in"
                className="mt-2 inline-block text-sm text-[#2454a3]"
              >
                info@echeloncs.co.in
              </a>
            </div>

            <div className="rounded-xl bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#102748]">
                Mumbai – India
              </h3>
              <p className="mb-3 text-sm leading-7 text-gray-600">
                Contact: Chandra Shekhar
                <br />
                66A #21, Brindavan Colony,
                <br />
                Near Castle Mill, Thane (W),
                <br />
                Mumbai – 400601, India
              </p>
              <p className="text-sm text-gray-700">+91 09833619501</p>
              <a
                href="mailto:info@echeloncs.co.in"
                className="mt-2 inline-block text-sm text-[#2454a3]"
              >
                info@echeloncs.co.in
              </a>
            </div>

            <div className="rounded-xl bg-white p-7 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-[#102748]">
                Abu Dhabi – UAE
              </h3>
              <p className="mb-3 text-sm leading-7 text-gray-600">
                Contact: Vinod Kavle
                <br />
                401/501, B-Block, Khalidiya Center,
                <br />
                Khalidiya, P.O. Box 305,
                <br />
                Abu Dhabi, UAE
              </p>
              <p className="text-sm text-gray-700">+97 1508181209</p>
              <a
                href="mailto:sales@echeloncs.co.in"
                className="mt-2 inline-block text-sm text-[#2454a3]"
              >
                sales@echeloncs.co.in
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ConfirmEnquiryDialog
        isOpen={isConfirmOpen}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmSubmit}
        isSubmitting={isSubmitting}
      />
    </main>
  );
}

export default Home;
