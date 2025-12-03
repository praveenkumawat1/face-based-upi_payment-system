import React, { useState } from "react";

export default function ModalAuth({ isOpen, onClose }) {
  const [mode, setMode] = useState("login");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-popup">
        {/* Animation */}
        <style>{`
          @keyframes popup {
            0% { opacity:0; transform: scale(0.9); }
            100% { opacity:1; transform: scale(1); }
          }
          .animate-popup {
            animation: popup .25s ease-out;
          }
        `}</style>

        {/* HEADER */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-2xl font-semibold text-[#29463d]">
            {mode === "login" ? "Login" : "Create Account"}
          </h2>
          <button
            className="text-gray-500 text-xl hover:text-black"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* FORM */}
        <form className="space-y-4">
          {/* FULL NAME (only for signup) */}
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border rounded-lg outline-none"
            />
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg outline-none"
          />

          {/* PHONE (signup only) */}
          {mode === "signup" && (
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-3 border rounded-lg outline-none"
            />
          )}

          {/* PASSWORD */}
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 border rounded-lg outline-none"
            />
            <span
              className="absolute right-4 top-3 cursor-pointer text-sm text-gray-500"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? "Hide" : "Show"}
            </span>
          </div>

          {/* CONFIRM PASSWORD (signup only) */}
          {mode === "signup" && (
            <div className="relative">
              <input
                type={showConfirmPass ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full p-3 border rounded-lg outline-none"
              />
              <span
                className="absolute right-4 top-3 cursor-pointer text-sm text-gray-500"
                onClick={() => setShowConfirmPass(!showConfirmPass)}
              >
                {showConfirmPass ? "Hide" : "Show"}
              </span>
            </div>
          )}

          {/* REMEMBER ME (login only) */}
          {mode === "login" && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>
              <button className="text-[#6fe6c7] font-medium">
                Forgot Password?
              </button>
            </div>
          )}

          {/* TERMS (signup only) */}
          {mode === "signup" && (
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" />I agree to the Terms & Privacy Policy
            </label>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full bg-[#6fe6c7] py-3 rounded-lg font-semibold text-[#0f2b23] hover:opacity-90"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>

          {/* GOOGLE BUTTON */}
          <button
            type="button"
            className="w-full py-2 border rounded-lg font-medium text-gray-600 hover:bg-gray-100"
          >
            Continue with Google
          </button>

          {/* FACE LOGIN (login only) */}
          {mode === "login" && (
            <button
              type="button"
              className="w-full py-2 mt-1 border rounded-lg font-medium text-gray-600 hover:bg-gray-100"
            >
              Login with Face ID
            </button>
          )}
        </form>

        {/* SWITCH LOGIN ↔ SIGNUP */}
        <p className="mt-4 text-center text-sm text-gray-600">
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-[#6fe6c7] font-semibold cursor-pointer"
          >
            {mode === "login" ? "Signup" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
