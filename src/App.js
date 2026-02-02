import React, { useState } from 'react';

// LIMITED EDITION STOCK
const drops = [
  { id: 1, name: "Dunk Low 'Panda'", price: 145000, img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 9-11", span: "col-span-1 md:col-span-2 row-span-2" }, // Big Box
  { id: 2, name: "Yzy Foam Rnr", price: 95000, img: "https://images.pexels.com/photos/1280064/pexels-photo-1280064.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 8", span: "col-span-1" },
  { id: 3, name: "Air Jordan 1 High", price: 220000, img: "https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 10", span: "col-span-1" },
  { id: 4, name: "New Balance 550", price: 110000, img: "https://images.pexels.com/photos/5710082/pexels-photo-5710082.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 9", span: "col-span-1 md:col-span-2" }, // Wide Box
  { id: 5, name: "Travis Scott Low", price: 450000, img: "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 11", span: "col-span-1" },
  { id: 6, name: "Off-White Presto", price: 380000, img: "https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg?auto=compress&cs=tinysrgb&w=800", size: "US 10", span: "col-span-1" },
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const phoneNumber = "2349073754047"; 

  const addToCart = (item) => {
    setCart([...cart, item]);
    setIsCartOpen(true);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkoutToWhatsApp = () => {
    if (cart.length === 0) return;
    let message = "YO VAULT, I need to secure these drops:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.size}) - ₦${item.price.toLocaleString()}\n`;
    });
    message += `\n*TOTAL: ₦${total.toLocaleString()}*`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-black font-mono selection:bg-black selection:text-white p-4 md:p-8 flex flex-col">
      
      {/* --- HEADER --- */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b-4 border-black pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">VAULT<br/>101</h1>
          <p className="mt-2 text-xs uppercase tracking-widest bg-black text-white inline-block px-2 py-1">Lagos • Sneaker Exch.</p>
        </div>
        
        <div className="flex flex-col items-end w-full md:w-auto">
          <button 
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="text-sm font-bold border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors w-full md:w-auto flex justify-between gap-4"
          >
            <span>CART / BAG</span>
            <span>[{cart.length}]</span>
          </button>
        </div>
      </header>

      {/* --- CART MODAL --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full md:w-[500px] bg-white border-l-4 border-black p-6 flex flex-col h-full shadow-2xl">
            <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">
              <h2 className="text-2xl font-black uppercase">Your Stash</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-xl font-bold hover:text-red-600">CLOSE [X]</button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex items-center justify-center opacity-40">
                  <p>/// EMPTY VAULT ///</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="border-2 border-black p-4 flex justify-between items-center bg-gray-50">
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.size}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">₦{item.price.toLocaleString()}</p>
                      <button onClick={() => removeFromCart(idx)} className="text-[10px] text-red-600 underline font-bold">DELETE</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6">
               <div className="flex justify-between text-xl font-black mb-4 border-t-2 border-black pt-4">
                  <span>TOTAL</span>
                  <span>₦{total.toLocaleString()}</span>
               </div>
               <button 
                  onClick={checkoutToWhatsApp}
                  className="w-full bg-black text-white py-4 font-bold text-lg hover:bg-green-400 hover:text-black hover:border-black transition-colors border-2 border-transparent"
               >
                  SECURE VIA WHATSAPP
               </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MAIN BENTO GRID --- */}
      <main className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px] md:auto-rows-[350px] mb-auto">
        
        {/* Intro Box */}
        <div className="col-span-1 md:col-span-1 row-span-1 border-4 border-black p-6 flex flex-col justify-between bg-[#CCFF00]">
           <div>
              <p className="text-xs font-bold uppercase mb-2">[ Status ]</p>
              <h3 className="text-2xl font-black leading-tight">DROP 004 IS LIVE</h3>
           </div>
           <p className="text-xs font-bold uppercase text-right">/// 2026</p>
        </div>

        {/* Product Boxes */}
        {drops.map((item) => (
          <div key={item.id} className={`relative group border-4 border-black bg-white overflow-hidden ${item.span}`}>
            <img 
              src={item.img} 
              alt={item.name} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
            />
            <div className="absolute top-0 left-0 w-full h-full p-4 flex flex-col justify-between pointer-events-none">
              <div className="flex justify-between">
                <span className="bg-black text-white px-2 py-1 text-xs font-bold uppercase">{item.size}</span>
                {item.price > 200000 && <span className="bg-red-600 text-white px-2 py-1 text-xs font-bold uppercase animate-pulse">RARE</span>}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full bg-white border-t-4 border-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-4 flex justify-between items-center z-10">
               <div>
                  <h3 className="font-black text-sm uppercase">{item.name}</h3>
                  <p className="text-xs font-bold">₦{item.price.toLocaleString()}</p>
               </div>
               <button 
                  onClick={() => addToCart(item)}
                  className="bg-black text-white w-10 h-10 flex items-center justify-center hover:bg-[#CCFF00] hover:text-black transition-colors"
               >
                  +
               </button>
            </div>
          </div>
        ))}

        {/* Filler Box */}
        <div className="col-span-1 border-4 border-black p-6 flex items-center justify-center bg-black text-white text-center group hover:bg-white hover:text-black transition-colors">
            <div>
               <p className="text-4xl font-black mb-2">100%</p>
               <p className="text-xs font-bold uppercase tracking-widest">Authentic<br/>Verified</p>
            </div>
        </div>
      </main>

      {/* --- HEAVY DUTY FOOTER --- */}
      <footer className="mt-16 border-4 border-black bg-black text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 border-b-4 border-white">
              {/* Newsletter */}
              <div className="p-8 border-b-4 border-white md:border-b-0 md:border-r-4">
                  <h2 className="text-5xl font-black mb-4 uppercase leading-none">Don't<br/>Sleep.</h2>
                  <p className="text-xs font-bold uppercase mb-6 text-gray-400">Join the cult. Get early access.</p>
                  <div className="flex">
                      <input type="email" placeholder="ENTER EMAIL..." className="bg-transparent border-2 border-white text-white p-4 w-full font-bold focus:bg-white focus:text-black outline-none placeholder:text-gray-600" />
                      <button className="bg-white text-black px-6 font-bold hover:bg-[#CCFF00] hover:text-black border-2 border-white border-l-0">GO</button>
                  </div>
              </div>
              
              {/* Links */}
              <div className="p-8 grid grid-cols-2 gap-8">
                  <div>
                      <h3 className="text-[#CCFF00] font-bold uppercase mb-4 text-sm">Legal</h3>
                      <ul className="space-y-2 text-xs font-bold">
                          <li><a href="/" className="hover:text-[#CCFF00] hover:underline">TERMS OF USE</a></li>
                          <li><a href="/" className="hover:text-[#CCFF00] hover:underline">PRIVACY POLICY</a></li>
                          <li><a href="/" className="hover:text-[#CCFF00] hover:underline">COOKIES</a></li>
                      </ul>
                  </div>
                  <div>
                      <h3 className="text-[#CCFF00] font-bold uppercase mb-4 text-sm">Support</h3>
                      <ul className="space-y-2 text-xs font-bold">
                          <li><a href="/" className="hover:text-[#CCFF00] hover:underline">SHIPPING</a></li>
                          <li><a href="/" className="hover:text-[#CCFF00] hover:underline">RETURNS</a></li>
                          <li><a href={`https://wa.me/${phoneNumber}`} className="hover:text-[#CCFF00] hover:underline">WHATSAPP US</a></li>
                      </ul>
                  </div>
              </div>
          </div>

          {/* Bottom Tape */}
          <div className="bg-[#CCFF00] text-black p-4 flex flex-col md:flex-row justify-between items-center text-xs font-black uppercase">
              <span>© 2026 VAULT 101</span>
              <span>LAGOS • WEST AFRICA</span>
              <span>POWERED BY IDAN</span>
          </div>
      </footer>

    </div>
  );
}

export default App;