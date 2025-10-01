import React from 'react';
import { SuitcaseIcon, ShieldCheckIcon, ShipIcon, CastleIcon } from './icons/FeatureIcons';

const options = [
    {
        id: 'personaliza',
        icon: <SuitcaseIcon />,
        title: 'Personaliza tu Viaje',
        description: 'Crea una experiencia a tu medida. Dinos a dónde quieres ir y nosotros lo hacemos realidad.'
    },
    {
        id: 'seguros',
        icon: <ShieldCheckIcon />,
        title: 'Seguros de Viaje',
        description: 'Viaja con tranquilidad. Ofrecemos la mejor cobertura y asistencia médica internacional.'
    },
    {
        id: 'cruceros',
        icon: <ShipIcon />,
        title: 'Cruceros',
        description: 'Embárcate en una aventura por los mares del mundo. Descubre destinos exóticos con todo el lujo.'
    },
    {
        id: 'disney',
        icon: <CastleIcon />,
        title: 'Disney',
        description: 'Vive la magia en los parques de Disney. Paquetes especiales para toda la familia.'
    }
];

interface AdditionalOptionsProps {
    onOpenQuote: () => void;
    onOpenInsurance: () => void;
}


const AdditionalOptions: React.FC<AdditionalOptionsProps> = ({ onOpenQuote, onOpenInsurance }) => {
    return (
        <section id="options" className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                     <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0D2B5B]">Opciones Adicionales</h2>
                     <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Complementa tu aventura con nuestros servicios exclusivos.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {options.map((option, index) => {
                        const isPersonaliza = option.id === 'personaliza';
                        const isSeguros = option.id === 'seguros';
                        const isButton = isPersonaliza || isSeguros;
                        
                        const CardWrapper = isButton ? 'button' : 'div';
                        
                        let props = {};
                        if (isPersonaliza) {
                            props = { onClick: onOpenQuote, className: "w-full text-left" };
                        } else if (isSeguros) {
                            props = { onClick: onOpenInsurance, className: "w-full text-left" };
                        }

                        return (
                            <CardWrapper key={index} {...props}>
                                <div className="bg-gray-50 h-full rounded-2xl p-8 text-center border border-gray-200 hover:shadow-xl hover:border-[#1856C5] transition-all duration-300 group">
                                    <div className="mx-auto bg-blue-100 text-[#1856C5] w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#1856C5] group-hover:text-white transition-colors duration-300">
                                        {option.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#0D2B5B] mb-2">{option.title}</h3>
                                    <p className="text-gray-600">{option.description}</p>
                                </div>
                            </CardWrapper>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default AdditionalOptions;   