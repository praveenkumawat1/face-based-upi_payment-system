import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full mt-10 px-4 flex justify-center">
      <div
        className="
          w-full max-w-6xl
          bg-[#eef7f4]
          border border-[#dce9e4]
          rounded-3xl
          shadow-[0_8px_25px_rgba(0,0,0,0.05)]
          p-10
          flex flex-col-reverse md:flex-row
          items-center md:items-start
          gap-10
          animate-heroFade
        "
      >
        {/* Animations */}
        <style>{`
          @keyframes heroFade {
            0% { opacity:0; transform: translateY(30px); }
            100% { opacity:1; transform: translateY(0); }
          }
          .animate-heroFade { animation: heroFade .6s ease-out; }

          @keyframes floatUpDown {
            0% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0); }
          }
          .float-up-down { animation: floatUpDown 3s ease-in-out infinite; }

          @keyframes pulseGlow {
            0% { box-shadow: 0 0 0px rgba(111,230,199,0.35); }
            50% { box-shadow: 0 0 18px rgba(111,230,199,0.55); }
            100% { box-shadow: 0 0 0px rgba(111,230,199,0.35); }
          }
          .pulse-glow { animation: pulseGlow 2.5s ease-in-out infinite; }
        `}</style>

        {/* LEFT TEXT CONTENT */}
        <div className="flex-1 md:pr-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1f3d33] leading-snug">
            Pay Instantly with
            <span className="text-[#6fe6c7]"> Face Authentication</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg leading-relaxed">
            Experience next-gen UPI payments with ultra-secure face detection.
            No PIN. No OTP. Just look — and pay.
          </p>

          <div className="mt-6 flex gap-4">
            <button
              className="
                px-7 py-3 bg-[#6fe6c7] rounded-xl font-semibold
                text-[#0e2a22]
                shadow-[0_4px_12px_rgba(111,230,199,0.55)]
                hover:scale-[1.03] transition
              "
            >
              Get Started
            </button>

            <button
              className="
                px-7 py-3 border border-[#6fe6c7] rounded-xl
                text-[#1f3d33] font-semibold
                hover:bg-[#6fe6c7]/10 transition
              "
            >
              How it Works
            </button>
          </div>

          {/* counters or trust indicators */}
          <div className="mt-8 flex gap-10 text-[#1f3d33] font-semibold">
            <div>
              <p className="text-3xl">10M+</p>
              <p className="text-sm text-gray-500">Secure Transactions</p>
            </div>
            <div>
              <p className="text-3xl">99.9%</p>
              <p className="text-sm text-gray-500">Detection Accuracy</p>
            </div>
          </div>
        </div>

        {/* RIGHT ANIMATED FACE SCAN CARD */}
        <div
          className="
            flex-1 w-full flex justify-center
            float-up-down
          "
        >
          <div
            className="
              w-72 h-80 md:w-80 md:h-[380px]
              bg-white/60 backdrop-blur-xl
              border border-[#dce9e4]
              rounded-3xl p-5
              shadow-[0_6px_18px_rgba(0,0,0,0.05)]
              relative pulse-glow
            "
          >
            {/* FACE CIRCLE */}
            <div
              className="
                w-44 h-44 mx-auto mt-4 rounded-full
                border-[3px] border-[#6fe6c7]
                shadow-[0_0_20px_rgba(111,230,199,0.35)]
                flex items-center justify-center
                animate-scanPulse
              "
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/456/456212.png"
                alt="face icon"
                className="w-20 opacity-80"
              />
            </div>

            {/* scanning animation line */}
            <div
              className="
                absolute left-8 right-8 h-[2px] bg-[#6fe6c7]
                top-1/2 opacity-70 animate-scanLine
              "
            ></div>

            <style>{`
              @keyframes scanLine {
                0% { transform: translateY(-80px); }
                100% { transform: translateY(80px); }
              }
              .animate-scanLine { animation: scanLine 2.4s linear infinite; }

              @keyframes scanPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.06); }
                100% { transform: scale(1); }
              }
              .animate-scanPulse { animation: scanPulse 2.8s ease-in-out infinite; }
            `}</style>

            <p className="mt-8 text-center text-sm text-gray-600">
              Scanning your face securely...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
