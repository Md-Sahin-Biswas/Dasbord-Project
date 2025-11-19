import React from "react";

const CartPage = () => {
  const cartItems = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 120,
      quantity: 1,
      img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 95,
      quantity: 2,
      img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1172",
    },
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      {/* Main Flex Container */}
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* Left Side - Cart Items */}
        <div className="flex-1 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
             Your Shopping Cart
          </h2>

          
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center justify-between border-b pb-5 gap-4"
                >
                  {/* Product Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.img}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-gray-500">${item.price}</p>
                    </div>
                  </div>

                  {/* Quantity & Total */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-md">
                      <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">
                        -
                      </button>
                      <span className="px-3">{item.quantity}</span>
                      <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">
                        +
                      </button>
                    </div>
                    <p className="font-semibold text-gray-700">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
        
        </div>

        {/* Right Side - Summary */}
        <div className="lg:w-[350px] w-full bg-white p-6 rounded-xl shadow-sm h-fit">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
             Order Summary
          </h2>

          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (7%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-semibold text-gray-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-800 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
