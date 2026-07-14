export const formatINR = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

export const WHATSAPP_NUMBER = "916364740408";
export const SHOP_PHONE = "+91 63647 40408";
export const SHOP_EMAIL = "mudagalnihal99@gmail.com";
export const SHOP_ADDRESS = "Near Municipality Office, Guledgudd 587203";
export const UPI_ID = "6364740408@upi";
export const SHOP_NAME = "Nihal's Gallery";
export const FREE_SHIPPING_THRESHOLD = 2000;

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildUpiLink = (amount: number, note: string) =>
  `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(SHOP_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
