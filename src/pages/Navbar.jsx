import React, { useState } from "react";

export default function FaceUPIPublicNavbar({ onLoginClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full flex justify-center mt-6 px-4">
      {/* NAVBAR BOX (fade-in + slide-up) */}
      <div
        className="
          w-full max-w-5xl
          bg-[#eef7f4]
          border border-[#dce9e4]
          shadow-[0_4px_14px_rgba(0,0,0,0.05)]
          rounded-2xl backdrop-blur-xl
          animate-navbarFadeUp
        "
      >
        <style>{`
          @keyframes navbarFadeUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-navbarFadeUp {
            animation: navbarFadeUp 0.55s ease-out;
          }
        `}</style>

        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-20 justify-between">
            {/* LEFT NAV LINKS */}
            <nav className="hidden md:flex items-center gap-7 text-[#29463d] font-medium">
              {["Features", "How it Works", "Security", "FAQs"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, "")}`}
                  className="
                    relative group
                    hover:text-black transition
                  "
                >
                  {item}

                  {/* underline animation */}
                  <span
                    className="
                      absolute left-0 -bottom-1 w-0 h-[2px] bg-[#6fe6c7]
                      group-hover:w-full transition-all duration-300
                    "
                  ></span>
                </a>
              ))}
            </nav>

            {/* CENTER LOGO (scale animation) */}
            <div className="flex-1 flex justify-center">
              <a
                href="#"
                className="
                  text-3xl font-bold tracking-wide text-[#1f3d33]
                  hover:scale-110 transition-transform duration-300
                "
              >
                FACE<span className="text-[#6fe6c7]">PAY</span>
              </a>
            </div>

            {/* RIGHT LOGIN BUTTON — popup trigger */}
            <div className="hidden md:flex items-center">
              <button
                onClick={() => onLoginClick()}
                className="
                  px-6 py-2.5 rounded-xl bg-[#6fe6c7]
                  text-[#0f2b23] font-semibold
                  shadow-[0_4px_10px_rgba(111,230,199,0.5)]
                  hover:shadow-[0_6px_16px_rgba(111,230,199,0.7)]
                  transition hover:scale-[1.03]
                "
              >
                Login
              </button>
            </div>

            {/* MOBILE MENU ICON */}
            <div className="md:hidden flex items-center pr-2">
              <button
                className="p-2 rounded-md hover:bg-[#d7eee6] transition"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 text-[#29463d]"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.7}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        {mobileOpen && (
          <div
            className="
              md:hidden bg-[#eef7f4] border-t border-[#dce9e4]
              px-5 py-4 space-y-3 rounded-b-2xl
              animate-dropdown
            "
          >
            <style>{`
              @keyframes dropdown {
                0% { opacity: 0; transform: translateY(-10px); }
                100% { opacity: 1; transform: translateY(0); }
              }
              .animate-dropdown {
                animation: dropdown 0.35s ease-out;
              }
            `}</style>

            <a href="#features" className="block text-[#29463d] font-medium">
              Features
            </a>
            <a href="#howitworks" className="block text-[#29463d] font-medium">
              How it Works
            </a>
            <a href="#security" className="block text-[#29463d] font-medium">
              Security
            </a>
            <a href="#faqs" className="block text-[#29463d] font-medium">
              FAQs
            </a>

            <div className="pt-3 pb-1 border-t border-[#dce9e4]">
              <button
                onClick={() => onLoginClick()}
                className="
                  block w-full text-center px-4 py-2 rounded-lg
                  bg-[#6fe6c7]
                  text-[#0e2a22] font-semibold
                  shadow-[0_4px_10px_rgba(111,230,199,0.4)]
                "
              >
                Login
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
