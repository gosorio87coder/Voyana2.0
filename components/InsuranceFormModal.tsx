import React, { useState } from 'react';
import { XMarkIcon, MapPinIcon, CalendarIcon, UsersIcon, PlusCircleIcon } from './icons/FeatureIcons';
import { MailIcon, WhatsAppIcon } from './icons/SocialIcons';

interface InsuranceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Passenger = {
  id: number;
  age: string;
};

const SectionWrapper: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start space-x-4">
        <div className="bg-blue-100 text-[#1856C5] rounded-full p-3 mt-1">
            {icon}
        </div>
        <div className="flex-1">
            <h3 className="text-lg font-bold text-[#0D2B5B] mb-4">{title}</h3>
            {children}
        </div>
    </div>
);

const InsuranceFormModal: React.FC<InsuranceFormModalProps> = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        destination: '',
        startDate: '',
        endDate: '',
        passengers: [{ id: Date.now(), age: '' }] as Passenger[],
        name: '',
        email: '',
        phone: '',
        contactMethod: 'whatsapp'
    });

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePassengerAgeChange = (id: number, age: string) => {
        const newPassengers = formData.passengers.map(p =>
            p.id === id ? { ...p, age } : p
        );
        setFormData({ ...formData, passengers: newPassengers });
    };

    const addPassenger = () => {
        setFormData(prev => ({
            ...prev,
            passengers: [...prev.passengers, { id: Date.now(), age: '' }]
        }));
    };

    const removePassenger = (id: number) => {
        if (formData.passengers.length > 1) {
            setFormData(prev => ({
                ...prev,
                passengers: prev.passengers.filter(p => p.id !== id)
            }));
        }
    };

    const generateMessage = () => {
        const passengerDetails = formData.passengers.map((p, i) => `  - Pasajero ${i + 1}: ${p.age || 'Edad no especificada'} años`).join('\n');
        return `
Hola Voyana, quisiera cotizar un seguro de viaje con los siguientes detalles:
- Destino: ${formData.destination || 'No especificado'}
- Fechas: Desde ${formData.startDate || 'No especificada'} hasta ${formData.endDate || 'No especificada'}
- Pasajeros y edades:
${passengerDetails}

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
            const mailtoUrl = `mailto:info@voyanatravel.pe?subject=${encodeURIComponent('Solicitud de Cotización de Seguro de Viaje')}&body=${encodeURIComponent(message)}`;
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
                        <h2 className="text-2xl font-extrabold text-[#0D2B5B]">Cotiza tu Seguro de Viaje</h2>
                        <p className="text-gray-500">Viaja con la tranquilidad que mereces.</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XMarkIcon className="w-8 h-8" />
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="overflow-y-auto p-8 space-y-8 flex-grow">
                    <SectionWrapper icon={<MapPinIcon className="w-6 h-6"/>} title="1. ¿A dónde viajas?">
                         <input type="text" name="destination" value={formData.destination} onChange={handleChange} placeholder="Ej: Europa, Estados Unidos, Múltiple" className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required/>
                    </SectionWrapper>

                    <SectionWrapper icon={<CalendarIcon className="w-6 h-6"/>} title="2. ¿Cuáles son las fechas de tu viaje?">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">Desde</label>
                                <input type="date" id="startDate" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required/>
                            </div>
                            <div>
                                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">Hasta</label>
                                <input type="date" id="endDate" name="endDate" value={formData.endDate} onChange={handleChange} className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]" required/>
                            </div>
                        </div>
                    </SectionWrapper>

                    <SectionWrapper icon={<UsersIcon className="w-6 h-6"/>} title="3. Pasajeros y Edades">
                        <div className="space-y-3">
                        {formData.passengers.map((p, index) => (
                            <div key={p.id} className="flex items-center space-x-3">
                                <label htmlFor={`age-${p.id}`} className="font-semibold w-24">Pasajero {index + 1}</label>
                                <input
                                    id={`age-${p.id}`}
                                    type="number"
                                    placeholder="Edad"
                                    value={p.age}
                                    onChange={(e) => handlePassengerAgeChange(p.id, e.target.value)}
                                    className="flex-grow border-gray-300 rounded-lg shadow-sm focus:ring-[#1856C5] focus:border-[#1856C5]"
                                    required
                                    min="0"
                                    max="120"
                                />
                                <button type="button" onClick={() => removePassenger(p.id)} disabled={formData.passengers.length <= 1} className="text-red-500 disabled:text-gray-300 disabled:cursor-not-allowed">
                                    <XMarkIcon className="w-6 h-6"/>
                                </button>
                            </div>
                        ))}
                        </div>
                         <button type="button" onClick={addPassenger} className="mt-4 flex items-center text-sm font-semibold text-[#1856C5] hover:text-[#1447a1]">
                            <PlusCircleIcon className="w-5 h-5 mr-2"/> Agregar Pasajero
                        </button>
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

export default InsuranceFormModal;