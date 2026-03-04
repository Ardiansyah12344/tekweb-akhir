import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = location.state?.cartItems || [];

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [showBankDropdown, setShowBankDropdown] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');
  const [sellerMessage, setSellerMessage] = useState('');

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePaymentMethodChange = (method) => {
    setSelectedPaymentMethod(method);
    setShowBankDropdown(method === 'bankTransfer');
  };

  const handlePlaceOrder = () => {
    navigate('/payment', {
      state: {
        cartItems,
        paymentMethod: selectedPaymentMethod,
        bank: selectedBank,
        voucherCode,
        sellerMessage,
        totalAmount,
      },
    });
  };

  return (
    <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white min-h-screen p-8">
      <button
        onClick={() => navigate('/products')}
        className="text-lg font-semibold underline mb-4"
      >
        ← Back to Products
      </button>

      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {/* Alamat Pengiriman */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Alamat Pengiriman</h2>
        <p>Nama: John Doe</p>
        <p>Alamat: Jl. Contoh No.123, Jakarta</p>
        <p>Kode Pos: 12345</p>
      </div>

      {/* Produk di Keranjang */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Produk di Keranjang</h2>
        {cartItems.length === 0 ? (
          <p className="text-center">Keranjang kosong</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="flex justify-between mb-2">
              <span>{item.name} (x{item.quantity})</span>
              <span>Rp{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))
        )}
      </div>

      {/* Voucher dan Pesan */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Voucher</h2>
        <input
          type="text"
          placeholder="Masukkan kode voucher"
          className="w-full border border-gray-300 rounded-lg p-2 mb-4"
          value={voucherCode}
          onChange={(e) => setVoucherCode(e.target.value)}
        />
        <h2 className="text-xl font-semibold mb-2">Pesan untuk Penjual</h2>
        <textarea
          placeholder="Tambahkan pesan untuk penjual"
          className="w-full border border-gray-300 rounded-lg p-2"
          value={sellerMessage}
          onChange={(e) => setSellerMessage(e.target.value)}
        />
      </div>

      {/* Rincian Pembayaran */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Rincian Pembayaran</h2>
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
          <span>Rp{(totalAmount + 10000).toLocaleString()}</span>
        </div>
      </div>

      {/* Metode Pembayaran */}
      <div className="bg-white text-black p-4 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Metode Pembayaran</h2>
        <div className="space-y-4">
          <div>
            <input
              type="radio"
              id="cod"
              name="paymentMethod"
              value="cod"
              onChange={() => handlePaymentMethodChange('cod')}
              className="mr-2"
            />
            <label htmlFor="cod">Bayar di Tempat (COD)</label>
          </div>
          <div>
            <input
              type="radio"
              id="bankTransfer"
              name="paymentMethod"
              value="bankTransfer"
              onChange={() => handlePaymentMethodChange('bankTransfer')}
              className="mr-2"
            />
            <label htmlFor="bankTransfer">Transfer Bank</label>
            {showBankDropdown && (
              <select
                value={selectedBank}
                onChange={(e) => setSelectedBank(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 mt-2"
              >
                <option value="">Pilih Bank</option>
                <option value="bca">BCA</option>
                <option value="mandiri">Mandiri</option>
                <option value="bni">BNI</option>
                <option value="bri">BRI</option>
              </select>
            )}
          </div>
          <div>
            <input
              type="radio"
              id="qris"
              name="paymentMethod"
              value="qris"
              onChange={() => handlePaymentMethodChange('qris')}
              className="mr-2"
            />
            <label htmlFor="qris">QRIS</label>
          </div>
        </div>
      </div>

      {/* Tombol Buat Pesanan */}
      <button
        onClick={handlePlaceOrder}
        className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700"
      >
        Buat Pesanan
      </button>
    </div>
  );
};

export default Checkout;
