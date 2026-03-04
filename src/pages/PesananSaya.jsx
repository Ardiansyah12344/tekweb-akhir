import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PesananSaya = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Ambil data pesanan dari localStorage
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  return (
    <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white min-h-screen p-8">
      {/* Tombol Kembali */}
      <button
        onClick={() => navigate('/beranda')}
        className="text-lg font-semibold underline mb-4"
      >
        ← Kembali ke Beranda
      </button>

      <h1 className="text-3xl font-bold mb-6">Pesanan Saya</h1>

      {/* Daftar Pesanan */}
      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white text-black p-4 rounded-lg shadow-lg"
            >
              <div className="mb-2">
                <h2 className="text-xl font-bold">
                  Pesanan #{order.orderId}
                </h2>
                <p className="text-gray-600">Tanggal: {order.date}</p>
              </div>

              <div className="mb-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between mb-1">
                    <span>
                      {item.name} (x{item.quantity})
                    </span>
                    <span>Rp{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between font-bold mt-4">
                <span>Total</span>
                <span>Rp{order.totalAmount.toLocaleString()}</span>
              </div>

              <div className="mt-4">
                <span
                  className={`inline-block px-3 py-1 rounded ${
                    order.paymentStatus === 'Paid'
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                  }`}
                >
                  {order.paymentStatus === 'Paid' ? 'Lunas' : 'Belum Lunas'}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-xl">Belum ada pesanan.</p>
      )}
    </div>
  );
};

export default PesananSaya;
