import React, { useState } from 'react';
import { GlassCard, Button, GlassInput, GlassTextArea } from './GlassUI';
import { Phone, Mail, MapPin, Send, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="grid md:grid-cols-5 gap-12 items-start">
      
      <div className="md:col-span-2 space-y-8">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Skontaktuj się z nami</h2>
          <p className="text-gray-600 text-lg">Potrzebujesz projekt lub wycenę? Napisz do nas lub zadzwoń. Odpowiemy najszybciej jak to możliwe.</p>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center text-brand-accent shrink-0">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Telefon</p>
              <p className="text-xl font-bold text-gray-800">733 600 608</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Email</p>
              <p className="text-xl font-bold text-gray-800">biuro@greentis.pl</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Godziny pracy</p>
              <p className="text-lg font-bold text-gray-800">Pn - Pt: 8:00 - 17:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-3">
        <GlassCard className="p-8 md:p-12 relative overflow-hidden">
          {sent ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 gap-4 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Zgłoszenie odebrane!</h3>
              <p className="text-gray-600 max-w-sm">Nasz ekspert oddzwoni do Ciebie wkrótce, aby umówić termin wizji lokalnej.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase ml-1 mb-2">Imię i nazwisko</label>
                  <GlassInput placeholder="np. Jan Kowalski" required className="py-4" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase ml-1 mb-2">Telefon</label>
                  <GlassInput type="tel" placeholder="np. 733 600 608" required className="py-4" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase ml-1 mb-2">Email (opcjonalnie)</label>
                <GlassInput type="email" placeholder="jan.kowalski@email.com" className="py-4" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase ml-1 mb-2">Wiadomość / Lokalizacja</label>
                <GlassTextArea rows={4} placeholder="Gdzie znajduje się ogród i jakiej jest wielkości?" required />
              </div>
              <Button type="submit" className="w-full py-5 text-xl">
                Wyślij zapytanie <Send size={20} />
              </Button>
            </form>
          )}
        </GlassCard>
      </div>

    </div>
  );
};