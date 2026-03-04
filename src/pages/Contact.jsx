import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulasi pengiriman pesan
    console.log("Form Data:", formData);
    setSubmitted(true);

    // Reset form setelah submit
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    // Kembali ke false setelah beberapa detik (opsional)
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white min-h-screen p-8">
      {/* Tombol Kembali */}
      <button
        onClick={() => (window.location.href = "/beranda")}
        className="text-lg font-semibold underline mb-4"
      >
        ← Kembali ke Beranda
      </button>

      <h1 className="text-3xl font-bold mb-6">Hubungi Kami</h1>

      {/* Formulir Kontak */}
      <div className="bg-white text-black p-6 rounded-lg shadow-lg max-w-lg mx-auto">
        {submitted ? (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-green-500">
              Pesan berhasil dikirim!
            </h2>
            <p>Terima kasih telah menghubungi kami. Kami akan segera merespons.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block font-semibold mb-2">
                Nama
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Masukkan email Anda"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="subject" className="block font-semibold mb-2">
                Subjek
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Judul pesan Anda"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="block font-semibold mb-2">
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Tulis pesan Anda di sini"
                rows="4"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
            >
              Kirim Pesan
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
