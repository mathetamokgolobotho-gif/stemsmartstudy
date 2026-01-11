import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, handle authentication here
    navigate("/grade-selection");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 sm:mb-12 text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <BookOpen className="h-6 sm:h-7 w-6 sm:w-7 text-teal-500" />
            <span className="text-xl sm:text-2xl text-white">STEM SmartStudy</span>
          </Link>
          <p className="text-sm sm:text-base text-gray-400">Grade 12 Life Science</p>
        </div>

        {/* Auth Form */}
        <div className="rounded-xl bg-[#18181b] p-6 sm:p-8">
          <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl text-white">
            {isLogin ? "Welcome back" : "Create account"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full rounded-lg bg-[#27272a] px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-white outline-none ring-1 ring-gray-700 transition-all focus:ring-2 focus:ring-teal-500"
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-gray-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full rounded-lg bg-[#27272a] px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-white outline-none ring-1 ring-gray-700 transition-all focus:ring-2 focus:ring-teal-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm text-gray-300">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                className="w-full rounded-lg bg-[#27272a] px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-white outline-none ring-1 ring-gray-700 transition-all focus:ring-2 focus:ring-teal-500"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-teal-500 py-2 sm:py-3 text-sm sm:text-base text-white transition-colors hover:bg-teal-600"
            >
              {isLogin ? "Sign in" : "Create account"}
            </button>
          </form>

          <div className="mt-4 sm:mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-gray-400 hover:text-teal-500 transition-colors"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Sign in"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
