            import { Link } from "react-router-dom";

            const footerLinks = [
              { name: "Home", id: "home" },
              { name: "About Us", id: "about" },
              { name: "Services", id: "services" },
              { name: "Business Segments", id: "business-segments" },
              { name: "Expertise", id: "expertise" },
              { name: "Projects", id: "projects" },
              { name: "Contact Us", id: "contact" },
            ];

            function Footer() {
              const handleNavigation = (id) => {
                document.getElementById(id)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              };

              return (
                <footer className="bg-[#102748] px-6 py-12 text-white">
                  <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
                    {/* Company */}
                    <div>
                      <button onClick={() => handleNavigation("home")}>
                        <img
                          src="/Assets/images/Echelon-logo.png"
                          alt="Echelon CAE Services Pvt. Ltd."
                          className="mb-5 h-12 w-auto object-contain"
                        />
                      </button>

                      <p className="max-w-sm text-sm leading-7 text-gray-300">
                        Delivering advanced engineering, simulation and analysis solutions
                        for the automotive and general engineering industries.
                      </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                      <h3 className="mb-5 text-lg font-semibold">Quick Links</h3>

                      <div className="grid grid-cols-2 gap-3">
                        {footerLinks.map((link) => (
                          <button
                            key={link.id}
                            onClick={() => handleNavigation(link.id)}
                            className="text-left text-sm text-gray-300 transition hover:text-white"
                          >
                            {link.name}
                          </button>
                        ))}
                        <Link
                          to="/admin/login"
                          className="text-left text-sm text-gray-300 transition hover:text-white"
                        >
                          Admin Login
                        </Link>
                      </div>
                    </div>

                    {/* Contact */}
                    <div>
                      <h3 className="mb-5 text-lg font-semibold">Get in Touch</h3>

                      <p className="mb-3 text-sm text-gray-300">
                        Echelon CAE Services Pvt. Ltd.
                      </p>

                      <a
                        href="mailto:info@echeloncs.co.in"
                        className="text-sm text-gray-300 transition hover:text-white"
                      >
                        info@echeloncs.co.in
                      </a>
                    </div>
                  </div>

                  <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6">
                    <p className="text-center text-xs text-gray-400">
                      © {new Date().getFullYear()} Echelon CAE Services Pvt. Ltd. All Rights
                      Reserved.
                    </p>
                  </div>
                </footer>
              );
            }

            export default Footer;
