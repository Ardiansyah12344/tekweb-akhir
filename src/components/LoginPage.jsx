import React, { useState, useEffect } from "react";

const LoginPage = () => {
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Load users from JSON file
  useEffect(() => {
    fetch("/users.json") // Pastikan file users.json ada di folder public
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error loading users:", error));
  }, []);

  // Handle form submission
  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find((u) => u.email === email && u.password === password);

    if (user) {
      setError("");
      alert("Login successful!");
      window.location.href = "/beranda"; // Redirect ke halaman beranda
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg max-w-4xl w-full flex overflow-hidden fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {/* Left Section */}
        <div className="bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 w-1/2 flex flex-col justify-center p-8 text-white">
          <h1 className="text-3xl font-semibold mb-4">Simplify management with our dashboard.</h1>
          <p className="text-base mb-6">
            Simplify your e-commerce management with our user-friendly admin dashboard.
          </p>
          <div className="flex items-center justify-start mt-6 space-x-6">
            <img
              src="https://img.icons8.com/?size=100&id=1M7FNqPBvgXS&format=png&color=000000"
              alt="User 1"
              className="w-20 h-20 rounded-full shadow-md"
            />
            <img
              src="https://img.icons8.com/?size=100&id=xZiTPdO57ltQ&format=png&color=000000"
              alt="User 2"
              className="w-20 h-20 rounded-full shadow-md"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 flex flex-col justify-center items-center p-8">
          <div className="flex flex-col items-center mb-6">
            <img
              src="https://img.icons8.com/?size=100&id=6sxSttZasBUs&format=png&color=000000"
              alt="Logo"
              className="w-16 h-16 mb-4"
            />
            <h1 className="text-2xl font-semibold">E Smartshop</h1>
          </div>

          <h2 className="text-2xl font-semibold mb-3 text-center text-gray-700">Welcome Back</h2>
          <p className="text-gray-600 mb-6 text-center">Please login to your account</p>

          <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
            <div className="mb-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mb-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Enter your password"
                required
              />
            </div>
            <div className="flex justify-between items-center mb-4">
              <button
                type="button"
                className="text-sm text-gray-500 hover:underline bg-transparent border-none cursor-pointer"
                onClick={() => alert("Forgot password clicked")}
              >
                Forgot password?
              </button>
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Login
            </button>
          </form>

          <div className="flex items-center justify-center mt-6 w-full">
            <hr className="flex-1 border-gray-300" />
            <span className="px-4 text-gray-500 text-sm">Or Login with</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          <div className="flex items-center justify-center mt-4 space-x-6">
            <button className="flex items-center bg-gray-100 py-2 px-4 rounded-lg hover:bg-gray-200 transition">
              <img
                src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000"
                alt="Google"
                className="w-6 h-6 mr-2"
              />
              Google
            </button>
            <button className="flex items-center bg-gray-100 py-2 px-4 rounded-lg hover:bg-gray-200 transition">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
                alt="Facebook"
                className="w-6 h-6 mr-2"
              />
              Facebook
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don’t have an account?{" "}
            <button
              type="button"
              className="text-orange-500 hover:underline bg-transparent border-none cursor-pointer"
              onClick={() => alert("Signup clicked")}
            >
              Signup
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
