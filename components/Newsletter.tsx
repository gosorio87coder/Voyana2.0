import React, { useState } from 'react';
import { MailIcon, WhatsAppIcon } from './icons/SocialIcons';

const Newsletter: React.FC = () => {
  const [subscriptionType, setSubscriptionType] = useState('email');
  const [isChecked, setIsChecked] = useState(false);

  return (
    <section id="newsletter" className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="bg-[#0D2B5B] rounded-2xl p-8 md:p-16 text-white text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Únete a nuestro boletín</h2>
          <p className="text-blue-200 mb-8 max-w-xl">Recibe las últimas novedades, ofertas exclusivas y promociones directamente en tu bandeja de entrada o WhatsApp.</p>

          <div className="bg-[#1856C5] p-1 rounded-full flex items-center space-x-1 mb-6">
            <button 
              onClick={() => setSubscriptionType('email')}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center gap-2 ${subscriptionType === 'email' ? 'bg-white text-[#0D2B5B]' : 'text-white'}`}>
              <MailIcon className="w-5 h-5" /> Email
            </button>
            <button 
              onClick={() => setSubscriptionType('whatsapp')}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 flex items-center gap-2 ${subscriptionType === 'whatsapp' ? 'bg-white text-[#0D2B5B]' : 'text-white'}`}>
              <WhatsAppIcon className="w-5 h-5" /> WhatsApp
            </button>
          </div>

          <form className="w-full max-w-lg">
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <input 
                type={subscriptionType === 'email' ? 'email' : 'tel'}
                placeholder={subscriptionType === 'email' ? 'Tu correo electrónico' : 'Tu número de WhatsApp'}
                className="w-full px-5 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#facc15]"
              />
              <button 
                type="submit"
                className="w-full sm:w-auto bg-[#facc15] text-[#0D2B5B] font-bold py-3 px-8 rounded-lg hover:bg-[#eab308] transition-colors duration-300 whitespace-nowrap"
              >
                Suscribirme
              </button>
            </div>
            <div className="flex items-center justify-center mt-4">
              <input 
                type="checkbox" 
                id="consent" 
                checked={isChecked} 
                onChange={() => setIsChecked(!isChecked)}
                className="w-4 h-4 text-[#1856C5] bg-gray-100 border-gray-300 rounded focus:ring-[#1856C5]"
              />
              <label htmlFor="consent" className="ml-2 text-sm text-blue-200">
                Acepto el tratamiento de mis datos según la <a href="#" className="underline hover:text-white">política de privacidad</a>.
              </label>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;