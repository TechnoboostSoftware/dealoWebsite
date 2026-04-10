import React from 'react';
import { ChevronLeft, Navigation, Phone, ThumbsUp, Heart, Star } from 'lucide-react';

const PhoneMockup: React.FC = () => {
  return (
    <div className="relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl flex flex-col overflow-hidden">
        {/* Notch / Dynamic Island */}
        <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
        <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
        <div className="absolute top-0 w-full h-8 bg-black z-20 flex justify-center rounded-t-[2rem]">
            <div className="h-4 w-32 bg-black rounded-b-xl absolute top-0 left-1/2 transform -translate-x-1/2"></div>
        </div>

        {/* Screen Content */}
        <div className="flex-grow bg-gray-50 overflow-hidden relative no-scrollbar rounded-[2rem] w-full h-full flex flex-col">
            
            {/* Status Bar Mock */}
            <div className="w-full flex justify-between items-center px-6 pt-3 pb-1 text-white absolute top-0 z-30 text-[10px] font-semibold">
                <span>9:41</span>
                <div className="flex gap-1">
                    <div className="h-2.5 w-2.5 rounded-full bg-white opacity-20"></div>
                    <div className="h-2.5 w-2.5 rounded-full bg-white opacity-20"></div>
                    <div className="h-2.5 w-4 rounded-full bg-white opacity-80"></div>
                </div>
            </div>

            {/* Header Image Area */}
            <div className="h-40 relative w-full shrink-0">
                <img 
                    src="https://picsum.photos/400/300?random=1" 
                    alt="Vegetables" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent"></div>
                
                {/* Back Button & Title */}
                <div className="absolute top-12 left-4 flex items-center gap-3 text-white z-30">
                    <div className="bg-brand-yellow p-1.5 rounded-lg text-black">
                        <ChevronLeft size={18} strokeWidth={3} />
                    </div>
                    <span className="font-semibold text-lg tracking-wide">Offer Details</span>
                </div>
            </div>

            {/* Profile & Main Card Content */}
            <div className="relative -mt-10 px-4 pb-20 overflow-y-auto no-scrollbar">
                <div className="bg-white rounded-2xl shadow-sm p-4 pt-10 relative flex flex-col items-center text-center">
                    
                    {/* Floating Logo */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 h-16 w-16 bg-white rounded-full p-1 shadow-md z-10">
                        <div className="w-full h-full bg-brand-yellow rounded-full flex items-center justify-center flex-col leading-none">
                            <span className="text-[10px] font-bold text-green-900">KPN</span>
                            <span className="text-[8px] font-medium text-green-800">fresh</span>
                        </div>
                    </div>

                    <h3 className="font-bold text-gray-900 text-sm mt-1">KPN Fresh</h3>
                    <p className="text-[10px] text-gray-500 mt-1 px-4 leading-tight">
                        Ground Floor, Shop No 108, 109 & 110, Varthur Hobli, Kasavanahalli, Bengaluru, Karnataka 560035
                    </p>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mt-3 w-full justify-center">
                        <button className="flex items-center gap-1.5 bg-brand-yellow px-4 py-1.5 rounded-full text-[10px] font-bold text-black shadow-sm">
                            <Navigation size={10} fill="black" />
                            Get to Direction
                        </button>
                        <button className="h-7 w-7 bg-brand-yellow rounded-full flex items-center justify-center text-black shadow-sm">
                            <Phone size={12} fill="black" />
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mt-4 w-full justify-center pb-4 border-b border-gray-100">
                        <div className="flex items-center gap-1 border border-gray-200 px-3 py-1 rounded-full">
                            <ThumbsUp size={10} className="text-brand-yellow fill-brand-yellow" />
                            <span className="text-[10px] font-bold">2.5k</span>
                        </div>
                        <div className="flex items-center gap-1 border border-gray-200 px-3 py-1 rounded-full">
                            <Heart size={10} className="text-gray-400" />
                            <span className="text-[10px] font-medium text-gray-500">Wishlist</span>
                        </div>
                    </div>

                    {/* Offer Body */}
                    <div className="w-full text-left mt-4">
                        <h2 className="text-sm font-bold text-gray-900 leading-tight">
                            Diwali Dhamaka at Our Store – Exotic Fruits Fest! 15% off
                        </h2>
                        
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-[10px] border border-brand-yellow text-brand-yellow px-2 py-0.5 rounded-sm font-medium bg-yellow-50">
                                15 % off
                            </span>
                            <span className="text-[10px] font-bold text-gray-800">
                                Till 5th November
                            </span>
                        </div>

                        <p className="text-[10px] text-gray-600 mt-3 leading-relaxed">
                            On all exotic fruits (Kiwi, Blueberries, Dragon Fruit, Avocado, Rambutan)
                        </p>

                        {/* Terms */}
                        <div className="mt-4">
                            <h4 className="text-[10px] font-bold text-gray-900 mb-1">Terms & Conditions</h4>
                            <ul className="text-[9px] text-gray-500 list-disc list-inside space-y-0.5 pl-1">
                                <li>Minimum purchase ₹1000</li>
                                <li>Cannot be combined with other offers</li>
                                <li>Valid on weekdays only</li>
                                <li>Redeem in-store only</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Other Offers Section */}
                <div className="mt-4">
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Other Offers</h4>
                    <div className="flex gap-2 overflow-x-hidden">
                        <div className="h-16 w-24 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center p-2 relative">
                             <img src="https://picsum.photos/100/100?random=2" alt="offer" className="w-full h-full object-cover rounded" />
                             <div className="absolute inset-0 flex items-center justify-center bg-white/80">
                                <span className="text-[8px] font-bold text-red-600 text-center leading-tight">The<br/>Souled<br/>Store</span>
                             </div>
                        </div>
                         <div className="h-16 w-24 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center p-2 relative">
                             <img src="https://picsum.photos/100/100?random=3" alt="offer" className="w-full h-full object-cover rounded" />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Bottom Indicator */}
            <div className="absolute bottom-1 w-full flex justify-center z-30">
                <div className="w-24 h-1 bg-gray-300 rounded-full"></div>
            </div>
        </div>
    </div>
  );
};

export default PhoneMockup;