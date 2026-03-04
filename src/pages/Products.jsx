import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import productsData from '../data/products.json'; // Importing JSON file

const Products = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false); // State for toggling cart
  const [isAddProductOpen, setIsAddProductOpen] = useState(false); // State for adding product
  const [isUpdateProductOpen, setIsUpdateProductOpen] = useState(false); // State for updating product
  const [currentProduct, setCurrentProduct] = useState(null); // State for the product being edited
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', image: '' });
  const navigate = useNavigate();

  useEffect(() => {
    // Load products from JSON file
    setProducts(productsData);
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const handleUpdateProduct = (productId) => {
    const product = products.find((item) => item.id === productId);
    setCurrentProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
    });
    setIsUpdateProductOpen(true);
  };

  const handleSubmitUpdate = () => {
    if (newProduct.name && newProduct.price && newProduct.category && newProduct.image) {
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === currentProduct.id ? { ...product, ...newProduct } : product
        )
      );
      setIsUpdateProductOpen(false);
      setCurrentProduct(null);
      setNewProduct({ name: '', price: '', category: '', image: '' });
    } else {
      alert('Please fill in all fields!');
    }
  };

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.category && newProduct.image) {
      const newId = products.length + 1;
      setProducts((prevProducts) => [
        ...prevProducts,
        { id: newId, ...newProduct }
      ]);
      setNewProduct({ name: '', price: '', category: '', image: '' });
      setIsAddProductOpen(false);
    } else {
      alert('Please fill in all fields!');
    }
  };

  const filteredProducts = products.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Calculate the total price of the cart
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleCheckout = () => {
    navigate('/checkout', { state: { cartItems: cart } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-500 to-yellow-400 text-white">
      {/* Header Section */}
      <div className="p-4 flex flex-col md:flex-row justify-between items-center">
        <button
          className="text-white text-lg mr-4"
          onClick={() => navigate('/beranda')}
        >
          Back
        </button>
        <h1 className="text-2xl font-bold">Products</h1>
        <input
          type="text"
          placeholder="Search products..."
          className="p-2 rounded-md text-black"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Category Buttons */}
      <div className="flex justify-center space-x-4 py-4">
        <button
          className="bg-blue-600 px-4 py-2 rounded-md"
          onClick={() => setCategory('all')}
        >
          All
        </button>
        <button
          className="bg-blue-600 px-4 py-2 rounded-md"
          onClick={() => setCategory('smartphone')}
        >
          Smartphones
        </button>
        <button
          className="bg-blue-600 px-4 py-2 rounded-md"
          onClick={() => setCategory('laptop')}
        >
          Laptops
        </button>
        <button
          className="bg-blue-600 px-4 py-2 rounded-md"
          onClick={() => setCategory('camera')}
        >
          Cameras
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white text-black rounded-lg p-4 shadow-md"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-md"
            />
            <h2 className="text-lg font-bold mt-2">{product.name}</h2>
            <p className="text-sm text-gray-700">Rp{product.price}</p>
            <div className="flex space-x-2 mt-2">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded-md"
                onClick={() => addToCart(product)}
              >
                Buy Now
              </button>
              <button
                className="bg-yellow-500 text-white px-4 py-2 rounded-md"
                onClick={() => handleUpdateProduct(product.id)}
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Product Button */}
      <button
        className="fixed bottom-20 right-4 bg-blue-600 text-black rounded-full p-3 shadow-lg"
        onClick={() => setIsAddProductOpen(true)}
      >
        <img
          src="https://img.icons8.com/ios-filled/50/plus.png"
          alt="Add"
          className="w-6 h-6"
        />
      </button>

      {/* Cart Icon */}
      <button
        className="fixed bottom-4 right-4 bg-blue-600 text-white rounded-full p-3 shadow-lg"
        onClick={() => setIsCartOpen(!isCartOpen)}
      >
        <img
          src="https://img.icons8.com/ios-filled/50/shopping-cart.png"
          alt="Cart"
          className="w-6 h-6"
        />
        {totalItems > 0 && (
          <span className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {totalItems}
          </span>
        )}
      </button>

      {/* Add Product Form */}
      {isAddProductOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded-md w-96">
            <h2 className="text-lg font-bold mb-4">Add New Product</h2>
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Price"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <input
              type="text"
              placeholder="Category"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            />
            <input
              type="text"
              placeholder="Image URL"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-md w-full"
              onClick={handleAddProduct}
            >
              Add Product
            </button>
          </div>
        </div>
      )}

      {/* Update Product Form */}
      {isUpdateProductOpen && currentProduct && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-4 rounded-md w-96">
            <h2 className="text-lg font-bold mb-4">Update Product</h2>
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Price"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <input
              type="text"
              placeholder="Category"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.category}
              onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            />
            <input
              type="text"
              placeholder="Image URL"
              className="w-full p-2 mb-2 border rounded-md text-black"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
            />
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-md w-full"
              onClick={handleSubmitUpdate}
            >
              Update Product
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed top-0 right-0 w-80 h-full bg-white text-black shadow-lg flex flex-col">
          <div className="p-4 flex justify-between items-center bg-blue-600 text-white">
            <h2 className="text-lg font-bold">Your Cart</h2>
            <button
              className="text-white font-bold"
              onClick={() => setIsCartOpen(false)}
            >
              X
            </button>
          </div>
          <div className="p-4 flex-1 overflow-y-auto">
            {cart.length === 0 ? (
              <p className="text-center">Your cart is empty</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center p-2 border-b"
                >
                  <span>
                    {item.name} (x{item.quantity})
                  </span>
                  <button
                    className="text-red-600"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="p-4 border-t">
            <p className="text-xl font-bold">Total: ${totalPrice.toFixed(2)}</p>
            <button
              className="bg-blue-600 text-white w-full py-2 rounded-md mt-4"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
