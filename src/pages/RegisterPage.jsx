import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    if (!password.trim()) return;

    try {
      setIsLoading(true);
      if (password !== confirmPassword) {
        setError("Password do not match");
        toast.error("Passwords do not match");
        return;
      }
      await axios.post("http://localhost:3000/auth/register", {
        email,
        password,
      });
      navigate("/login");
      setEmail("");
      setPassword("");
      setconfirmPassword("");
      toast.success("Account created");
    } catch (error) {
      const message = error.response?.data?.message ?? error.message;
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Register</h1>
          {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              value={email}
              disabled={isLoading}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="evan@test.com"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              value={password}
              disabled={isLoading}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              value={confirmPassword}
              disabled={isLoading}
              onChange={(e) => setconfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button
            className="w-full bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
