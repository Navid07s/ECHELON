import React, { useState } from "react";

const offices = [
  {
    title: "Pune – India",
    address: (
      <>
        Echelon CAE Services Pvt. Ltd.
        <br />
        B Wing, Vishwa Arcade,
        <br />
        Bangalore Mumbai Highway,
        <br />
        Pune, Maharashtra – 411041, India
      </>
    ),
    phone: "+91 88284 75236",
    email: "info@echeloncs.co.in",
  },
  {
    title: "Mumbai – India",
    address: (
      <>
        Contact: Chandra Shekhar
        <br />
        66A #21, Brindavan Colony,
        <br />
        Near Castle Mill, Thane (W),
        <br />
        Mumbai – 400601, India
      </>
    ),
    phone: "+91 09833619501",
    email: "info@echeloncs.co.in",
  },
  {
    title: "Abu Dhabi – UAE",
    address: (
      <>
        Contact: Vinod Kavle
        <br />
        401/501, B-Block, Khalidiya Center,
        <br />
        Khalidiya, P.O. Box 305,
        <br />
        Abu Dhabi, UAE
      </>
    ),
    phone: "+97 1508181209",
    email: "sales@echeloncs.co.in",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    contactNumber: "",
    supportMessage: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit enquiry");
      }

      setSuccess(data.message || "Your enquiry was submitted successfully.");

      setFormData({
        name: "",
        companyName: "",
        email: "",
        contactNumber: "",
        supportMessage: "",
      });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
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
            Connect with our engineering team to discuss your project, technical
            requirements and potential collaboration.
          </p>
        </div>

        {/* Office Information */}
        <div className="grid gap-8 md:grid-cols-3">
          {offices.map((office) => (
            <div
              key={office.title}
              className="rounded-xl bg-white p-7 shadow-sm"
            >
              <h3 className="mb-4 text-xl font-bold text-[#102748]">
                {office.title}
              </h3>

              <p className="mb-3 text-sm leading-7 text-gray-600">
                {office.address}
              </p>

              <p className="text-sm text-gray-700">{office.phone}</p>

              <a
                href={`mailto:${office.email}`}
                className="mt-2 inline-block text-sm text-[#2454a3]"
              >
                {office.email}
              </a>
            </div>
          ))}
        </div>

        {/* Contact Enquiry Form */}
        <div className="mx-auto mt-16 max-w-3xl rounded-xl bg-white p-8 shadow-sm md:p-10">
          <h3 className="mb-2 text-2xl font-bold text-[#102748]">
            Send Us an Enquiry
          </h3>

          <p className="mb-8 text-sm text-gray-600">
            Fill out the form below and our team will get back to you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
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
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                placeholder="Enter your company name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Contact Number
              </label>

              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                placeholder="Enter your contact number"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Support Message
              </label>
              <textarea
                name="supportMessage"
                value={formData.supportMessage}
                onChange={handleChange}
                required
                rows={5}
                className="w-full resize-y rounded-md border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                placeholder="Describe your engineering requirements"
              />
            </div>

            {success && (
              <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {error && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Enquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
