
import React from "react";

const ProductPage = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$120",
      img: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2lyZWxlc3MlMjBIZWFkcGhvbmVzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$95",
      img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1172",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: "$70",
      img: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1374",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: "$49",
      img: "https://images.unsplash.com/photo-1632160871990-be30194885aa?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8R2FtaW5nJTIwTW91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$110",
      img: "https://images.unsplash.com/photo-1625130694338-4110ba634e59?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735",
    },
    {
      id: 6,
      name: "DSLR Camera",
      price: "$650",
      img: "https://images.unsplash.com/photo-1698502453332-03fa2ddceb71?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    },
    {
  id: 7,
  name: "Noise Cancelling Earbuds",
  price: "$89",
  img: "https://images.unsplash.com/photo-1733641839419-7b9de83d7a0e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
},
{
  id: 8,
  name: "Portable Power Bank",
  price: "$39",
  img: "https://images.unsplash.com/photo-1760708825913-65a50b3dc39b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
},
{
  id: 9,
  name: "Smartphone Gimbal",
  price: "$120",
  img: "https://images.unsplash.com/photo-1638243292863-3744d6a7e021?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnRwaG9uZSUyMGdpbWJhbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
},
{
  id: 10,
  name: "4K Action Camera",
  price: "$199",
  img: "https://images.unsplash.com/photo-1562878671-b3efe27953b9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8NEslMjBBY3Rpb24lMjBDYW1lcmF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
},
{
  id: 11,
  name: "Wireless Charging Pad",
  price: "$29",
  img: "https://images.unsplash.com/photo-1633381638729-27f730955c23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
},
{
  id: 12,
  name: "Curved Monitor 27”",
  price: "$340",
  img: "https://images.unsplash.com/photo-1666771409964-4656b1099ccb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q3VydmVkJTIwTW9uaXRvciUyMDI3fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
},

  ];

  return (
    <div className="bg-gray-50 h-screen overflow-y-auto py-16 px-6">

      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            🛍️ Explore Our Products
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our collection of high-quality tech gadgets, designed to
            make your life easier and more enjoyable.
          </p>
        </div>

        {/* Product Grid */}
<div className="flex flex-wrap justify-center gap-6">

  {/* Card */}
  {products.map((product)=>{
    return(
      <div key={product.id}
        className="w-[260px] bg-white rounded-xl shadow hover:shadow-lg transition-all p-4 hover:-translate-y-1">
    
    <img
      className="w-full h-44 object-cover rounded-lg"
      src={product.img}
      alt=""
    />

    <div className="mt-3 space-y-1 items-center flex flex-col">
      <h2 className="text-base text-gray-800 hover:text-blue-600 font-semibold transition-colors">
        {product.name}
      </h2>
      <p className="text-gray-600 text-sm">{product.price}</p>
    </div>

    <button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors mt-4">
      Buy Now
    </button>

  </div>
    );
       
  })}
  

</div>
      </div>
    </div>
  );
};

export default ProductPage;
