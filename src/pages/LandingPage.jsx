import React, { useState } from "react";
import Navbar from "./Navbar";
import ModalAuth from "./ModalAuth";

export default function LandingPage() {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-br from-[#e8fbf4] via-[#f8fffd] to-[#ecf7ff]">
      {/* NAVBAR */}
      <Navbar onLoginClick={() => setShowAuth(true)} />

      {/* ====================== ULTRA PREMIUM HERO SECTION ====================== */}
      <section className="relative w-full flex justify-center px-4 mt-24 overflow-hidden select-none">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-20">
          <div className="absolute w-[900px] h-[900px] bg-[#e8ffff] blur-[180px] rounded-full left-1/2 -translate-x-1/2 top-[-150px] opacity-60"></div>
          <div className="absolute w-[700px] h-[700px] bg-[#ccfff3] blur-[200px] rounded-full left-10 bottom-[-80px] opacity-30"></div>
        </div>

        {/* FLOATING PARTICLES */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          {[...Array(35)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[4px] h-[4px] bg-[#6fe6c7] rounded-full opacity-70 animate-floatingParticle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 4}s`,
              }}
            ></div>
          ))}
        </div>

        {/* ANIMATIONS */}
        <style>{`
      @keyframes floatingParticle {
        0% { transform: translateY(0) scale(1); opacity: .5; }
        50% { transform: translateY(-15px) scale(1.3); opacity: 1; }
        100% { transform: translateY(0) scale(1); opacity: .5; }
      }
      .animate-floatingParticle {
        animation: floatingParticle infinite ease-in-out;
      }

      @keyframes scanLineNew {
        0% { top: 40px; opacity: .9; }
        100% { top: 380px; opacity: .9; }
      }
      .animate-scanLineNew {
        animation: scanLineNew 1.6s ease-in-out infinite alternate;
      }
  `}</style>

        {/* MAIN HERO WRAPPER */}
        <div className="w-full max-w-7xl flex flex-col items-center text-center relative z-10">
          {/* HEADINGS */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0f1a17] leading-snug tracking-tight">
            AI-Powered <span className="text-[#6fe6c7]">Face Recognition</span>
            <br /> for Instant UPI Payments
          </h1>

          <p className="text-gray-600 text-lg mt-4 max-w-2xl leading-relaxed">
            Experience next-gen payments using secure AI-based Facial Identity
            Authentication. No OTP. No PIN. Just your face.
          </p>

          {/* ====================== SCAN VISUAL ====================== */}
          <div className="relative mt-16">
            {/* FACE IMAGE (NO SHADOW & NO MESH) */}
            <img
              src="./src/assets/face.png"
              className="w-[360px] md:w-[450px] rounded-3xl object-cover"
            />

            {/* iPHONE GLASS FRAME */}
            <div
              className="
          absolute top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[250px] h-[480px]
          rounded-[45px]
          bg-white/15
          backdrop-blur-md
          border border-white/40
          shadow-[0_0_50px_rgba(0,0,0,0.25)]
          overflow-hidden
        "
            >
              {/* SCAN GLOW */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6fe6c722] to-transparent"></div>

              {/* SCAN LINE */}
              <div className="absolute left-0 w-full h-[4px] bg-[#6fe6c7] rounded-full shadow-[0_0_25px_#6fe6c7] animate-scanLineNew"></div>

              {/* SCANNING TEXT */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-lg font-semibold drop-shadow-lg">
                Scanning Identity…
              </div>
            </div>

            {/* =============== LEFT FLOATING CARDS =============== */}

            {/* ACCURACY */}
            <div
              className="
          absolute left-[-150px] top-[25%]
          bg-white/90 backdrop-blur-xl
          px-6 py-4 rounded-2xl shadow-xl border border-gray-200
          w-[140px]
        "
            >
              <p className="text-sm font-semibold text-[#0e1a17]">Accuracy</p>
              <p className="text-[#6fe6c7] font-bold text-lg">99.9%</p>
            </div>

            {/* AI CONFIDENCE */}
            <div
              className="
          absolute left-[-150px] top-[55%]
          bg-white/90 backdrop-blur-xl
          px-6 py-4 rounded-2xl shadow-xl border border-gray-200
          w-[140px]
        "
            >
              <p className="text-sm font-semibold text-[#0e1a17]">
                AI Confidence
              </p>
              <p className="text-[#6fe6c7] font-bold text-lg">HIGH</p>
            </div>

            {/* =============== RIGHT FLOATING CARDS =============== */}

            {/* SCAN TIME */}
            <div
              className="
          absolute right-[-150px] top-[30%]
          bg-white/90 backdrop-blur-xl
          px-6 py-4 rounded-2xl shadow-xl border border-gray-200
          w-[150px]
        "
            >
              <p className="text-sm font-semibold text-[#0e1a17]">Scan Time</p>
              <p className="text-[#6fe6c7] font-bold text-lg">0.8 sec</p>
            </div>

            {/* ANTI SPOOFING */}
            <div
              className="
          absolute right-[-150px] top-[60%]
          bg-white/90 backdrop-blur-xl
          px-6 py-4 rounded-2xl shadow-xl border border-gray-200
          w-[150px]
        "
            >
              <p className="text-sm font-semibold text-[#0e1a17]">
                Anti-Spoofing
              </p>
              <p className="text-[#6fe6c7] font-bold text-lg">Enabled</p>
            </div>

            {/* PHONE NOTCH */}
            <div className="absolute top-[13%] left-1/2 -translate-x-1/2 w-32 h-6 bg-black/60 rounded-b-3xl"></div>
          </div>

          {/* CTA BUTTON */}
          <button
            onClick={() => setShowAuth(true)}
            className="
        mt-20 px-10 py-4 bg-[#6fe6c7]
        text-[#0e1a17] rounded-xl text-lg font-semibold
        shadow-xl hover:scale-[1.05] transition duration-200
      "
          >
            Start Using FacePay
          </button>
        </div>
      </section>
      {/* ====================== HERO END ====================== */}
      {/* ====================== CLEAN & FIXED AI RADAR GRID ====================== */}
      <section className="w-full py-40 px-4 select-none relative overflow-hidden">
        {/* BACKGROUND GLOW */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute w-[650px] h-[650px] bg-[#d6fff3] blur-[180px] rounded-full left-1/2 -translate-x-1/2 top-20 opacity-40"></div>
        </div>

        {/* TITLE */}
        <h2 className="text-center text-4xl md:text-5xl font-bold text-[#0e1a17]">
          Advanced <span className="text-[#6fe6c7]">AI Capabilities</span>
        </h2>

        <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
          FacePay AI Core powers the world's most secure face-based payment
          experience.
        </p>

        {/* EXTRA SPACING BELOW TEXT (requested) */}
        <div className="mb-60"></div>

        {/* RADAR WRAPPER */}
        <div className="relative flex justify-center items-center">
          {/* RINGS */}
          <div className="absolute w-[500px] h-[500px] rounded-full border border-gray-300/40"></div>
          <div className="absolute w-[350px] h-[350px] rounded-full border border-gray-300/25"></div>
          <div className="absolute w-[200px] h-[200px] rounded-full border border-gray-300/20"></div>

          {/* CENTER AI CORE */}
          <div
            className="
      w-44 h-44 rounded-full bg-white shadow-xl border border-gray-200 
      flex flex-col justify-center items-center
    "
          >
            <h3 className="text-[#0e1a17] font-bold text-xl">FacePay</h3>
            <p className="text-[#6fe6c7] text-sm font-semibold mt-1">AI Core</p>
          </div>

          {/* NODES */}
          {[
            "3D Depth Scan",
            "Anti-Spoof AI",
            "UPI Auto Auth",
            "99.9% Accuracy",
            "Bank Encryption",
            "Fast Match Speed",
            "Neural Face Map",
            "Liveliness Check",
          ].map((label, index) => {
            // Calculate each node’s position on the circle
            const angle = (index * 360) / 8;
            const radius = 260;
            const rad = (angle * Math.PI) / 180;

            const x = radius * Math.cos(rad);
            const y = radius * Math.sin(rad);

            return (
              <div
                key={index}
                className="absolute w-36 text-center"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="w-4 h-4 bg-[#6fe6c7] rounded-full shadow-md mx-auto mb-2"></div>
                <p className="text-gray-700 text-sm font-semibold leading-tight">
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================== HOW FACEPAY WORKS — FUTURISTIC ZIG-ZAG ====================== */}
      <section className="w-full py-36 px-4 select-none">
        <div className="max-w-6xl mx-auto">
          {/* TITLE */}
          <h2 className="text-center text-4xl md:text-5xl font-bold text-[#0e1a17]">
            How <span className="text-[#6fe6c7]">FacePay</span> Works
          </h2>
          <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
            A fast, secure and AI-powered system that completes payments in
            under a second.
          </p>

          {/* TIMELINE CONTAINER */}
          <div className="relative mt-24">
            {/* VERTICAL LINE */}
            <div className="absolute left-1/2 top-0 h-full w-[3px] bg-[#d8f7f0] -translate-x-1/2"></div>

            {/* ========== STEP 1 ========== */}
            <div className="relative mb-24 flex flex-col md:flex-row items-center gap-10">
              {/* LEFT BOX */}
              <div className="w-full md:w-1/2 md:text-right">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 inline-block hover:-translate-y-2 transition">
                  <h3 className="text-2xl font-semibold text-[#0e1a17]">
                    Step 1 — Look at Camera
                  </h3>
                  <p className="text-gray-600 mt-3">
                    FacePay captures your real-time face using 3D depth &
                    liveliness detection.
                  </p>
                </div>
              </div>

              {/* CENTER DOT */}
              <div className="w-10 h-10 bg-[#6fe6c7] rounded-full border-4 border-white shadow-md"></div>

              {/* EMPTY RIGHT */}
              <div className="w-full md:w-1/2"></div>
            </div>

            {/* ========== STEP 2 ========== */}
            <div className="relative mb-24 flex flex-col md:flex-row items-center gap-10">
              {/* EMPTY LEFT */}
              <div className="w-full md:w-1/2"></div>

              {/* CENTER DOT */}
              <div className="w-10 h-10 bg-[#6fe6c7] rounded-full border-4 border-white shadow-md"></div>

              {/* RIGHT BOX */}
              <div className="w-full md:w-1/2">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 inline-block hover:-translate-y-2 transition">
                  <h3 className="text-2xl font-semibold text-[#0e1a17]">
                    Step 2 — AI Verification
                  </h3>
                  <p className="text-gray-600 mt-3">
                    Your face is matched using neural networks, anti-spoof AI &
                    facial mapping.
                  </p>
                </div>
              </div>
            </div>

            {/* ========== STEP 3 ========== */}
            <div className="relative mb-24 flex flex-col md:flex-row items-center gap-10">
              {/* LEFT BOX */}
              <div className="w-full md:w-1/2 md:text-right">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 inline-block hover:-translate-y-2 transition">
                  <h3 className="text-2xl font-semibold text-[#0e1a17]">
                    Step 3 — Auto UPI Auth
                  </h3>
                  <p className="text-gray-600 mt-3">
                    Once verified, FacePay automatically approves the UPI
                    transaction securely.
                  </p>
                </div>
              </div>

              {/* CENTER DOT */}
              <div className="w-10 h-10 bg-[#6fe6c7] rounded-full border-4 border-white shadow-md"></div>

              {/* EMPTY RIGHT */}
              <div className="w-full md:w-1/2"></div>
            </div>

            {/* ========== STEP 4 ========== */}
            <div className="relative flex flex-col md:flex-row items-center gap-10">
              {/* EMPTY LEFT */}
              <div className="w-full md:w-1/2"></div>

              {/* CENTER DOT */}
              <div className="w-10 h-10 bg-[#6fe6c7] rounded-full border-4 border-white shadow-md"></div>

              {/* RIGHT BOX */}
              <div className="w-full md:w-1/2">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-200 inline-block hover:-translate-y-2 transition">
                  <h3 className="text-2xl font-semibold text-[#0e1a17]">
                    Step 4 — Payment Success
                  </h3>
                  <p className="text-gray-600 mt-3">
                    Your payment completes within 0.8 seconds — fast, seamless
                    and secure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ====================== END HOW FACEPAY WORKS ====================== */}

      {/* ====================== FACEPAY SECURITY SECTION ====================== */}
      <section className="w-full py-36 px-4 select-none bg-transparent">
        <div className="max-w-7xl mx-auto">
          {/* TITLE */}
          <h2 className="text-center text-4xl md:text-5xl font-bold text-[#0e1a17]">
            Bank-Grade <span className="text-[#6fe6c7]">Security</span>
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
            FacePay is designed with advanced AI, encryption and fraud detection
            to ensure every transaction is protected — always.
          </p>

          {/* CENTER SHIELD ICON */}
          <div className="mt-20 flex justify-center">
            <div
              className="
        w-40 h-40 rounded-3xl bg-white/60 backdrop-blur-xl
        border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.12)]
        flex items-center justify-center text-7xl
      "
            >
              🛡️
            </div>
          </div>

          {/* 4 SECURITY CARDS */}
          <div
            className="
      mt-20 grid grid-cols-1 md:grid-cols-2 gap-10
    "
          >
            {/* CARD 1 */}
            <div
              className="
        bg-white/70 backdrop-blur-xl p-10 rounded-3xl
        border border-gray-200 shadow-lg
        hover:-translate-y-2 hover:shadow-2xl transition cursor-default
      "
            >
              <h3 className="text-2xl font-semibold text-[#0e1a17]">
                AES-256 Encryption
              </h3>
              <p className="text-gray-600 mt-3">
                All biometric data is secured using military-grade encryption
                stored safely in FacePay secure vaults.
              </p>
            </div>

            {/* CARD 2 */}
            <div
              className="
        bg-white/70 backdrop-blur-xl p-10 rounded-3xl
        border border-gray-200 shadow-lg
        hover:-translate-y-2 hover:shadow-2xl transition cursor-default
      "
            >
              <h3 className="text-2xl font-semibold text-[#0e1a17]">
                Anti-Spoof AI System
              </h3>
              <p className="text-gray-600 mt-3">
                FacePay prevents spoofing using 3D depth scans, liveliness
                checks, and real-time neural fraud detection.
              </p>
            </div>

            {/* CARD 3 */}
            <div
              className="
        bg-white/70 backdrop-blur-xl p-10 rounded-3xl
        border border-gray-200 shadow-lg
        hover:-translate-y-2 hover:shadow-2xl transition cursor-default
      "
            >
              <h3 className="text-2xl font-semibold text-[#0e1a17]">
                Zero PIN / OTP Exposure
              </h3>
              <p className="text-gray-600 mt-3">
                No PIN or OTP means no interception risks — your face is your
                only key to payments.
              </p>
            </div>

            {/* CARD 4 */}
            <div
              className="
        bg-white/70 backdrop-blur-xl p-10 rounded-3xl
        border border-gray-200 shadow-lg
        hover:-translate-y-2 hover:shadow-2xl transition cursor-default
      "
            >
              <h3 className="text-2xl font-semibold text-[#0e1a17]">
                End-to-End Secure UPI Flow
              </h3>
              <p className="text-gray-600 mt-3">
                All payments follow certified UPI and banking protocols for
                guaranteed protection and reliability.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ====================== END FACEPAY SECURITY SECTION ====================== */}
      {/* ====================== FACEPAY FAQ SECTION ====================== */}
      <section className="w-full py-36 px-4 select-none">
        <div className="max-w-5xl mx-auto">
          {/* TITLE */}
          <h2 className="text-center text-4xl md:text-5xl font-bold text-[#0e1a17]">
            Frequently Asked <span className="text-[#6fe6c7]">Questions</span>
          </h2>

          <p className="text-center text-gray-600 mt-3 max-w-xl mx-auto">
            Everything you need to know before using FacePay.
          </p>

          {/* FAQ ACCORDION */}
          <div className="mt-16 space-y-6">
            {[
              {
                q: "Is FacePay secure for UPI transactions?",
                a: "Yes! FacePay uses 3D depth scans, liveliness detection, and AES-256 encryption to ensure 99.9% secure payments.",
              },
              {
                q: "Do I need OTP or PIN for payments?",
                a: "No. Once your face is verified, UPI payments are auto-authorized without OTP or PIN using AI authentication.",
              },
              {
                q: "Can someone use my photo or video to spoof FacePay?",
                a: "Impossible. FacePay’s anti-spoofing engine blocks fake photos, videos, masks, and deepfake attempts instantly.",
              },
              {
                q: "Does FacePay store my face data?",
                a: "Your facial data is encrypted and stored securely. It is never shared or accessible publicly.",
              },
              {
                q: "On which devices can I use FacePay?",
                a: "All modern Android and iOS devices with a front camera and internet connection support FacePay.",
              },
            ].map((item, index) => (
              <details
                key={index}
                className="
            group bg-white/60 backdrop-blur-xl
            border border-gray-200 rounded-2xl
            shadow-md p-6 cursor-pointer
            transition
          "
              >
                {/* QUESTION */}
                <summary
                  className="
              text-lg font-semibold text-[#0e1a17] flex items-center justify-between
              list-none
            "
                >
                  {item.q}

                  {/* PLUS → MINUS ICON */}
                  <span
                    className="
                transition-transform duration-300
                group-open:rotate-45
                text-[#6fe6c7] text-3xl leading-none
              "
                  >
                    +
                  </span>
                </summary>

                {/* ANSWER */}
                <p className="text-gray-600 mt-4 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* ====================== END FAQ SECTION ====================== */}
      {/* ====================== FACEPAY FOOTER ====================== */}
      <footer className="w-full bg-[#0e1a17] text-white py-20 px-6 select-none">
        <div className="max-w-7xl mx-auto">
          {/* TOP GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* COLUMN 1 — BRAND */}
            <div>
              <h3 className="text-3xl font-extrabold tracking-wide">
                FACE<span className="text-[#6fe6c7]">PAY</span>
              </h3>
              <p className="text-gray-400 mt-4 leading-relaxed max-w-sm">
                AI-powered face recognition payments with extreme security and
                frictionless speed.
              </p>

              {/* SOCIAL ICONS */}
              <div className="flex gap-5 mt-6">
                <a
                  href="#"
                  className="text-[#6fe6c7] text-2xl hover:scale-110 transition"
                >
                  🌐
                </a>
                <a
                  href="#"
                  className="text-[#6fe6c7] text-2xl hover:scale-110 transition"
                >
                  🐦
                </a>
                <a
                  href="#"
                  className="text-[#6fe6c7] text-2xl hover:scale-110 transition"
                >
                  📸
                </a>
              </div>
            </div>

            {/* COLUMN 2 — QUICK LINKS */}
            <div>
              <h4 className="text-xl font-semibold text-[#6fe6c7]">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-3 text-gray-300">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#howitworks" className="hover:text-white transition">
                    How it Works
                  </a>
                </li>
                <li>
                  <a href="#security" className="hover:text-white transition">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-white transition">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 3 — LEGAL */}
            <div>
              <h4 className="text-xl font-semibold text-[#6fe6c7]">Legal</h4>
              <ul className="mt-4 space-y-3 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Data Protection
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="w-full h-[1px] bg-gray-700 my-14"></div>

          {/* BOTTOM COPYRIGHT */}
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} FacePay — All Rights Reserved.</p>
          </div>
        </div>
      </footer>
      {/* ====================== END FACEPAY FOOTER ====================== */}

      {/* ====================== END RADAR GRID ====================== */}

      {/* POPUP */}
      <ModalAuth isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </div>
  );
}
