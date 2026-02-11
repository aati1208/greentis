import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Logo className="h-16 w-auto" />
            </div>
            <p className="text-gray-500 text-base leading-relaxed max-w-xs">
              Greentis to pasja do zieleni połączona z najnowszą technologią. Tworzymy inteligentne ogrody dla wymagających.
            </p>
          </div>

          <div>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="hover:text-brand-accent transition-all hover:pl-2">Strona główna</a></li>
              <li><a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-brand-accent transition-all hover:pl-2">Nasza oferta</a></li>
              <li><a href="#gallery" onClick={(e) => handleScrollTo(e, '#gallery')} className="hover:text-brand-accent transition-all hover:pl-2">Realizacje</a></li>
              <li><a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="hover:text-brand-accent transition-all hover:pl-2">Kontakt i wycena</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-8 uppercase tracking-widest text-xs">Nasze usługi</h4>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-center gap-2">Projektowanie systemów</li>
              <li className="flex items-center gap-2">Montaż Hunter/Rainbird</li>
              <li className="flex items-center gap-2">Automatyka WiFi</li>
              <li className="flex items-center gap-2">Zakładanie trawników</li>
              <li className="flex items-center gap-2">Równanie terenu</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-8 uppercase tracking-widest text-xs">Lokalizacja</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Działamy głównie na śląsku i okolicach w promieniu do 100km od Żor.
            </p>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-sm text-gray-500">
              <p className="font-bold text-gray-900 mb-1">Greentis - systemy nawodnień</p>
              <p>ul. Szewińskiej 3, Żory</p>
              <p className="mt-3">NIP: 642 318 21 06</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <p>© 2025 Greentis Systemy Nawodnień. Profesjonalne ogrody.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-accent transition-colors">Regulamin</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Polityka prywatności</a>
          </div>
        </div>
      </div>
    </footer>
  );
};