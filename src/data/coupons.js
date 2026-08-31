export const COUPONS = [
  {
    code: "FRESH50",
    title: "Flat ₹50 OFF",
    minOrder: 199,
    discountAmount: 50,
    type: "flat",
    description: "Valid on all Fresh Vegetables & Fruits above ₹199"
  },
  {
    code: "WELCOME100",
    title: "Flat ₹100 OFF First Order",
    minOrder: 399,
    discountAmount: 100,
    type: "flat",
    description: "Welcome offer on orders above ₹399"
  },
  {
    code: "SUPERVEG",
    title: "15% Extra Savings",
    minOrder: 250,
    discountPercent: 15,
    maxDiscount: 75,
    type: "percent",
    description: "Save 15% up to ₹75 on farm fresh produce"
  },
  {
    code: "FREEDELIVERY",
    title: "Zero Delivery Fee",
    minOrder: 99,
    discountAmount: 25,
    type: "delivery",
    description: "Enjoy zero delivery fee on orders above ₹99"
  }
];
