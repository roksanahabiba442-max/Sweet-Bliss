import { CartItem } from '../types';

// Editable placeholder WhatsApp business number for Sweet Bliss Dhaka
export const WHATSAPP_DISPLAY_NUMBER = '+880 17XX-XXXXXX';
export const WHATSAPP_RAW_NUMBER = '8801712345678';

export function formatTaka(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_RAW_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCartWhatsAppMessage(
  items: CartItem[],
  subtotal: number,
  options?: {
    orderNote?: string;
    customerName?: string;
    area?: string;
    address?: string;
    fulfillment?: 'delivery' | 'pickup';
    deliveryFeeText?: string;
  }
): string {
  const lines = [
    'Hello Sweet Bliss! I would like to place an order:',
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.productName} (${item.variantLabel}) x${item.quantity} — ${formatTaka(
          item.unitPrice * item.quantity
        )}${item.giftNote ? ` [Note: ${item.giftNote}]` : ''}`
    ),
    '',
    `Subtotal: ${formatTaka(subtotal)}`,
  ];

  if (options?.deliveryFeeText) {
    lines.push(`Delivery / Pickup: ${options.deliveryFeeText}`);
  }
  if (options?.customerName) {
    lines.push(`Name: ${options.customerName}`);
  }
  if (options?.fulfillment === 'pickup') {
    lines.push('Fulfillment: Kitchen Pickup (Dhaka Placeholder)');
  } else if (options?.area || options?.address) {
    lines.push(`Dhaka Area: ${options.area || 'To be confirmed'}`);
    if (options.address) lines.push(`Address: ${options.address}`);
  }
  if (options?.orderNote) {
    lines.push(`Order Note: ${options.orderNote}`);
  }

  lines.push('', 'Please confirm availability and batch timing. Thank you!');
  return lines.join('\n');
}
