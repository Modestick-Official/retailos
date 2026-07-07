import React, { useState } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, Cpu } from 'lucide-react';
import { Product } from '../types';

interface POSModuleProps {
  products: Product[];
  posCategory: string;
  setPosCategory: (cat: string) => void;
  cart: { product: Product; qty: number }[];
  addToCart: (p: Product) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  applyPromo: () => void;
  cartSubtotal: number;
  cartTax: number;
  cartDiscount: number;
  cartTotal: number;
  handleCheckoutPayment: () => void;
}

export default function POSModule({
  products,
  posCategory,
  setPosCategory,
  cart,
  addToCart,
  updateCartQty,
  removeFromCart,
  promoCode,
  setPromoCode,
  applyPromo,
  cartSubtotal,
  cartTax,
  cartDiscount,
  cartTotal,
  handleCheckoutPayment,
}: POSModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Left: Product Selection */}
      <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5C6C1]/30 pb-3">
            <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-pink-500" />
              <span>Omnichannel POS Register Terminal</span>
            </h3>
            
            {/* Filter tabs - contained horizontally to prevent bleed into adjacent panels */}
            <div className="w-full max-w-full overflow-x-auto no-scrollbar flex flex-row items-center gap-2 pb-2 bg-white/80 p-1 rounded-lg border border-[#E5C6C1]/40">
              {['All', 'Compute', 'Peripherals', 'Luxury', 'Hardware'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPosCategory(cat)}
                  className={`text-[10px] font-semibold px-2.5 py-1 rounded transition cursor-pointer whitespace-nowrap ${
                    posCategory === cat ? 'bg-[#E5C6C1]/50 text-slate-900 font-bold shadow-sm border' : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product catalog grid - fluid columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {products
              .filter(p => posCategory === 'All' || p.category === posCategory)
              .map(p => (
                <div
                  key={p.id}
                  onClick={() => addToCart(p)}
                  className="bg-white/90 border border-[#E5C6C1]/30 rounded-xl p-3.5 flex min-h-[180px] flex-col hover:border-pink-300 hover:bg-white transition duration-300 cursor-pointer group shadow-sm hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <span className="text-2xl select-none group-hover:scale-110 transition-transform duration-300">{p.image}</span>
                    <span className="text-[10px] font-mono text-slate-400">{p.sku}</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base lg:text-lg font-bold text-slate-800 tracking-tight group-hover:text-pink-600 transition-colors duration-200 break-words whitespace-normal line-clamp-2">
                      {p.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{p.category}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-stretch gap-2 mt-auto w-full pt-3 border-t border-[#E5C6C1]/20">
                    <span className="text-xs font-mono font-bold text-pink-600 self-start sm:self-center">${p.price}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(p);
                      }}
                      className="w-full sm:w-auto bg-pink-500/10 border border-pink-500/30 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-500 hover:text-white text-pink-600 font-bold text-[10px] px-3 py-2 rounded transition cursor-pointer flex items-center justify-center"
                    >
                      + Cart
                    </button>
                  </div>
                  <div className="text-[9px] font-mono mt-2 text-right">
                    {p.stock > 0 ? (
                      <span className="text-slate-400">{p.stock} remaining</span>
                    ) : (
                      <span className="text-red-500 font-bold">SOLD OUT</span>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="text-[10px] font-mono text-slate-400 pt-4 mt-6 border-t border-[#E5C6C1]/20">
          Operator: ADMIN_CORE_ALPHA &bull; Location: Terminal A-4
        </div>
      </div>

      {/* Right: Cart checkout */}
      <div className="lg:col-span-5 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-[#E5C6C1]/30 pb-3">
            <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider">Checkout Cart Array</h3>
            <span className="font-mono text-xs text-pink-600 font-semibold">[{cart.length} unique items]</span>
          </div>

          {/* Items loop */}
          <div className="h-64 overflow-y-auto space-y-2 pr-1 no-scrollbar">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 pt-12">
                <ShoppingCart className="w-10 h-10 mb-2 opacity-30 text-pink-400" />
                <p className="text-xs font-mono">Cart is empty. Select products on left.</p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product.id} className="bg-white border border-[#E5C6C1]/20 p-2.5 rounded-xl flex items-center justify-between gap-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-xl shrink-0">{item.product.image}</span>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-800 truncate max-w-[120px] sm:max-w-none">{item.product.name}</h4>
                      <span className="text-[9px] font-mono text-pink-500 font-semibold">${item.product.price} each</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center bg-slate-50 border border-[#E5C6C1]/30 rounded">
                      <button
                        onClick={() => updateCartQty(item.product.id, -1)}
                        className="text-slate-500 hover:text-slate-800 cursor-pointer text-xs p-1"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                      <span className="text-xs font-mono text-slate-800 font-bold px-1">{item.qty}</span>
                      <button
                        onClick={() => updateCartQty(item.product.id, 1)}
                        className="text-slate-500 hover:text-slate-800 cursor-pointer text-xs p-1"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-2.5 h-2.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-slate-800">${item.product.price * item.qty}</span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-slate-400 hover:text-red-500 cursor-pointer p-1 transition-colors duration-200"
                        title="Remove from cart"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E5C6C1]/30 mt-4 space-y-3">
          {/* Promo Code Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Promo (CYBER20)"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="bg-white border border-[#E5C6C1]/50 text-xs px-3 py-2 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-pink-300 focus:border-pink-400 w-full font-mono uppercase h-10"
            />
            <button
              onClick={applyPromo}
              className="bg-slate-800 hover:bg-slate-900 text-white text-xs px-4 rounded-lg cursor-pointer shrink-0 h-10 font-bold transition"
            >
              Apply
            </button>
          </div>

          {/* Calculations breakdown */}
          <div className="space-y-1 text-xs font-mono">
            <div className="flex justify-between text-slate-500">
              <span>Register Subtotal</span>
              <span>${cartSubtotal}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Corp VAT (13%)</span>
              <span>+${cartTax}</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-semibold">
              <span>Promo Deductions</span>
              <span>-${cartDiscount}</span>
            </div>
            <div className="flex justify-between text-slate-800 font-bold text-sm pt-1.5 border-t border-[#E5C6C1]/20">
              <span>Terminal Net Total</span>
              <span className="text-pink-600">${cartTotal}</span>
            </div>
          </div>

          <button
            onClick={handleCheckoutPayment}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] hover:opacity-95 text-white font-semibold text-xs py-3 rounded-lg transition duration-200 shadow-lg cursor-pointer h-12 flex items-center justify-center gap-1.5"
          >
            <Cpu className="w-4 h-4" />
            <span>Authorize &amp; Secure Payment</span>
          </button>
        </div>
      </div>
    </div>
  );
}
