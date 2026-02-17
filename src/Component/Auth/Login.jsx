import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [toast, setToast] = useState({ show: false, message: "", type: "info" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const showToast = (message, type = "info") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "info" }), 3000);
  };

  const isValidPhone = (num) => {
    if (num.length !== 10) return false;
    if (num[0] < "6" || num[0] > "9") return false;
    return /^\d{10}$/.test(num);
  };

  const requestOtp = () => {
    const input = phone.trim();
    if (!input) {
      showToast("Please enter your mobile number", "error");
      return;
    }
    if (!isValidPhone(input)) {
      showToast("Enter a valid 10-digit mobile number", "error");
      return;
    }
    sessionStorage.setItem("userNumber", input);
    showToast("OTP sent! Redirecting...", "success");
    setTimeout(() => {
      login();
      navigate("/", { replace: true });
    }, 1200);
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 sm:p-6">
        <div className="w-full max-w-[900px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
          <div className="hidden lg:flex flex-col justify-center gap-4 bg-gradient-to-br from-blue-600 to-blue-800 text-blue-100 p-8 sm:p-10">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Login</h1>
            <p className="text-sm sm:text-base text-blue-200">
              Get access to your Orders, Wishlist and Recommendations.
            </p>
            <div className="flex justify-center mt-3">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white/20 flex items-center justify-center text-4xl sm:text-5xl">
                👤
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 p-6 sm:p-8 md:p-10">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Enter your mobile number
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm text-gray-500">Mobile Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className="border-0 border-b-2 border-gray-200 py-2 text-base text-gray-900 outline-none focus:border-blue-600 transition-colors bg-transparent"
                />
              </div>

              <p className="text-xs text-gray-500 leading-relaxed">
                By continuing, you agree to Velora’s{" "}
                <span className="text-blue-600 cursor-pointer">Terms of Use</span> and{" "}
                <span className="text-blue-600 cursor-pointer">Privacy Policy</span>.
              </p>

              <button
                type="button"
                onClick={requestOtp}
                className="w-full py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-500/40 transition-colors"
              >
                Request OTP
              </button>
            </div>

            <p className="text-sm text-center text-gray-500 mt-1">
              New to Velora?{" "}
              <span className="text-blue-600 font-medium cursor-pointer">Create an account</span>
            </p>
          </div>
        </div>
      </div>

      {toast.show && (
        <div
          className={`fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-lg border-l-4 ${
            toast.type === "success"
              ? "border-green-500"
              : toast.type === "error"
              ? "border-red-500"
              : "border-blue-500"
          }`}
        >
          <span className="text-xl">
            {toast.type === "success" ? "✅" : toast.type === "error" ? "❌" : "ℹ️"}
          </span>
          <span className="text-sm text-gray-900">{toast.message}</span>
        </div>
      )}
    </>
  );
};

export default Login;
