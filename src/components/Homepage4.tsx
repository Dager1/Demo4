"use client";
import { useState } from "react";

const brands = [
  {
    name: "ProDraft Solutions",
    category: "Outsourcing & Digital Services",
    tagline: "Delivering Precision Worldwide",
    icon: "📐",
    overview: "ProDraft Solutions is a global outsourcing partner specializing in engineering drafting, CAD services, data entry, financial audit support, and digital back-office solutions.",
    services: ["CAD & engineering drawings", "Technical drafting", "Data entry & documentation", "Account audit services", "Digital & remote back-office support"],
  },
  {
    name: "Pearlwyn Pharma",
    category: "Pharmaceutical & Medical",
    tagline: "Global Pharmaceutical Trade Partner",
    icon: "💊",
    overview: "Pearlwyn Pharma is a pharmaceutical export-import and distribution company committed to delivering quality medicines, medical equipment, and devices.",
    services: ["Pharmaceutical & medical equipment exports and imports", "Product distribution", "Licensing & sourcing"],
  },
  {
    name: "Pearlwyn Infra",
    category: "Infrastructure",
    tagline: "Moving the Ground That Builds Tomorrow",
    icon: "🏗️",
    overview: "Pearlwyn Infra provides earthmoving, excavation, heavy equipment, and infrastructure support services for construction, mining, and industrial projects.",
    services: ["Earthmoving & excavation", "Heavy equipment rental", "Aggregates (sand, rock, materials)", "Infrastructure project support"],
  },
  {
    name: "Pearlwyn Global Exports",
    category: "General Trade",
    tagline: "From Source to Global Markets",
    icon: "🌍",
    overview: "Pearlwyn Global Exports manages international trade of agricultural and general commodities, connecting producers to global buyers.",
    services: ["Fruits & vegetables", "Grains, pulses & millets", "Spices & honey", "General export goods"],
  },
  {
    name: "Greenline Agro",
    category: "Agri Exports",
    tagline: "Natural Produce. Global Supply.",
    icon: "🌾",
    overview: "Greenline Agro is Pearlwyn Group's dedicated agri-export brand focused on sourcing and supplying high-quality agricultural produce to global markets.",
    services: ["Farm-level sourcing", "Quality control & grading", "Bulk and containerized exports"],
  },
  {
    name: "Greenline Fresh",
    category: "Poultry & Meat",
    tagline: "Freshness You Can Trust.",
    icon: "🥩",
    overview: "Greenline Fresh specializes in fresh, frozen, and processed poultry and meat products, developed to meet international hygiene, safety, and export standards.",
    services: ["Fresh poultry products", "Frozen meat products", "Processed meat items", "Export-grade packaging"],
  },
  {
    name: "ZENOVA",
    category: "Electronics & IT",
    tagline: "Smart Technology. Modern Living.",
    icon: "💻",
    overview: "ZENOVA is a technology brand offering reliable electronic, electrical, IT, and smart device products for businesses and consumers.",
    services: ["Electronics & electrical goods", "Computer hardware & peripherals", "Smart devices & accessories"],
  },
  {
    name: "LUXORA",
    category: "Lifestyle & Fashion",
    tagline: "Luxury Made Accessible.",
    icon: "👜",
    overview: "LUXORA is a lifestyle brand delivering premium yet affordable fashion, fragrances, and accessories for modern consumers.",
    services: ["Apparel", "Perfumes & fragrances", "Leather goods", "Footwear & accessories"],
  },
];

const menuItems = ["Home", "Brands", "About", "Contact"];

export default function HomePage() {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [selectedBrand, setSelectedBrand] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-amber-500 flex items-center justify-center font-black text-slate-950">
              P
            </div>
            <span className="font-bold text-base sm:text-lg">PEARLWYN</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveMenu(item)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeMenu === item
                    ? "bg-amber-500 text-slate-950"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 w-full bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 w-full bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-full bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-64' : 'max-h-0'}`}>
          <div className="px-4 pb-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveMenu(item);
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-all text-left ${
                  activeMenu === item
                    ? "bg-amber-500 text-slate-950"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 sm:pt-20 min-h-screen">
        {/* HOME */}
        {activeMenu === "Home" && (
          <div className="flex items-center justify-center min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] px-4 sm:px-6">
            <div className="text-center max-w-3xl">
              <p className="text-amber-500 text-xs sm:text-sm font-medium tracking-widest mb-3 sm:mb-4">DIVERSIFIED GLOBAL BUSINESS GROUP</p>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-4 sm:mb-6">
                PEARLWYN <span className="text-gray-500">GROUP</span>
              </h1>
              <p className="text-base sm:text-xl text-gray-400 mb-8 sm:mb-10 leading-relaxed px-2">
                Building globally respected businesses through quality, trust, and long-term partnerships across 8 diverse brands.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-10 sm:mb-12">
                <button
                  onClick={() => setActiveMenu("Brands")}
                  className="px-6 sm:px-8 py-3 bg-amber-500 text-slate-950 font-bold rounded-lg hover:bg-amber-400 transition"
                >
                  Explore Brands
                </button>
                <button
                  onClick={() => setActiveMenu("Contact")}
                  className="px-6 sm:px-8 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition"
                >
                  Contact Us
                </button>
              </div>
              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
                {[
                  { value: "8+", label: "Brands" },
                  { value: "50+", label: "Countries" },
                  { value: "500+", label: "Team" },
                  { value: "10+", label: "Years" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl sm:text-3xl font-black text-amber-500">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BRANDS */}
        {activeMenu === "Brands" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Our Brands</h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
              {/* Brand List - Horizontal scroll on mobile */}
              <div className="lg:col-span-4">
                <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
                  {brands.map((brand, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedBrand(i)}
                      className={`flex-shrink-0 lg:flex-shrink flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl text-left transition-all min-w-[140px] sm:min-w-[180px] lg:min-w-0 lg:w-full ${
                        selectedBrand === i
                          ? "bg-amber-500 text-slate-950"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-xl sm:text-2xl">{brand.icon}</span>
                      <div className="min-w-0">
                        <p className="font-bold text-xs sm:text-sm truncate">{brand.name}</p>
                        <p className={`text-xs truncate ${selectedBrand === i ? "text-slate-700" : "text-gray-500"}`}>
                          {brand.category}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Details */}
              <div className="lg:col-span-8 bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6 text-center sm:text-left">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-amber-500/20 flex items-center justify-center text-4xl sm:text-5xl flex-shrink-0">
                    {brands[selectedBrand].icon}
                  </div>
                  <div>
                    <p className="text-amber-500 text-xs sm:text-sm font-medium">{brands[selectedBrand].category}</p>
                    <h3 className="text-xl sm:text-2xl font-bold">{brands[selectedBrand].name}</h3>
                    <p className="text-gray-400 italic text-sm sm:text-base">&quot;{brands[selectedBrand].tagline}&quot;</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed text-sm sm:text-base">{brands[selectedBrand].overview}</p>

                <h4 className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Services</h4>
                <div className="space-y-2">
                  {brands[selectedBrand].services.map((service, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 sm:p-3 bg-white/5 rounded-lg">
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-amber-500/20 flex items-center justify-center text-amber-500 text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-xs sm:text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT */}
        {activeMenu === "About" && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">About Pearlwyn Group</h2>

            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-amber-500 mb-3 sm:mb-4">Our Vision</h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  To be a globally respected, diversified business group that delivers lasting value through quality, trust, and long-term partnerships across all industries we serve.
                </p>
              </div>

              <div className="bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-amber-500 mb-3 sm:mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  Building independent, specialized brands that meet global standards of quality, compliance, and reliability. Each brand operates with its own focus while benefiting from the strength of the group.
                </p>
              </div>

              <div className="bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-amber-500 mb-3 sm:mb-4">Core Values</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {["Quality First", "Trust & Integrity", "Long-term Partnerships", "Global Standards", "Innovation", "Compliance"].map((value, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { value: "8+", label: "Brands" },
                  { value: "50+", label: "Countries" },
                  { value: "500+", label: "Team Members" },
                  { value: "10+", label: "Years" },
                ].map((stat, i) => (
                  <div key={i} className="bg-amber-500/10 rounded-xl p-4 sm:p-6 text-center">
                    <p className="text-2xl sm:text-3xl font-black text-amber-500">{stat.value}</p>
                    <p className="text-xs sm:text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTACT */}
        {activeMenu === "Contact" && (
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Contact Us</h2>

            <div className="bg-white/5 rounded-xl sm:rounded-2xl p-5 sm:p-8">
              <form className="space-y-4 sm:space-y-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-amber-500 transition text-sm sm:text-base"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-amber-500 transition text-sm sm:text-base"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">Subject</label>
                  <select className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-amber-500 transition text-sm sm:text-base">
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="careers">Careers</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-amber-500 transition resize-none text-sm sm:text-base"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-amber-500 text-slate-950 font-bold rounded-lg hover:bg-amber-400 transition text-sm sm:text-base"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-white/5 rounded-xl p-4 sm:p-6">
                <p className="text-amber-500 font-bold mb-1 sm:mb-2 text-sm sm:text-base">Email</p>
                <p className="text-gray-400 text-sm sm:text-base">info@pearlwyn.com</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 sm:p-6">
                <p className="text-amber-500 font-bold mb-1 sm:mb-2 text-sm sm:text-base">Location</p>
                <p className="text-gray-400 text-sm sm:text-base">Global Operations</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 sm:py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center">&copy; 2025 Pearlwyn Group. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-500">
            {brands.slice(0, 4).map((b, i) => (
              <span key={i} className="hover:text-white cursor-pointer transition">{b.name}</span>
            ))}
          </div>
        </div>
      </footer>

      {/* Custom scrollbar hide for brand selector */}
      <style jsx>{`
        .overflow-x-auto::-webkit-scrollbar {
          display: none;
        }
        .overflow-x-auto {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
