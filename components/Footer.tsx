import React from 'react';
import { VoyanaLogo } from './icons/VoyanaLogo';
import { MailIcon, WhatsAppIcon, InstagramIcon, FacebookIcon, TikTokIcon } from './icons/SocialIcons';

const Footer: React.FC = () => {
    return (
        <footer id="contact" className="bg-[#0D2B5B] text-white">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    {/* Column 1: Logo and About */}
                    <div>
                        <VoyanaLogo className="h-10 text-white mx-auto md:mx-0 mb-4" />
                        <p className="text-blue-200">Razón Social: Grupo Voyana SAC</p>
                        <p className="text-blue-200">RUC: 20606384344</p>
                    </div>

                    {/* Column 2: Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contacto</h3>
                        <ul className="space-y-3 text-blue-200">
                            <li className="flex items-center justify-center md:justify-start gap-3 hover:text-white transition-colors">
                                <WhatsAppIcon className="w-5 h-5" />
                                <a href="https://wa.me/51993699490" target="_blank" rel="noopener noreferrer">+51 993 699 490</a>
                            </li>
                            <li className="flex items-center justify-center md:justify-start gap-3 hover:text-white transition-colors">
                                <MailIcon className="w-5 h-5" />
                                <a href="mailto:info@voyanatravel.pe">info@voyanatravel.pe</a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Social Media */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Síguenos</h3>
                        <div className="flex justify-center md:justify-start space-x-4">
                           <a href="https://www.instagram.com/voyana.travel/" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors"><InstagramIcon className="w-6 h-6" /></a>
                           <a href="https://facebook.com/voyanatravel" target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors"><FacebookIcon className="w-6 h-6" /></a>
                           <a href="#" className="text-blue-200 hover:text-white transition-colors"><TikTokIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 border-t border-blue-800 pt-6 text-center text-blue-300 text-sm">
                    <p>&copy; {new Date().getFullYear()} Voyana Travel. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;