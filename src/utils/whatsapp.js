export const WHATSAPP_NUMBER = "1234567890"; // Replace with actual number in prod

export const generateWhatsAppLink = (message) => {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

export const defaultEnquiryMessage = "Hello, I'm interested in the products at Goa Electronic Hub. Please share more details.";

export const productEnquiryMessage = (productName) =>
    `Hello, I'm interested in ${productName}. Please share details.`;
