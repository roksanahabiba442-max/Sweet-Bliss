import React, { useState } from 'react';
import { Check, CheckCircle2, Gift, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const OCCASIONS = [
  'Birthday Dessert Box',
  'Anniversary Chocolate Box',
  'Personalized Chocolate Message',
  'Custom Dessert Gift Basket',
  'Corporate Dessert Gifts',
];

const ASSORTMENT_OPTIONS = [
  'Chocolate Brownies',
  'Handmade Chocolate Truffles',
  'Chocolate Mousse Cups',
  'Mini Cheesecakes',
  'Oreo Dessert Cups',
  'Custom Chocolate Message Plaque',
];

export const CustomOrderView: React.FC = () => {
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [selectedTreats, setSelectedTreats] = useState<string[]>([
    'Chocolate Brownies',
    'Handmade Chocolate Truffles',
    'Custom Chocolate Message Plaque',
  ]);
  const [chocolateMessage, setChocolateMessage] = useState('Happy Birthday!');
  const [preferredDate, setPreferredDate] = useState('');
  const [dhakaArea, setDhakaArea] = useState('Gulshan / Banani');
  const [boxQuantity, setBoxQuantity] = useState('1 Gift Box');
  const [budgetNote, setBudgetNote] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleTreat = (treat: string) => {
    setSelectedTreats((prev) =>
      prev.includes(treat) ? prev.filter((t) => t !== treat) : [...prev, treat]
    );
  };

  const whatsappText = [
    'Hello Sweet Bliss! I would like to request a Custom Order:',
    `- Occasion: ${occasion}`,
    `- Selected Assortment: ${selectedTreats.join(', ') || 'Open to recommendations'}`,
    chocolateMessage.trim() ? `- Chocolate Message Plaque: "${chocolateMessage.trim()}"` : '',
    `- Quantity / Box Count: ${boxQuantity}`,
    preferredDate ? `- Preferred Date: ${preferredDate}` : '',
    `- Dhaka Area: ${dhakaArea}`,
    budgetNote.trim() ? `- Budget / Special Notes: ${budgetNote.trim()}` : '',
    customerName.trim() ? `- Name: ${customerName.trim()}` : '',
    phone.trim() ? `- Phone: ${phone.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      <div className="max-w-3xl pb-8 border-b border-[#3B2314]/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B8621B]">
          Bespoke Confectionery &amp; Gifting · Dhaka
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B2314] mt-1">
          Custom Dessert Orders
        </h1>
        <p className="text-sm sm:text-base text-[#5C3826] mt-2 leading-relaxed">
          Build a personalized dessert box, chocolate message plaque, gift basket, or corporate order. Submit your request below or send it directly to our WhatsApp concierge.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#3B2314]/[0.06] shadow-warm-sm">
          {submitted ? (
            <div className="py-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1DA851]/15 text-[#1DA851] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
                    Custom Order Request Received
                  </h2>
                  <p className="text-sm text-[#5C3826] mt-1">
                    We&apos;ve captured your custom {occasion.toLowerCase()} specifications. Share directly via WhatsApp for immediate confirmation and pricing.
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF5EF] rounded-2xl p-5 space-y-2 text-sm text-[#3B2314]">
                <p><strong>Occasion:</strong> {occasion}</p>
                <p><strong>Assortment:</strong> {selectedTreats.join(', ') || 'Chef choice'}</p>
                {chocolateMessage && <p><strong>Message Plaque:</strong> &ldquo;{chocolateMessage}&rdquo;</p>}
                <p><strong>Quantity:</strong> {boxQuantity} · <strong>Area:</strong> {dhakaArea}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1DA851] text-white px-6 py-3 rounded-full text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Request on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full bg-[#F3ECE2] text-[#3B2314] text-sm font-semibold cursor-pointer"
                >
                  Edit Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3826] mb-2.5">
                  1. Select Occasion
                </label>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOccasion(item)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        occasion === item
                          ? 'bg-[#3B2314] text-white border-[#3B2314]'
                          : 'bg-[#FAF5EF] text-[#3B2314] border-[#3B2314]/15 hover:border-[#B8621B]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3826] mb-2.5">
                  2. Choose Desserts to Include
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ASSORTMENT_OPTIONS.map((treat) => {
                    const checked = selectedTreats.includes(treat);
                    return (
                      <button
                        key={treat}
                        type="button"
                        onClick={() => toggleTreat(treat)}
                        className={`px-4 py-3 rounded-2xl border text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#F9EAEF] border-[#D8A47F] text-[#3B2314]'
                            : 'bg-[#FAF5EF] border-[#3B2314]/15 text-[#5C3826]'
                        }`}
                      >
                        <span>{treat}</span>
                        {checked && <Check className="w-4 h-4 text-[#B8621B]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Personalized Chocolate Message
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={chocolateMessage}
                    onChange={(e) => setChocolateMessage(e.target.value)}
                    placeholder="e.g., Happy Anniversary!"
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Preferred Delivery Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Box / Basket Quantity
                  </label>
                  <select
                    value={boxQuantity}
                    onChange={(e) => setBoxQuantity(e.target.value)}
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  >
                    <option>1 Gift Box</option>
                    <option>2 – 5 Gift Boxes</option>
                    <option>6 – 15 Event Boxes</option>
                    <option>15+ Corporate Gift Hampers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Dhaka Area
                  </label>
                  <select
                    value={dhakaArea}
                    onChange={(e) => setDhakaArea(e.target.value)}
                    className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                  >
                    <option>Gulshan / Banani</option>
                    <option>Dhanmondi / Lalmatia</option>
                    <option>Uttara</option>
                    <option>Bashundhara / Baridhara</option>
                    <option>Other Dhaka Area</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                  Budget &amp; Customization Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={budgetNote}
                  onChange={(e) => setBudgetNote(e.target.value)}
                  placeholder="Share estimated budget per box (৳), ribbon color preferences, or eggless/nut-free requests..."
                  className="w-full bg-[#FAF5EF] border border-[#3B2314]/15 rounded-2xl px-4 py-2.5 text-sm text-[#3B2314] focus:outline-none focus:border-[#B8621B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5C3826] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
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

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-[#3B2314] hover:bg-[#5C3826] text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                >
                  Submit Custom Request
                </button>
                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-6 py-3.5 rounded-full text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Live Chocolate Plaque & Summary Preview */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-[#3B2314] text-[#FAF5EF] rounded-3xl p-6 shadow-warm-md space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D8A47F]">
              <Gift className="w-4 h-4" />
              <span>Chocolate Message Preview</span>
            </div>

            <div className="bg-[#2C1810] border border-[#D8A47F]/40 rounded-2xl p-6 text-center min-h-[120px] flex items-center justify-center">
              <p className="font-serif italic text-xl text-[#F3D5DE]">
                {chocolateMessage.trim() || 'Your Custom Chocolate Note'}
              </p>
            </div>

            <div className="text-xs text-[#EBD8C8] space-y-1.5 pt-2 border-t border-white/10">
              <p><strong>Occasion:</strong> {occasion}</p>
              <p><strong>Items:</strong> {selectedTreats.length} selected</p>
              <p><strong>Quantity:</strong> {boxQuantity}</p>
              <p><strong>Delivery Zone:</strong> {dhakaArea}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
