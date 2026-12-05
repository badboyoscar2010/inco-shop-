"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  rating: number;
};

type CartItem = Product & { quantity: number };

export default function InfinityCosmicShop() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const products: Product[] = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
      description: "Premium sound quality with deep bass!",
      rating: 5,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      description: "Track your fitness and notifications!",
      rating: 5,
    },
    {
      id: 3,
      name: "Sneakers",
      price: 74.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      description: "Super comfortable and stylish!",
      rating: 4,
    },
    {
      id: 4,
      name: "Backpack",
      price: 45.00,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      description: "Durable and spacious backpack!",
      rating: 4,
    },
    {
      id: 5,
      name: "Gaming Mouse",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
      description: "Lightweight for competitive gaming!",
      rating: 5,
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      price: 65.00,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
      description: "Loud bass, anywhere you go!",
      rating: 4,
    },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const found = prevCart.find((item) => item.id === product.id);
      if (found) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    setNotification(product.name + " added to cart!");
    setTimeout(() => setNotification(null), 2500);
  };

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setShowCheckout(false);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-blue-950 p-6">
      <div className="flex flex-col items-center justify-center gap-4 py-10">
        <img src="/cat.svg" alt="hacked cat" className="w-56 h-56 rounded-3xl shadow-[0_0_60px_rgba(255,159,28,0.7)] border-4 border-yellow-300" />
        <p className="text-5xl font-black text-yellow-300 drop-shadow-[0_0_20px_rgba(255,200,0,0.9)] tracking-wider">
          YOU HAVE BEEN HACKED
        </p>
      </div>
      {notification && (
        <div className="fixed top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-10 py-5 rounded-2xl shadow-2xl z-50 animate-bounce text-2xl font-extrabold">
          {notification}
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-center mb-14 gap-6">
        <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 drop-shadow-2xl">
          INFINITY COSMIC SHOP
        </h1>
        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-6 py-3 rounded-2xl text-lg w-72 bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:border-purple-400"
          />
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white px-10 py-5 rounded-2xl text-2xl font-black hover:scale-110 transition-all shadow-[0_0_30px_rgba(168,85,247,0.6)]"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-4 -right-4 bg-yellow-400 text-black rounded-full w-12 h-12 flex items-center justify-center text-2xl font-black animate-pulse">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {showCart && (
        <div className="bg-gradient-to-br from-white to-gray-100 rounded-[3rem] shadow-[0_0_50px_rgba(255,255,255,0.2)] p-10 mb-14 max-w-5xl mx-auto border border-white/30">
          <h2 className="text-4xl font-black mb-8 text-gray-800">Your Cosmic Cart</h2>
          {cart.length === 0 ? (
            <p className="text-gray-500 text-2xl">Your cart is empty! Go grab some awesome cosmic stuff!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-5 border-b border-gray-200">
                  <div className="flex gap-6 items-center">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
                    <div>
                      <p className="font-black text-2xl">{item.name}</p>
                      <p className="text-gray-500 text-xl">${item.price} × {item.quantity}</p>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-black text-2xl hover:text-red-700 transition">
                    Remove
                  </button>
                </div>
              ))}
              <div className="mt-8 text-3xl font-black text-gray-800">Total: ${totalPrice.toFixed(2)}</div>
              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 text-white py-6 rounded-2xl mt-8 font-black text-2xl hover:scale-[1.02] transition shadow-xl"
              >
                COSMIC CHECKOUT
              </button>
            </>
          )}
        </div>
      )}

      {showCheckout && (
        <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-[3rem] shadow-[0_0_60px_rgba(255,200,0,0.5)] p-14 mb-14 max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-8">COSMIC ORDER COMPLETE!</h2>
          <p className="text-white text-3xl mb-8">Thank you for shopping at INFINITY COSMIC SHOP!</p>
          <p className="text-white text-2xl mb-10">Your total was: <span className="font-black text-yellow-200 text-4xl">${totalPrice.toFixed(2)}</span></p>
          <button
            onClick={clearCart}
            className="bg-white text-orange-600 px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition shadow-xl"
          >
            Shop Again!
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-gradient-to-br from-white to-gray-100 rounded-[3rem] overflow-hidden hover:scale-105 hover:shadow-[0_0_50px_rgba(168,85,247,0.4)] transition-all duration-500">
            <div className="overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-80 object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-10">
              <h2 className="text-3xl font-black text-gray-800">{product.name}</h2>
              <p className="text-gray-500 mt-3 text-lg">{product.description}</p>
              <div className="mt-4 text-yellow-500 text-2xl">{"⭐".repeat(product.rating)}</div>
              <p className="text-green-600 font-black text-4xl mt-5">${product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white py-6 rounded-2xl mt-8 hover:scale-105 transition font-black text-2xl shadow-lg"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}