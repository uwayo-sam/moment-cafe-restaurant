import React, { createContext, useContext, useState, useEffect } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  desc: string;
  image: string;
  category: string;
  size?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  notes: string;
  orderType: 'delivery' | 'pickup';
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
  orderDetails: OrderDetails;
  setOrderDetails: (details: Partial<OrderDetails>) => void;
  placeOrder: () => boolean;
  orderPlaced: boolean;
  resetOrder: () => void;
}

const defaultOrderDetails: OrderDetails = {
  name: '',
  phone: '',
  address: '',
  notes: '',
  orderType: 'delivery',
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orderDetails, setOrderDetailsState] = useState<OrderDetails>(() => {
    const saved = localStorage.getItem('orderDetails');
    return saved ? JSON.parse(saved) : defaultOrderDetails;
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orderDetails', JSON.stringify(orderDetails));
  }, [orderDetails]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const clearCart = () => setCart([]);

  const setOrderDetails = (details: Partial<OrderDetails>) => {
    setOrderDetailsState(prev => ({ ...prev, ...details }));
  };

  const placeOrder = (): boolean => {
    if (cart.length === 0) return false;
    if (!orderDetails.name || !orderDetails.phone) return false;
    if (orderDetails.orderType === 'delivery' && !orderDetails.address) return false;
    
    setOrderPlaced(true);
    return true;
  };

  const resetOrder = () => {
    clearCart();
    setOrderDetailsState(defaultOrderDetails);
    setOrderPlaced(false);
    localStorage.removeItem('cart');
    localStorage.removeItem('orderDetails');
  };

  const total = cart.reduce((acc, item) => {
    const priceNum = parseInt(item.price.toString().replace(/,/g, ''));
    return acc + (priceNum * item.quantity);
  }, 0);

  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      total, 
      itemCount,
      orderDetails,
      setOrderDetails,
      placeOrder,
      orderPlaced,
      resetOrder,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
