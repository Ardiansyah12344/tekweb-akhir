import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, paymentMethod, bank, totalAmount } = location.state || {};
  
  const [paymentStatus, setPaymentStatus] = useState('pending');
  const [qrCodeExpiry, setQrCodeExpiry] = useState(5); // QRIS expiry in minutes
  
  const totalWithShipping = totalAmount + 10000; // Add shipping fee

  // Function to save order to localStorage
  const saveOrderToLocalStorage = (orderData) => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    storedOrders.push(orderData);
    localStorage.setItem("orders", JSON.stringify(storedOrders));
  };

  // Handle payment completion
  const handlePaymentComplete = () => {
    setPaymentStatus('completed');
    
    // Simulate order data after successful payment
    const orderData = {
      orderId: `ORD-${new Date().getTime()}`, // Generate unique order ID
      date: new Date().toLocaleDateString(),
      items: cartItems.map(item => ({ name: item.name, quantity: item.quantity, price: item.price })),
      totalAmount: totalAmount + 10000, // Total amount with shipping fee
      paymentMethod: paymentMethod,
      paymentStatus: 'Paid'
    };

    // Save order data after payment is completed
    saveOrderToLocalStorage(orderData);
  };

  useEffect(() => {
    if (paymentMethod === 'qris') {
      const timer = setInterval(() => {
        if (qrCodeExpiry > 0) {
          setQrCodeExpiry(qrCodeExpiry - 1);
        } else {
          clearInterval(timer);
        }
      }, 60000); // Decrease the timer by 1 minute every minute
      return () => clearInterval(timer); // Clean up interval on unmount
    }
  }, [qrCodeExpiry, paymentMethod]);

  const renderPaymentMethodDetails = () => {
    switch (paymentMethod) {
      case 'cod':
        return (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">Pesanan Telah Dibuat</h2>
            <p className="text-green-500">Pesanan Anda akan segera diproses. Pembayaran dilakukan di tempat (COD).</p>
            <button
              onClick={() => navigate('/pesanan-saya')}
              className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
            >
              Lihat Pesanan Saya
            </button>
          </div>
        );
      case 'bankTransfer':
        return (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">Transfer Bank</h2>
            <p>Silakan lakukan transfer ke nomor rekening yang dipilih:</p>
            <div className="font-bold mt-4">
              {bank === 'bca' && <p>Bank BCA: 123-456-7890</p>}
              {bank === 'mandiri' && <p>Bank Mandiri: 987-654-3210</p>}
              {bank === 'bni' && <p>Bank BNI: 111-222-3333</p>}
              {bank === 'bri' && <p>Bank BRI: 444-555-6666</p>}
            </div>
            <button
              onClick={handlePaymentComplete}
              className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
            >
              Tandai Pembayaran Selesai
            </button>
          </div>
        );
      case 'qris':
        return (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">QRIS Pembayaran</h2>
            <p>Scan QRIS berikut untuk melakukan pembayaran:</p>
            <div className="bg-gray-200 p-6 rounded-lg mt-4">
              <img
                src={`https://qris.id/homepage/images/assets/pay/services-center/qris/new.jpg`} 
                alt="QRIS"
                className="mx-auto mb-4"
                style={{ width: '150px', height: '150px' }}
              />
              <p className="text-sm text-gray-500">Berlaku hingga: {qrCodeExpiry} menit</p>
            </div>
            {qrCodeExpiry === 0 ? (
              <div className="text-red-500 mt-4">Waktu pembayaran telah habis.</div>
            ) : (
              <button
                onClick={handlePaymentComplete}
                className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
              >
                Tandai Pembayaran Selesai
              </button>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white min-h-screen p-8">
      <button
        onClick={() => navigate('/beranda')}
        className="text-lg font-semibold underline mb-4"
      >
        ← Kembali ke Beranda
      </button>

      <h1 className="text-3xl font-bold mb-6">Pembayaran</h1>

      {/* Rincian Pesanan */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Rincian Pesanan</h2>
        {cartItems && cartItems.length > 0 && cartItems.map((item, index) => (
          <div key={index} className="flex justify-between mb-2">
            <span>{item.name} (x{item.quantity})</span>
            <span>Rp{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}
      </div>

      {/* Total Pembayaran */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <div className="flex justify-between mb-2">
          <span>Total Barang</span>
          <span>Rp{totalAmount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Ongkir</span>
          <span>Rp10.000</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>Total Bayar</span>
          <span>Rp{totalWithShipping.toLocaleString()}</span>
        </div>
      </div>

      {/* Payment Status */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg">
        {paymentStatus === 'pending' ? renderPaymentMethodDetails() : (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">Pesanan Telah Dibuat</h2>
            <p className="text-green-500">Terima kasih, pembayaran Anda berhasil.</p>
            <button
              onClick={() => navigate('/pesanan-saya')}
              className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700"
            >
              Lihat Pesanan Saya
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
