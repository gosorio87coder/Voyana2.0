import React, { useState } from 'react';
import { VoyanaLogo } from './icons/VoyanaLogo';
import { XMarkIcon, MapPinIcon, CalendarIcon, UsersIcon, SparklesIcon } from './icons/FeatureIcons';
import { MailIcon, WhatsAppIcon } from './icons/SocialIcons';

interface QuoteFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SectionWrapper: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start space-x-4 mb-8">
        <div className="bg-blue-100 text-[#1856C5] rounded-full p-3 mt-1">
            {icon}
        </div>
        <div className="flex-1">
            <h3 className="text-lg font-bold text-[#0D2B5B] mb-4">{title}</h3>
            {children}
        </div>
    </div>
);

const QuoteFormModal: React.FC<QuoteFormModalProps> = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        destinations: '',
        duration: '',
        adults: 2,
        children: 0,
        style: '',
        comments: '',
        name: '',
        email: '',
        phone: '',
        contactMethod: 'whatsapp'
    });

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handlePeopleChange = (personType: 'adults' | 'children', amount: number) => {
        setFormData(prev => ({
            ...prev,
            [personType]: Math.max(0, prev[personType] + amount)
        }));
    };

    const generateMessage = () => {
        return `
Hola Voyana, quisiera cotizar un viaje con los siguientes detalles:
- Destino(s): ${formData.destinations || 'No especificado'}
- Duración: ${formData.duration || 'No especificado'}
- Viajeros: ${formData.adults} Adulto(s), ${formData.children} Niño(s)
- Estilo de viaje: ${formData.style || 'No especificado'}
- Comentarios: ${formData.comments || 'Ninguno'}

Mis datos de contacto son:
- Nombre: ${formData.name}
- Email: ${formData.email}
- Teléfono: ${formData.phone}
`.trim().replace(/^\s+/gm, '');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = generateMessage();
        
        if (formData.contactMethod === 'whatsapp') {
            const whatsappUrl = `https://wa.me/51993699490?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        } else {
            const mailtoUrl = `mailto:info@voyanatravel.pe?subject=${encodeURIComponent('Solicitud de Cotización Personalizada')}&body=${encodeURIComponent(message)}`;
            window.open(mailtoUrl);
        }
        onClose();
    };


    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="p-6 border-b border-gray-200 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h2 className="text-2xl font-extrabold text-[#0D2B5B]">Cuéntanos tu viaje soñado</h2>
                        <p className="text-gray-500">Uno de nuestros expertos se pondrá en contacto contigo.</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XMarkIcon className="w-8 h-8" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="overflow-y-auto p-8 space-y-8 flex-grow">
                    <SectionWrapper icon={<MapPinIcon className="w-6 h-6"/>} title="1. ¿A dónde te gustaría ir?">
                         <input type="text" name="destinations" value={formData.destinations} onChange={handleChange} placeholder="Ej: Cusco, Punta Cana (máx. 2)" maxLength={50} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required/>
                    </SectionWrapper>

                    <SectionWrapper icon={<CalendarIcon className="w-6 h-6"/>} title="2. ¿Por cuánto tiempo?">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {['3-5 días', '6-9 días', '10-15 días', '+15 días'].map(d => (
                                <label key={d} className={`block text-center p-3 border rounded-lg cursor-pointer transition-all ${formData.duration === d ? 'bg-[#1856C5] text-white border-[#1856C5] font-bold' : 'bg-white hover:border-gray-400'}`}>
                                    <input type="radio" name="duration" value={d} onChange={handleChange} className="sr-only" />
                                    {d}
                                </label>
                            ))}
                        </div>
                    </SectionWrapper>

                    <SectionWrapper icon={<UsersIcon className="w-6 h-6"/>} title="3. ¿Quiénes viajan?">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold">Adultos</span>
                                <div className="flex items-center space-x-3">
                                    <button type="button" onClick={() => handlePeopleChange('adults', -1)} className="w-7 h-7 rounded-full bg-blue-200 text-[#1856C5] font-bold">-</button>
                                    <span className="w-8 text-center font-bold">{formData.adults}</span>
                                    <button type="button" onClick={() => handlePeopleChange('adults', 1)} className="w-7 h-7 rounded-full bg-blue-200 text-[#1856C5] font-bold">+</button>
                                </div>
                            </div>
                             <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold">Niños</span>
                                <div className="flex items-center space-x-3">
                                    <button type="button" onClick={() => handlePeopleChange('children', -1)} className="w-7 h-7 rounded-full bg-blue-200 text-[#1856C5] font-bold">-</button>
                                    <span className="w-8 text-center font-bold">{formData.children}</span>
                                    <button type="button" onClick={() => handlePeopleChange('children', 1)} className="w-7 h-7 rounded-full bg-blue-200 text-[#1856C5] font-bold">+</button>
                                </div>
                            </div>
                        </div>
                    </SectionWrapper>
                    
                    <SectionWrapper icon={<SparklesIcon className="w-6 h-6"/>} title="4. ¿Cuál es tu estilo?">
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {['Ahorro', 'Confort', 'Lujo', 'Exclusivo'].map(s => (
                                <label key={s} className={`block text-center p-3 border rounded-lg cursor-pointer transition-all ${formData.style === s ? 'bg-[#1856C5] text-white border-[#1856C5] font-bold' : 'bg-white hover:border-gray-400'}`}>
                                    <input type="radio" name="style" value={s} onChange={handleChange} className="sr-only" />
                                    {s}
                                </label>
                            ))}
                        </div>
                    </SectionWrapper>
                    
                     <SectionWrapper icon={<UsersIcon className="w-6 h-6"/>} title="5. ¿Algo más que debamos saber?">
                         <textarea name="comments" value={formData.comments} onChange={handleChange} placeholder="Ej: viaje de luna de miel, busco tours de aventura, prefiero hoteles boutique..." rows={3} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]"></textarea>
                    </SectionWrapper>

                    <div>
                        <h3 className="text-xl font-extrabold text-[#0D2B5B] mb-4">Tus Datos de Contacto</h3>
                        <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <input type="text" name="name" placeholder="Nombre Completo" value={formData.name} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required />
                            <input type="email" name="email" placeholder="Correo Electrónico" value={formData.email} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required />
                        </div>
                        <input type="tel" name="phone" placeholder="Teléfono / WhatsApp" value={formData.phone} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required />
                    </div>
                </form>

                <div className="p-6 bg-gray-50 border-t border-gray-200 flex-shrink-0">
                    <div className="grid sm:grid-cols-2 gap-4 items-center">
                        <div>
                            <p className="font-semibold text-sm mb-2">¿Cómo prefieres que te contactemos?</p>
                            <div className="flex bg-gray-200 rounded-full p-1">
                                <button type="button" onClick={() => setFormData(f => ({...f, contactMethod: 'whatsapp'}))} className={`w-1/2 rounded-full py-2 text-sm font-bold flex items-center justify-center gap-2 transition-all ${formData.contactMethod === 'whatsapp' ? 'bg-white shadow' : 'text-gray-600'}`}>
                                    <WhatsAppIcon className="w-5 h-5"/> WhatsApp
                                </button>
                                <button type="button" onClick={() => setFormData(f => ({...f, contactMethod: 'email'}))} className={`w-1/2 rounded-full py-2 text-sm font-bold flex items-center justify-center gap-2 transition-all ${formData.contactMethod === 'email' ? 'bg-white shadow' : 'text-gray-600'}`}>
                                    <MailIcon className="w-5 h-5"/> Email
                                </button>
                            </div>
                        </div>
                        <button onClick={handleSubmit} type="submit" className="w-full bg-[#facc15] text-[#0D2B5B] font-bold py-3 px-8 rounded-lg hover:bg-[#eab308] transition-colors duration-300 text-lg">
                            Enviar Solicitud
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuoteFormModal;