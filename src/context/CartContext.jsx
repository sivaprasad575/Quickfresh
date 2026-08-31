import React, { createContext, useContext, useState, useEffect } from 'react';
import { COUPONS } from '../data/coupons';

const CartContext = createContext();

const DEFAULT_ADDRESSES = [
  {
    id: "addr-1",
    tag: "Home",
    street: "Flat 402, Green Glen Heights, 14th Main",
    area: "HSR Layout Sector 2, Bengaluru",
    landmark: "Near Agara Lake",
    pincode: "560102",
    isDefault: true
  },
  {
    id: "addr-2",
    tag: "Work",
    street: "Tower B, 5th Floor, EcoSpace Tech Park",
    area: "Outer Ring Road, Bellandur, Bengaluru",
    landmark: "Near Gate 2",
    pincode: "560103",
    isDefault: false
  }
];

export const CartProvider = ({ children }) => {
  // Cart items: array of { product, optionIndex, quantity }
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('quickfresh_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  
  // Delivery Partner Tip
  const [tipAmount, setTipAmount] = useState(20);

  // Address
  const [addresses, setAddresses] = useState(DEFAULT_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState(DEFAULT_ADDRESSES[0]);

  // Delivery instructions
  const [instructions, setInstructions] = useState({
    dontRing: false,
    leaveAtDoor: true,
    avoidCalling: false,
    petAtHome: false
  });

  // User Auth State
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('quickfresh_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Active Page View ('home' | 'login')
  const [currentPage, setCurrentPage] = useState('home');

  // Modal Visibility
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);
  const [isOrdersHistoryOpen, setIsOrdersHistoryOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState(null);

  // Filtering & Category
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [filterOrganicOnly, setFilterOrganicOnly] = useState(false);

  // Active Order for Live 10-Minute Simulated Delivery
  const [activeOrder, setActiveOrder] = useState(() => {
    try {
      const saved = localStorage.getItem('quickfresh_active_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Past Orders History
  const [orderHistory, setOrderHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('quickfresh_order_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('quickfresh_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('quickfresh_active_order', JSON.stringify(activeOrder));
    } catch (e) {
      console.error(e);
    }
  }, [activeOrder]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('quickfresh_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('quickfresh_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  const loginUser = (userData) => {
    setUser(userData);
    setIsLoginModalOpen(false);
    setCurrentPage('home');
    showToast(`Welcome back, ${userData.name || 'Shopper'}!`, 'success');
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  // Cart operations
  const addToCart = (product, optionIndex = 0) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.optionIndex === optionIndex
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, optionIndex, quantity: 1 }];
      }
    });

    const opt = product.options[optionIndex];
    showToast(`Added ${product.name} (${opt.unit}) to cart!`, 'success');
  };

  const updateQuantity = (productId, optionIndex, newQty) => {
    if (newQty <= 0) {
      setCartItems(prev => prev.filter(
        item => !(item.product.id === productId && item.optionIndex === optionIndex)
      ));
      showToast('Item removed from cart', 'info');
    } else {
      setCartItems(prev => prev.map(item => {
        if (item.product.id === productId && item.optionIndex === optionIndex) {
          return { ...item, quantity: newQty };
        }
        return item;
      }));
    }
  };

  const getItemQuantity = (productId, optionIndex = 0) => {
    const item = cartItems.find(
      i => i.product.id === productId && i.optionIndex === optionIndex
    );
    return item ? item.quantity : 0;
  };

  const getTotalItemCountForProduct = (productId) => {
    return cartItems
      .filter(i => i.product.id === productId)
      .reduce((sum, i) => sum + i.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  // Price calculations
  const FREE_DELIVERY_THRESHOLD = 199;
  const STANDARD_DELIVERY_FEE = 25;
  const HANDLING_FEE = 4;

  const itemsTotal = cartItems.reduce((sum, item) => {
    const price = item.product.options[item.optionIndex].price;
    return sum + (price * item.quantity);
  }, 0);

  const originalItemsTotal = cartItems.reduce((sum, item) => {
    const originalPrice = item.product.options[item.optionIndex].originalPrice || item.product.options[item.optionIndex].price;
    return sum + (originalPrice * item.quantity);
  }, 0);

  const productSavings = originalItemsTotal - itemsTotal;

  // Coupon discount calculation
  let couponDiscount = 0;
  if (appliedCoupon && itemsTotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.type === 'flat') {
      couponDiscount = appliedCoupon.discountAmount;
    } else if (appliedCoupon.type === 'percent') {
      const calc = (itemsTotal * appliedCoupon.discountPercent) / 100;
      couponDiscount = Math.min(calc, appliedCoupon.maxDiscount || calc);
    } else if (appliedCoupon.type === 'delivery') {
      couponDiscount = STANDARD_DELIVERY_FEE;
    }
  }

  const deliveryFee = itemsTotal >= FREE_DELIVERY_THRESHOLD || (appliedCoupon && appliedCoupon.type === 'delivery') ? 0 : (itemsTotal > 0 ? STANDARD_DELIVERY_FEE : 0);
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - itemsTotal);
  
  const grandTotal = Math.max(0, itemsTotal - couponDiscount + (itemsTotal > 0 ? HANDLING_FEE : 0) + deliveryFee + (itemsTotal > 0 ? tipAmount : 0));
  const totalCartSavings = productSavings + couponDiscount + (itemsTotal >= FREE_DELIVERY_THRESHOLD ? STANDARD_DELIVERY_FEE : 0);
  const totalItemsCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  const applyCouponCode = (code) => {
    const found = COUPONS.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      showToast(`Invalid coupon code "${code}"`, 'error');
      return false;
    }
    if (itemsTotal < found.minOrder) {
      showToast(`Add ₹${found.minOrder - itemsTotal} more to apply ${found.code}`, 'error');
      return false;
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied successfully.`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  const toggleInstruction = (key) => {
    setInstructions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const placeOrder = (paymentMethod = 'UPI') => {
    if (cartItems.length === 0) return null;

    const newOrder = {
      orderId: 'QF-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toISOString(),
      items: [...cartItems],
      itemsTotal,
      couponDiscount,
      deliveryFee,
      handlingFee: HANDLING_FEE,
      tipAmount,
      grandTotal,
      savings: totalCartSavings,
      deliveryAddress: selectedAddress,
      paymentMethod,
      etaMinutes: 9,
      otp: Math.floor(1000 + Math.random() * 9000),
      status: 'confirmed', // 'confirmed' -> 'packing' -> 'out_for_delivery' -> 'delivered'
      statusStep: 1,
      rider: {
        name: "Vikram R.",
        rating: "4.9",
        phone: "+91 98765 43210",
        vehicle: "Electric Delivery Scooter (KA-01-EQ-9872)",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
      }
    };

    setActiveOrder(newOrder);
    setOrderHistory(prev => [newOrder, ...prev]);
    clearCart();
    setIsCheckoutModalOpen(false);
    setIsCartOpen(false);
    setIsOrderTrackingOpen(true);
    showToast('Order placed successfully. 10-Minute Express Delivery initiated.', 'success');
    return newOrder;
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity,
      getItemQuantity,
      getTotalItemCountForProduct,
      clearCart,
      totalItemsCount,
      itemsTotal,
      originalItemsTotal,
      productSavings,
      couponDiscount,
      deliveryFee,
      amountToFreeDelivery,
      grandTotal,
      totalCartSavings,
      FREE_DELIVERY_THRESHOLD,
      HANDLING_FEE,
      appliedCoupon,
      applyCouponCode,
      removeCoupon,
      tipAmount,
      setTipAmount,
      user,
      setUser,
      loginUser,
      logoutUser,
      currentPage,
      setCurrentPage,
      isLoginModalOpen,
      setIsLoginModalOpen,
      addresses,
      setAddresses,
      selectedAddress,
      setSelectedAddress,
      instructions,
      toggleInstruction,
      isCartOpen,
      setIsCartOpen,
      isAddressModalOpen,
      setIsAddressModalOpen,
      isCheckoutModalOpen,
      setIsCheckoutModalOpen,
      isOrderTrackingOpen,
      setIsOrderTrackingOpen,
      isOrdersHistoryOpen,
      setIsOrdersHistoryOpen,
      inspectedProduct,
      setInspectedProduct,
      selectedCategory,
      setSelectedCategory,
      searchQuery,
      setSearchQuery,
      sortBy,
      setSortBy,
      filterOrganicOnly,
      setFilterOrganicOnly,
      activeOrder,
      setActiveOrder,
      orderHistory,
      placeOrder,
      toasts,
      showToast
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
