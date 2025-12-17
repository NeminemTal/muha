import React, { useState } from 'react';
import { OrderDetails } from '../types';
import { UI_TEXT, APP_CONFIG } from '../constants';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<OrderDetails>({
    fullName: '',
    address: '',
    city: '',
    phone: '',
    note: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const message = `
*Nova Narudžba - Cennetul Esma Štit*
---------------------------
👤 *Ime:* ${formData.fullName}
📍 *Adresa:* ${formData.address}
🏙️ *Grad:* ${formData.city}
📞 *Telefon:* ${formData.phone}
📝 *Napomena:* ${formData.note || 'Nema napomene'}
---------------------------
💰 *Cijena:* ${APP_CONFIG.price} + dostava
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const waLink = `https://wa.me/${APP_CONFIG.whatsAppNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(waLink, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
      <div className="bg-muhafiz-beige w-full max-w-md rounded-xl shadow-2xl border-4 border-muhafiz-dark overflow-hidden">
        <div className="bg-muhafiz-dark p-4 text-white flex justify-between items-center">
          <h3 className="text-xl font-bold">{UI_TEXT.orderModalTitle}</h3>
          <button onClick={onClose} className="text-white hover:text-gray-300 text-2xl">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 text-muhafiz-dark">
          <p className="text-sm italic mb-2">{UI_TEXT.orderModalDesc}</p>
          
          <div>
            <label className="block font-bold mb-1">Ime i Prezime</label>
            <input 
              required
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full p-3 border-2 border-muhafiz-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-muhafiz-accent bg-white"
              placeholder="npr. Mujo Mujuć"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Adresa</label>
            <input 
              required
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-3 border-2 border-muhafiz-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-muhafiz-accent bg-white"
              placeholder="Ulica i broj"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Grad / Mjesto</label>
            <input 
              required
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full p-3 border-2 border-muhafiz-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-muhafiz-accent bg-white"
              placeholder="npr. Sarajevo"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Broj Telefona</label>
            <input 
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border-2 border-muhafiz-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-muhafiz-accent bg-white"
              placeholder="061 123 456"
            />
          </div>

           <div>
            <label className="block font-bold mb-1">Napomena (Opcija)</label>
            <textarea 
              name="note"
              value={formData.note}
              onChange={handleChange}
              className="w-full p-3 border-2 border-muhafiz-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-muhafiz-accent bg-white"
              placeholder="npr. Zvoniti dva puta..."
            />
          </div>

          <button 
            type="submit"
            className="mt-2 w-full bg-muhafiz-dark text-white font-bold py-4 rounded-lg hover:bg-muhafiz-light-green transition-colors text-lg shadow-lg"
          >
            {UI_TEXT.submitOrder}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
