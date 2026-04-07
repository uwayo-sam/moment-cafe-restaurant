import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShoppingBag, MapPin, Phone, User, FileText, Truck, Store, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const OrderPage = () => {
  const { cart, updateQuantity, removeFromCart, total, orderDetails, setOrderDetails, placeOrder, orderPlaced, resetOrder } = useCart();
  const [step, setStep] = useState<'cart' | 'details' | 'confirm'>('cart');

  const handlePlaceOrder = () => {
    const success = placeOrder();
    if (success) {
      setStep('confirm');
    }
  };

  const formatPrice = (price: string) => {
    return parseInt(price.toString().replace(/,/g, '')).toLocaleString();
  };

  if (orderPlaced && step === 'confirm') {
    return (
      <div className="pt-24 pb-32 bg-background min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container max-w-2xl px-4 text-center"
        >
          <div className="bento-card border-primary/20 p-12 md:p-20 space-y-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto"
            >
              <CheckCircle className="w-12 h-12 text-primary" />
            </motion.div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tighter">
                Order <span className="text-primary italic">Confirmed!</span>
              </h1>
              <p className="text-white/50 text-lg max-w-md mx-auto">
                Thank you, {orderDetails.name}! Your order has been received and is being prepared.
              </p>
            </div>
            <div className="space-y-4 bg-white/5 rounded-2xl p-6 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Order Type</span>
                <span className="text-white capitalize">{orderDetails.orderType}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/40">Phone</span>
                <span className="text-white">{orderDetails.phone}</span>
              </div>
              {orderDetails.orderType === 'delivery' && (
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Address</span>
                  <span className="text-white text-right max-w-[200px]">{orderDetails.address}</span>
                </div>
              )}
              <div className="border-t border-white/10 pt-4 flex justify-between">
                <span className="text-white font-bold">Total</span>
                <span className="text-primary font-serif italic text-xl">{formatPrice(total.toString())} FRW</span>
              </div>
            </div>
            <p className="text-white/30 text-sm italic">
              We'll contact you shortly at {orderDetails.phone}
            </p>
            <button
              onClick={() => {
                resetOrder();
                setStep('cart');
              }}
              className="btn-primary"
            >
              Place New Order
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-32 bg-background min-h-screen">
      <div className="container px-4">
        {/* Header */}
        <div className="mb-12 md:mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3 text-primary"
          >
            <div className="w-8 md:w-12 h-[1px] bg-primary"></div>
            <span className="text-[8px] md:text-[10px] uppercase font-display font-bold tracking-[0.4em]">
              {step === 'cart' ? 'Your Selection' : step === 'details' ? 'Your Details' : 'Confirmation'}
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-serif font-bold text-white tracking-tighter leading-none"
          >
            {step === 'cart' ? 'YOUR' : step === 'details' ? 'DELIVERY' : 'REVIEW'}<span className="text-primary italic">.</span>
          </motion.h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-12">
          {['cart', 'details', 'confirm'].map((s, i) => (
            <div key={s} className="flex items-center gap-4 flex-1">
              <div className={`flex items-center gap-2 ${['cart', 'details', 'confirm'].indexOf(step) >= i ? 'text-primary' : 'text-white/20'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  ['cart', 'details', 'confirm'].indexOf(step) >= i ? 'bg-primary text-black' : 'bg-white/10 text-white/40'
                }`}>
                  {i + 1}
                </div>
                <span className="hidden md:block text-xs uppercase tracking-widest font-bold">
                  {s === 'cart' ? 'Cart' : s === 'details' ? 'Details' : 'Confirm'}
                </span>
              </div>
              {i < 2 && <div className={`flex-1 h-[1px] ${['cart', 'details', 'confirm'].indexOf(step) > i ? 'bg-primary' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {cart.length === 0 ? (
                    <div className="bento-card border-white/5 p-12 text-center space-y-6">
                      <ShoppingBag className="w-16 h-16 text-white/20 mx-auto" />
                      <h3 className="text-2xl font-serif font-bold text-white">Your cart is empty</h3>
                      <p className="text-white/40">Browse our menu and add your favorite dishes.</p>
                      <Link to="/menu" className="btn-primary inline-flex">Browse Menu</Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        className="bento-card border-white/5 p-4 md:p-6 flex gap-4 md:gap-6"
                      >
                        <img
                          src={item.image || "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=200"}
                          alt={item.name}
                          className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1550966841-3ee7adac1af1?q=80&w=200";
                          }}
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-serif font-bold text-white">{item.name}</h3>
                              <p className="text-white/40 text-xs">{item.category}</p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-white/20 hover:text-red-400 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3 bg-white/5 rounded-full px-2 py-1">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-black transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-white font-bold text-sm w-4 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-black transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-primary font-serif italic text-lg">
                              {formatPrice((parseInt(item.price.replace(/,/g, '')) * item.quantity).toString())}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}

              {step === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  {/* Order Type */}
                  <div className="bento-card border-white/5 p-6 space-y-4">
                    <h3 className="text-xl font-serif font-bold text-white">Order Type</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setOrderDetails({ orderType: 'delivery' })}
                        className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                          orderDetails.orderType === 'delivery'
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-white/10 bg-white/5 text-white/40 hover:border-white/20'
                        }`}
                      >
                        <Truck className="w-6 h-6" />
                        <span className="text-sm font-bold">Delivery</span>
                      </button>
                      <button
                        onClick={() => setOrderDetails({ orderType: 'pickup' })}
                        className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${
                          orderDetails.orderType === 'pickup'
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-white/10 bg-white/5 text-white/40 hover:border-white/20'
                        }`}
                      >
                        <Store className="w-6 h-6" />
                        <span className="text-sm font-bold">Pickup</span>
                      </button>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="bento-card border-white/5 p-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-white">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={orderDetails.name}
                          onChange={(e) => setOrderDetails({ name: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={orderDetails.phone}
                          onChange={(e) => setOrderDetails({ phone: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors"
                        />
                      </div>
                      {orderDetails.orderType === 'delivery' && (
                        <div className="relative">
                          <MapPin className="absolute left-4 top-4 w-4 h-4 text-white/30" />
                          <textarea
                            placeholder="Delivery Address"
                            value={orderDetails.address}
                            onChange={(e) => setOrderDetails({ address: e.target.value })}
                            rows={3}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors resize-none"
                          />
                        </div>
                      )}
                      <div className="relative">
                        <FileText className="absolute left-4 top-4 w-4 h-4 text-white/30" />
                        <textarea
                          placeholder="Special Instructions (optional)"
                          value={orderDetails.notes}
                          onChange={(e) => setOrderDetails({ notes: e.target.value })}
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/30 focus:border-primary focus:outline-none transition-colors resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bento-card border-primary/10 p-6 sticky top-24 space-y-6">
              <h3 className="text-xl font-serif font-bold text-white">Order Summary</h3>
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-white/60">{item.quantity}x {item.name}</span>
                    <span className="text-white/80">{formatPrice((parseInt(item.price.replace(/,/g, '')) * item.quantity).toString())}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Subtotal</span>
                  <span className="text-white">{formatPrice(total.toString())} FRW</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-primary font-serif italic text-xl">{formatPrice(total.toString())} FRW</span>
                </div>
              </div>
              <div className="space-y-3">
                {step === 'cart' && (
                  <button
                    onClick={() => setStep('details')}
                    disabled={cart.length === 0}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Proceed to Details
                  </button>
                )}
                {step === 'details' && (
                  <>
                    <button
                      onClick={handlePlaceOrder}
                      disabled={!orderDetails.name || !orderDetails.phone || (orderDetails.orderType === 'delivery' && !orderDetails.address)}
                      className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Place Order
                    </button>
                    <button
                      onClick={() => setStep('cart')}
                      className="btn-outline w-full flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Cart
                    </button>
                  </>
                )}
              </div>
              <Link to="/menu" className="text-white/30 text-xs text-center block hover:text-primary transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
