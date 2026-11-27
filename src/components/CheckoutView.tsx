import React, { useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Truck } from 'lucide-react';
import { CartItem, OrderRecord, ViewId } from '../types';
import { buildCartWhatsAppMessage, buildWhatsAppUrl, formatTaka } from '../utils/whatsapp';

interface CheckoutViewProps {
  items: CartItem[];
  subtotal: number;
  orderNote: string;
  onOrderComplete: (order: OrderRecord) => void;
  onNavigate: (view: ViewId) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  subtotal,
  orderNote,
  onOrderComplete,
  onNavigate,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryArea, setDeliveryArea] = useState('Gulshan / Banani');
  const [address, setAddress] = useState('');
  const [pickupLocation, setPickupLocation] = useState('Dhaka Kitchen Pickup Point (Editable Placeholder)');
  const [deliveryFeeAmount, setDeliveryFeeAmount] = useState<number>(80);
  const [preferredDate, setPreferredDate] = useState('Tomorrow');
  const [preferredSlot, setPreferredSlot] = useState('Afternoon (2:00 PM – 5:00 PM)');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery (COD)');
  const [note, setNote] = useState(orderNote);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const effectiveFee = fulfillmentType === 'pickup' ? 0 : Math.max(0, deliveryFeeAmount);
  const total = subtotal + effectiveFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const record: OrderRecord = {
      orderNumber: `SB-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString(),
      customerName: customerName.trim() || 'Dhaka Guest',
      phone: phone.trim(),
      fulfillmentType,
      addressOrPickup:
        fulfillmentType === 'pickup'
          ? pickupLocation
          : address.trim() || `${deliveryArea}, Dhaka`,
      deliveryArea: fulfillmentType === 'pickup' ? 'Pickup' : deliveryArea,
      preferredDate,
      preferredSlot,
      paymentMethod,
      items: [...items],
      subtotal,
      deliveryFeeLabel:
        fulfillmentType === 'pickup'
          ? 'Kitchen Pickup (৳0)'
          : `Editable Dhaka Delivery Placeholder (${formatTaka(effectiveFee)})`,
      deliveryFeeAmount: effectiveFee,
      total,
      orderNote: note.trim(),
    };

    setConfirmedOrder(record);
    onOrderComplete(record);
  };

  if (confirmedOrder) {
    const whatsappConfirmMsg = [
      `Hello Sweet Bliss! I placed order #${confirmedOrder.orderNumber}:`,
      ...confirmedOrder.items.map(
        (i) => `- ${i.productName} (${i.variantLabel}) x${i.quantity} (${formatTaka(i.unitPrice * i.quantity)})`
      ),
      `Total: ${formatTaka(confirmedOrder.total)} (${confirmedOrder.deliveryFeeLabel})`,
      `Customer: ${confirmedOrder.customerName} (${confirmedOrder.phone})`,
      `Fulfillment: ${confirmedOrder.addressOrPickup}`,
      `Preferred Window: ${confirmedOrder.preferredDate} · ${confirmedOrder.preferredSlot}`,
      `Payment Preference: ${confirmedOrder.paymentMethod}`,
      confirmedOrder.orderNote ? `Note: ${confirmedOrder.orderNote}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#3B2314]/[0.08] shadow-warm-md space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#1DA851]/15 text-[#1DA851] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
                Order Prototype Confirmed
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#3B2314] mt-1">
                Thank You, {confirmedOrder.customerName}!
              </h1>
              <p className="text-sm text-[#5C3826] mt-1">
                Order Reference: <strong className="tabular-nums">#{confirmedOrder.orderNumber}</strong> · Fresh batch scheduling &amp; WhatsApp updates ready.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF5EF] rounded-2xl p-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6E5649]">Fulfillment</span>
              <span className="font-semibold text-[#3B2314] text-right">
                {confirmedOrder.addressOrPickup}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E5649]">Preferred Schedule</span>
              <span className="font-semibold text-[#3B2314]">
                {confirmedOrder.preferredDate} · {confirmedOrder.preferredSlot}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6E5649]">Payment Method</span>
              <span className="font-semibold text-[#3B2314]">
                {confirmedOrder.paymentMethod}
              </span>
            </div>
            <div className="pt-3 border-t border-[#3B2314]/10 flex justify-between text-base font-bold text-[#3B2314] tabular-nums">
              <span>Total</span>
              <span>{formatTaka(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(whatsappConfirmMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-6 py-3.5 rounded-full text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Confirmation on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="px-6 py-3.5 rounded-full bg-[#3B2314] hover:bg-[#5C3826] text-white text-sm font-semibold cursor-pointer"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
        <div className="bg-white rounded-3xl p-10 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
          <h1 className="font-serif text-3xl font-bold text-[#3B2314]">
            No Items in Checkout
          </h1>
          <p className="text-sm text-[#5C3826]">
            Add desserts to your shopping bag before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="bg-[#3B2314] text-white px-7 py-3 rounded-full text-sm font-semibold cursor-pointer"
          >
            Browse Sweet Bliss Menu
          </button>
        </div>
      </div>
    );
  }

  const directWhatsAppCheckout = buildWhatsAppUrl(
    buildCartWhatsAppMessage(items, subtotal, {
      customerName,
      area: deliveryArea,
      address,
      fulfillment: fulfillmentType,
      deliveryFeeText:
        fulfillmentType === 'pickup'
          ? 'Kitchen Pickup (Placeholder)'
          : `Editable Dhaka Delivery (${formatTaka(effectiveFee)})`,
      orderNote: note,
    })
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="pb-6 border-b border-[#3B2314]/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
          Dhaka Checkout Flow
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Customer Details */}
          <section className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              1. Customer Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ayesha Rahman"
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 17XX-XXXXXX"
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                />
              </div>
            </div>
          </section>

          {/* Fulfillment & Editable Dhaka Placeholders */}
          <section className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              2. Dhaka Delivery or Pickup
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFulfillmentType('delivery')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  fulfillmentType === 'delivery'
                    ? 'bg-[#3B2314] text-white border-[#3B2314]'
                    : 'bg-[#FAF5EF] text-[#3B2314] border-[#3B2314]/15'
                }`}
              >
                <Truck className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">Dhaka Delivery</p>
                  <p className={`text-xs mt-0.5 ${fulfillmentType === 'delivery' ? 'text-[#EBD8C8]' : 'text-[#6E5649]'}`}>
                    Protective batch dispatch
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFulfillmentType('pickup')}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  fulfillmentType === 'pickup'
                    ? 'bg-[#3B2314] text-white border-[#3B2314]'
                    : 'bg-[#FAF5EF] text-[#3B2314] border-[#3B2314]/15'
                }`}
              >
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold">Kitchen Pickup</p>
                  <p className={`text-xs mt-0.5 ${fulfillmentType === 'pickup' ? 'text-[#EBD8C8]' : 'text-[#6E5649]'}`}>
                    Editable pickup placeholder
                  </p>
                </div>
              </button>
            </div>

            {fulfillmentType === 'delivery' ? (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                      Dhaka Zone
                    </label>
                    <select
                      value={deliveryArea}
                      onChange={(e) => setDeliveryArea(e.target.value)}
                      className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                    >
                      <option>Gulshan / Banani</option>
                      <option>Dhanmondi / Lalmatia</option>
                      <option>Uttara</option>
                      <option>Bashundhara / Baridhara</option>
                      <option>Mirpur / Mohammadpur</option>
                      <option>Motijheel / Old Dhaka</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                      Delivery Fee Placeholder (৳ Editable)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={deliveryFeeAmount}
                      onChange={(e) => setDeliveryFeeAmount(Number(e.target.value) || 0)}
                      className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] tabular-nums focus:outline-none focus:border-[#B8621B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Full Dhaka Delivery Address *
                  </label>
                  <input
                    type="text"
                    required={fulfillmentType === 'delivery'}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House, Road, Block / Apartment details"
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  />
                </div>
              </div>
            ) : (
              <div className="pt-2">
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Pickup Location (Editable Placeholder)
                </label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Preferred Date
                </label>
                <select
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                >
                  <option>Today (Subject to batch slot)</option>
                  <option>Tomorrow</option>
                  <option>This Weekend</option>
                  <option>Custom Date (Specify in note)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Preferred Time Window
                </label>
                <select
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                >
                  <option>Morning (11:00 AM – 2:00 PM)</option>
                  <option>Afternoon (2:00 PM – 5:00 PM)</option>
                  <option>Evening (5:00 PM – 8:30 PM)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Payment & Notes */}
          <section className="bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#3B2314]">
              3. Payment Preference &amp; Notes
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {['Cash on Delivery (COD)', 'bKash', 'Nagad', 'Card / Link'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`px-3 py-3 rounded-2xl border text-xs font-semibold transition-colors cursor-pointer ${
                    paymentMethod === method
                      ? 'bg-[#3B2314] text-white border-[#3B2314]'
                      : 'bg-[#FAF5EF] text-[#3B2314] border-[#3B2314]/15 hover:border-[#B8621B]'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                Gift Note or Delivery Instructions
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional gift card message, eggless request, or gate instructions..."
                className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
              />
            </div>
          </section>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#3B2314]/[0.06] shadow-warm-sm space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-bold text-[#3B2314]">
            Order Summary
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold text-[#3B2314] truncate">
                    {item.productName} × {item.quantity}
                  </p>
                  <p className="text-xs text-[#6E5649] truncate">{item.variantLabel}</p>
                </div>
                <span className="font-bold text-[#3B2314] tabular-nums shrink-0">
                  {formatTaka(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#3B2314]/10 space-y-2 text-sm">
            <div className="flex justify-between text-[#5C3826]">
              <span>Subtotal</span>
              <span className="font-semibold tabular-nums">{formatTaka(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#5C3826]">
              <span>
                {fulfillmentType === 'pickup' ? 'Kitchen Pickup' : 'Dhaka Delivery (Placeholder)'}
              </span>
              <span className="font-semibold tabular-nums">{formatTaka(effectiveFee)}</span>
            </div>
            <div className="pt-2 border-t border-[#3B2314]/10 flex justify-between text-lg font-bold text-[#3B2314] tabular-nums">
              <span>Total</span>
              <span>{formatTaka(total)}</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="submit"
              className="w-full bg-[#3B2314] hover:bg-[#5C3826] text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer"
            >
              Confirm Order ({formatTaka(total)})
            </button>

            <a
              href={directWhatsAppCheckout}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#1DA851] hover:opacity-95 text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Confirm via WhatsApp Instead</span>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
};
