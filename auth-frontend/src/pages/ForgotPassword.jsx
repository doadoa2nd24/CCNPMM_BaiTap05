import { useState } from "react";
import { forgotPassword } from "../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await forgotPassword({ email });
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-yellow-100 to-yellow-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-lg transition duration-200 font-medium"
        >
          Send Reset Link
        </button>

        {msg && (
          <p className="mt-4 text-sm text-center text-gray-700 bg-yellow-50 p-2 rounded">
            {msg}
          </p>
        )}

        <p className="mt-6 text-sm text-center text-gray-600">
          Remember your password?{" "}
          <a href="/login" className="text-yellow-600 font-medium hover:underline">
            Back to Login
          </a>
        </p>
      </form>
    </div>
  );
}
