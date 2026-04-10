import React from 'react';

export const ShopBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Shelves */}
    <path d="M50 100 H350" stroke="#E5E7EB" strokeWidth="2" />
    <path d="M50 150 H350" stroke="#E5E7EB" strokeWidth="2" />
    <path d="M50 100 V250" stroke="#E5E7EB" strokeWidth="2" />
    <path d="M350 100 V250" stroke="#E5E7EB" strokeWidth="2" />
    <rect x="70" y="70" width="30" height="30" stroke="#E5E7EB" strokeWidth="2" />
    <rect x="110" y="70" width="30" height="30" stroke="#E5E7EB" strokeWidth="2" />
    <rect x="300" y="120" width="20" height="30" stroke="#E5E7EB" strokeWidth="2" />
    <circle cx="330" cy="135" r="10" stroke="#E5E7EB" strokeWidth="2" />

    {/* Hanging Sign */}
    <path d="M150 50 V80" stroke="black" strokeWidth="1" />
    <path d="M250 50 V80" stroke="black" strokeWidth="1" />
    <rect x="130" y="80" width="140" height="25" fill="white" stroke="black" strokeWidth="2" />
    <text x="200" y="96" textAnchor="middle" fontSize="10" fontWeight="bold" fill="black" fontFamily="sans-serif" style={{textTransform: 'uppercase'}}>Merchant's Goods</text>

    {/* Counter */}
    <rect x="100" y="200" width="200" height="80" fill="#FDBE34" stroke="black" strokeWidth="2" />
    {/* Counter Vertical Lines */}
    <path d="M120 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M140 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M160 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M180 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M200 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M220 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M240 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M260 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />
    <path d="M280 200 V280" stroke="black" strokeWidth="1" opacity="0.5" />

    {/* Counter Top Items */}
    <rect x="250" y="180" width="20" height="20" fill="white" stroke="black" strokeWidth="2" />
    {/* Plant Pot */}
    <path d="M120 185 L125 200 H135 L140 185" fill="white" stroke="black" strokeWidth="2" />
    <path d="M130 185 V170" stroke="black" strokeWidth="2" />
    <circle cx="130" cy="170" r="5" fill="#3DDC84" stroke="black" strokeWidth="1" />
    <circle cx="125" cy="175" r="4" fill="#3DDC84" stroke="black" strokeWidth="1" />
    <circle cx="135" cy="175" r="4" fill="#3DDC84" stroke="black" strokeWidth="1" />

    {children}
  </svg>
);

export const MerchantChar: React.FC<{ mood?: 'happy' | 'sad' | 'neutral' }> = ({ mood = 'neutral' }) => (
  <g>
    {/* Body */}
    <path d="M180 200 C180 180 220 180 220 200 V220 H180 V200" fill="white" stroke="black" strokeWidth="2" />
    {/* Head */}
    <circle cx="200" cy="170" r="15" fill="white" stroke="black" strokeWidth="2" />
    {/* Hair */}
    <path d="M185 165 C185 155 215 155 215 165" fill="black" />
    {/* Face */}
    {mood === 'sad' && (
       <g>
         <path d="M195 175 Q200 172 205 175" stroke="black" strokeWidth="1" fill="none" />
         <circle cx="195" cy="170" r="1" fill="black" />
         <circle cx="205" cy="170" r="1" fill="black" />
       </g>
    )}
    {mood === 'happy' && (
       <g>
         <path d="M195 175 Q200 178 205 175" stroke="black" strokeWidth="1" fill="none" />
         <circle cx="195" cy="170" r="1" fill="black" />
         <circle cx="205" cy="170" r="1" fill="black" />
       </g>
    )}
    {mood === 'neutral' && (
       <g>
         <path d="M195 176 H205" stroke="black" strokeWidth="1" />
         <circle cx="195" cy="170" r="1" fill="black" />
         <circle cx="205" cy="170" r="1" fill="black" />
       </g>
    )}
  </g>
);

export const CustomerChar: React.FC = () => (
  <g>
     {/* Body */}
     <path d="M130 220 C130 190 170 190 170 220 V280 H130 V220" fill="white" stroke="black" strokeWidth="2" />
     {/* Head */}
     <circle cx="150" cy="180" r="15" fill="white" stroke="black" strokeWidth="2" />
     {/* Hair */}
     <path d="M135 175 C135 160 165 160 165 175" fill="black" />
     {/* Arm holding something */}
     <path d="M170 240 L190 230" stroke="black" strokeWidth="2" />
     <rect x="185" y="220" width="10" height="15" fill="white" stroke="black" strokeWidth="1" transform="rotate(-15 190 227)" />
  </g>
);

export const AgentChar: React.FC<{ interacting?: boolean }> = ({ interacting }) => (
    <g>
       {/* Body */}
       <path d="M230 220 C230 190 270 190 270 220 V280 H230 V220" fill="white" stroke="black" strokeWidth="2" />
       {/* Head */}
       <circle cx="250" cy="180" r="15" fill="white" stroke="black" strokeWidth="2" />
       {/* Hair/Hat */}
       <path d="M235 175 C235 160 265 160 265 175" fill="black" />
       
       {interacting ? (
           <g>
                {/* Arm pointing to tablet */}
                <path d="M230 230 L210 225" stroke="black" strokeWidth="2" />
                {/* Tablet held by both hands roughly or just one */}
                <rect x="195" y="210" width="25" height="35" fill="white" stroke="black" strokeWidth="2" transform="rotate(-5 200 220)" />
           </g>
       ) : (
           <g>
                {/* Tablet/Board tucked */}
                <rect x="210" y="210" width="25" height="30" fill="white" stroke="black" strokeWidth="2" transform="rotate(-10 222 225)" />
                <path d="M230 230 L210 220" stroke="black" strokeWidth="2" />
           </g>
       )}
    </g>
);