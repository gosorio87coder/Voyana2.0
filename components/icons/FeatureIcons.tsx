import React from 'react';

const iconProps = {
  className: "w-10 h-10",
  strokeWidth: "1.5",
  fill: "none",
  stroke: "currentColor",
};

export const SuitcaseIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);
export const ShieldCheckIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Zm0 13.036h.008v.008h-.008v-.008Z" />
  </svg>
);
export const ShipIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m16.5-18v18m-1.5-18h-13.5c-.621 0-1.125.504-1.125 1.125v13.5m15.75-14.625c.621 0 1.125.504 1.125 1.125v13.5m-18 0h16.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 6.75 5.25 1.5-5.25 1.5" />
  </svg>
);
export const CastleIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5v2.25m0-2.25l2.25 1.313M4.5 9.75l2.25-1.313m0 0l2.25 1.313m-2.25-1.313V7.5m2.25 2.25l2.25 1.313m0 0l2.25-1.313m-2.25 1.313V12m2.25-2.25l2.25-1.313m0 0l2.25 1.313m-2.25-1.313V7.5m-15 4.5l2.25 1.313m0 0l2.25-1.313m-2.25 1.313v2.25m2.25-2.25l2.25-1.313m0 0l2.25 1.313m-2.25-1.313V12m2.25 2.25l2.25 1.313m0 0l2.25-1.313m-2.25 1.313v2.25m-15 0l2.25-1.313m0 0l2.25 1.313m-2.25-1.313V12m-2.25 4.5v-2.25m15 2.25v-2.25m-15 0h15" />
  </svg>
);

const whyUsIconProps = {
  className: "w-16 h-16",
  strokeWidth: "1",
  fill: "currentColor",
  stroke: "currentColor",
}

export const GlobeAltIcon: React.FC = () => (
  <svg {...whyUsIconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9h-9v9Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 0 1 9 9h-9V3Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 1-9-9h9v9Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 0 0-9 9h9V3Z" />
  </svg>
);

export const StarIcon: React.FC = () => (
  <svg {...whyUsIconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 21.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
  </svg>
);

export const ChatBubbleLeftRightIcon: React.FC = () => (
  <svg {...whyUsIconProps} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72-2.103V12.75A.75.75 0 0 0 15 12V8.25a.75.75 0 0 0-.75-.75h-3.75a.75.75 0 0 0-.75.75v3.193l-3.433 2.289A2.25 2.25 0 0 1 3 15.632V11.1a2.25 2.25 0 0 1 2.25-2.25h1.519l3.433-2.289a.75.75 0 0 1 1.06.02Z" />
  </svg>
);


// Inclusion Icons
const inclusionIconProps = {
    className: "w-6 h-6 text-[#1856C5]",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: "1.5",
    stroke: "currentColor"
};
export const PlaneIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a.75.75 0 0 0 .75-.75V6.31L18.6 9.44a.75.75 0 0 0 1.04-1.08l-7.5-5.25a.75.75 0 0 0-1.08 0l-7.5 5.25a.75.75 0 0 0 1.04 1.08L11.25 6.31v11.69a.75.75 0 0 0 .75.75Z" /></svg>
);
export const HotelIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 12h6m-6 5.25h6M5.25 3a2.25 2.25 0 0 1-2.25 2.25v13.5A2.25 2.25 0 0 1 5.25 21h13.5a2.25 2.25 0 0 1 2.25-2.25V5.25A2.25 2.25 0 0 1 18.75 3H5.25Z" /></svg>
);
export const FoodIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" /></svg>
);
export const GuideIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962a3.752 3.752 0 0 1-4.493 2.163 3 3 0 0 1-2.22-2.163c.331.026.662.04.994.04a9.095 9.095 0 0 0 4.283-.992M12 12.75h0v-4.5m0 4.5h0m-3.75-4.5h0v4.5m7.5-4.5h0v4.5m-3.75 2.25h0" /></svg>
);
export const BriefcaseIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125V6.375c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v.001c0 .621.504 1.125 1.125 1.125Z" /></svg>
);
export const CalendarIcon: React.FC<{className?: string}> = ({className}) => (
    <svg {...inclusionIconProps} className={className || "w-5 h-5 mr-2"}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0h18" /></svg>
);
export const BusIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2ZM9 5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" /></svg>
);
// Iquitos Icons
export const LeafIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M19 12c0 3.866-3.134 7-7 7s-7-3.134-7-7c0-2.073 1.91-4.755 4.508-6.316C10.662 4.815 11.32 4.5 12 4.5s1.338.315 2.492 1.184C17.09 7.245 19 9.927 19 12zM12 21v-3" /></svg>
);
export const FishIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 7.5c-3-3-7.5-3-10.5 0s-3 7.5 0 10.5C9 21 13.5 21 16.5 18s3-7.5 0-10.5zM21 12h-4.5M16.5 12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>
);
export const BinocularsIcon: React.FC = () => (
  <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M6 14a4 4 0 100-8 4 4 0 000 8zM18 14a4 4 0 100-8 4 4 0 000 8zM10 14L14 14M10 6L14 6" /></svg>
);

// Cusco Icons
export const TrainIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5V19.5M15 4.5V19.5M2.25 9h19.5m-19.5 6h19.5M5.25 4.5h13.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25H5.25a2.25 2.25 0 0 1-2.25-2.25V6.75A2.25 2.25 0 0 1 5.25 4.5Z" /></svg>
);
export const TicketIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-1.5h5.25m-5.25 0h3m-3 0h-1.5m3 0H9m6.75-12H9.75A.75.75 0 0 0 9 5.25v13.5A.75.75 0 0 0 9.75 19.5h6.75a.75.75 0 0 0 .75-.75V5.25a.75.75 0 0 0-.75-.75Z" /></svg>
);

// Cuba Icons
export const DolphinIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 14.25c-3.09 0-6-1.48-6-3.75s2.91-3.75 6-3.75c3.09 0 6 1.48 6 3.75s-2.91 3.75-6 3.75Zm0 0v2.25m0-12.75a9.75 9.75 0 0 1 9.75 9.75c0 4.45-3.34 8.16-7.66 9.42a.75.75 0 0 1-.88-.5v-2.09a.75.75 0 0 0-.44-.68 7.5 7.5 0 0 1-1.56 0 .75.75 0 0 0-.44.68v2.09a.75.75 0 0 1-.88.5C5.59 21.66 2.25 17.95 2.25 13.5A9.75 9.75 0 0 1 12 3.75Z" /></svg>
);
export const CocktailIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75V12m0 0 8.25-8.25M12 12 3.75 3.75M12 12h8.25m-16.5 0H12" /></svg>
);

// Europa Icons
export const LandmarkIcon: React.FC = () => (
    <svg {...inclusionIconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" /></svg>
);

// Addon Icons
export const PlusCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
);

// Form Icons
export const MapPinIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
);
export const UsersIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962a3.752 3.752 0 0 1-4.493 2.163 3 3 0 0 1-2.22-2.163c.331.026.662.04.994.04a9.095 9.095 0 0 0 4.283-.992M12 12.75h0v-4.5m0 4.5h0m-3.75-4.5h0v4.5m7.5-4.5h0v4.5m-3.75 2.25h0" /></svg>
);
export const SparklesIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" /></svg>
);
export const XMarkIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
);