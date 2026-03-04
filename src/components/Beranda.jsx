import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Beranda = () => {
  // State untuk mengelola pengiriman form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  const handleLogout = () => {
    setShowLogoutConfirmation(true);
  };

  const handleConfirmLogout = (confirm) => {
    if (confirm) {
      navigate("/"); // Arahkan ke halaman login
    } else {
      setShowLogoutConfirmation(false);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Header / Navbar */}
      <nav className="bg-blue-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">E Smartshop</h1>
          <ul className="flex space-x-6">
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:underline">
                Products
              </Link>
            </li>
            <li>
              <Link to="/pesanan-saya" className="hover:underline">
                Pesanan Saya
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="hover:underline">
                Log Out
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white text-center py-24">
        <h2 className="text-4xl font-bold">Welcome to E Smartshop</h2>
        <p className="mt-4 text-xl">Your one-stop shop for the latest electronics!</p>
        <Link
          to="/products"
          className="mt-6 inline-block bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-500"
        >
          Shop Now
        </Link>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-700 mb-10">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl">
              <img
                src="https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437084.jpg"
                alt="Smartphone"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">Smartphone</h3>
                <Link
                  to="/products"
                  className="mt-4 inline-block bg-orange-500 text-white py-2 px-6 rounded-lg hover:bg-orange-400 transition"
                >
                  Buy Now
                </Link>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl">
              <img
                src="https://img.freepik.com/free-photo/still-life-books-versus-technology_23-2150062920.jpg"
                alt="Laptop"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">Laptop</h3>
                <Link
                  to="/products"
                  className="mt-4 inline-block bg-orange-500 text-white py-2 px-6 rounded-lg hover:bg-orange-400 transition"
                >
                  Buy Now
                </Link>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-xl">
              <img
                src="https://img.freepik.com/free-photo/hand-holding-photo-camera_23-2150630632.jpg"
                alt="Camera"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">Camera</h3>
                <Link
                  to="/products"
                  className="mt-4 inline-block bg-orange-500 text-white py-2 px-6 rounded-lg hover:bg-orange-400 transition"
                >
                  Buy Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-700 mb-10">About Us</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            At E Smartshop, we are dedicated to providing our customers with the best products and
            exceptional service. Our goal is to make technology accessible and affordable for
            everyone.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-700 mb-10">Contact Us</h2>
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your Name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Your Email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Your Message"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows="4"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <p className="text-lg font-semibold mb-4">Apakah Anda ingin keluar?</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => handleConfirmLogout(true)}
                className="bg-red-600 text-white py-2 px-6 rounded-lg hover:bg-red-500"
              >
                Ya
              </button>
              <button
                onClick={() => handleConfirmLogout(false)}
                className="bg-gray-300 text-gray-700 py-2 px-6 rounded-lg hover:bg-gray-400"
              >
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 text-center">
        <p>&copy; 2024 E Smartshop. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Beranda;
