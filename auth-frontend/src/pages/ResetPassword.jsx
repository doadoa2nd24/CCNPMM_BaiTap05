import { useState } from "react";
import { useParams } from "react-router-dom";
import { resetPassword } from "../services/api";

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await resetPassword(token, { password });
      setMsg(res.data.message);
    } catch (err) {
      setMsg(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-purple-100 to-purple-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="Enter your new password"
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-lg transition duration-200 font-medium"
        >
          Reset Password
        </button>

        {msg && (
          <p className="mt-4 text-sm text-center text-gray-700 bg-purple-50 p-2 rounded">
            {msg}
          </p>
        )}

        <p className="mt-6 text-sm text-center text-gray-600">
          Remembered your password?{" "}
          <a href="/login" className="text-purple-600 font-medium hover:underline">
            Back to Login
          </a>
        </p>
      </form>
    </div>
  );
}
