import { useState } from "react";
import { Link, useNavigate  } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  Code2,
  Globe,
  Cloud,
  Settings,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { auth } from "../firebase";

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setError("");

      // Create a new Firebase account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password,
      );

      // Save the user's name in Firebase profile
      await updateProfile(userCredential.user, {
        displayName: formData.name,
      });
      await signOut(auth);

      navigate("/login");
      console.log("User registered successfully!");
      console.log(userCredential.user);

      // Redirect after successful registration
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error);

      setError(error.message);
    }
  };
const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#fffdf5] flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-yellow-100 md:min-h-[calc(100vh-2rem)]">
        {/* LEFT SIDE - DESIGN */}
        <div className="relative overflow-hidden bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[360px] md:min-h-0">
          {/* Background Decorations */}
          <div className="absolute -top-24 -right-20 w-64 h-64 bg-white/20 rounded-full"></div>

          <div className="absolute -bottom-32 -left-20 w-72 h-72 bg-orange-500/20 rounded-full"></div>

          {/* Dots */}
          <div className="absolute top-8 right-8 grid grid-cols-5 gap-2 opacity-40">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-white"
              ></span>
            ))}
          </div>

          {/* Branding */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-black text-yellow-400 p-2.5 rounded-xl">
                <Code2 size={23} />
              </div>

              <span className="text-lg font-extrabold text-gray-900">
                Modern IT Services
              </span>
            </div>

            <div className="mt-8 lg:mt-10">
              <span className="inline-flex items-center gap-2 bg-white/30 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-900">
                <Sparkles size={14} />
                Start Your Journey
              </span>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mt-4 leading-tight">
                Create Your
                <br />
                Digital
                <br />
                <span className="text-white">Presence.</span>
              </h2>

              <p className="mt-3 text-gray-800 text-sm leading-relaxed max-w-xs">
                Join us and take the first step towards innovative digital
                experiences and smarter business solutions.
              </p>
            </div>
          </div>

          {/* Laptop Illustration */}
          <div className="relative z-10 mt-6">
            <div className="relative mx-auto max-w-[270px]">
              <div className="bg-gray-900 rounded-t-xl p-4 border-4 border-gray-700 shadow-xl">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-2 h-2 rounded-full bg-red-400"></span>
                  <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                  <span className="w-2 h-2 rounded-full bg-green-400"></span>
                </div>

                <div className="flex items-center justify-center py-2">
                  <Code2
                    size={65}
                    className="text-yellow-400"
                    strokeWidth={1.3}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="h-1 bg-yellow-400 rounded-full w-3/4"></div>
                  <div className="h-1 bg-blue-400 rounded-full w-1/2"></div>
                  <div className="h-1 bg-pink-400 rounded-full w-2/3"></div>
                </div>
              </div>

              <div className="h-3 bg-gray-700 rounded-b-xl"></div>
              <div className="h-1.5 w-1/3 mx-auto bg-gray-500 rounded-b-lg"></div>

              {/* Floating Icons */}
              <div className="absolute -top-7 -left-7 bg-white p-2.5 rounded-xl shadow-lg text-blue-600">
                <Globe size={21} />
              </div>

              <div className="absolute top-0 -right-7 bg-white p-2.5 rounded-xl shadow-lg text-purple-600">
                <Cloud size={21} />
              </div>

              <div className="absolute -bottom-2 -right-5 bg-white p-2 rounded-xl shadow-lg text-orange-500">
                <Settings size={20} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 mt-5 hidden md:flex items-center justify-between text-gray-800 text-xs font-medium">
            <span>Innovation • Technology • Growth</span>
            <ArrowUpRight size={18} />
          </div>
        </div>

        {/* RIGHT SIDE - REGISTER FORM */}
        <div className="flex items-center justify-center p-5 sm:p-7 lg:p-9">
          <div className="w-full max-w-sm">
            <div className="text-center mb-5">
              <div className="mx-auto mb-3 w-11 h-11 flex items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                <User size={23} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Create Account
              </h1>

              <p className="text-gray-500 mt-1.5 text-sm">
                Join us and get started!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Full Name
                </label>

                <div className="flex items-center border border-gray-200 rounded-xl px-3 focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100 transition">
                  <User size={18} className="text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full p-2.5 text-sm outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Email Address
                </label>

                <div className="flex items-center border border-gray-200 rounded-xl px-3 focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100 transition">
                  <Mail size={18} className="text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full p-2.5 text-sm outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Password
                </label>

                <div className="flex items-center border border-gray-200 rounded-xl px-3 focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100 transition">
                  <LockKeyhole size={18} className="text-gray-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create password"
                    required
                    minLength={6}
                    className="w-full p-2.5 text-sm outline-none bg-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-500 hover:text-yellow-600 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">
                  Confirm Password
                </label>

                <div className="flex items-center border border-gray-200 rounded-xl px-3 focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100 transition">
                  <LockKeyhole size={18} className="text-gray-400" />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    minLength={6}
                    className="w-full p-2.5 text-sm outline-none bg-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-gray-500 hover:text-yellow-600 transition"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Password Error */}
              {error && (
                <p className="text-red-500 text-xs font-medium">{error}</p>
              )}

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg mt-2"
              >
                Create Account
              </button>
            </form>

            <p className="text-center text-gray-600 mt-5 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-yellow-700 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;