import React from 'react';
import { html } from 'htm/react';
import { 
  User, Package, CreditCard, Heart, MapPin, 
  Settings, HelpCircle, ChevronRight, LogOut, 
  Sparkles, Wallet, Truck, MessageSquare 
} from 'lucide-react';

const Profile = () => {
  const orderStatuses = [
    { icon: Wallet, label: 'To Pay' },
    { icon: Package, label: 'To Ship' },
    { icon: Truck, label: 'To Receive' },
    { icon: MessageSquare, label: 'To Review' },
  ];

  const menuItems = [
    { icon: Package, label: 'My Orders', badge: '2 active' },
    { icon: Heart, label: 'Wishlist', badge: null },
    { icon: MapPin, label: 'Shipping Addresses', badge: null },
    { icon: CreditCard, label: 'Payment Methods', badge: null },
    { icon: HelpCircle, label: 'Help Center', badge: null },
    { icon: Settings, label: 'Settings', badge: null },
  ];

  return html`
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header Section */}
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-[2rem] shadow-sm">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 rounded-full bg-gray-100 p-1 border border-gray-100">
             <img 
               src="https://picsum.photos/200/200?random=user" 
               alt="User" 
               className="w-full h-full object-cover rounded-full" 
             />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Alex Doe</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full font-semibold">Gold Member</span>
              <span className="text-gray-400 text-xs">Member since 2023</span>
            </div>
          </div>
        </div>

        {/* Order Status Grid */}
        <div className="grid grid-cols-4 gap-2">
          ${orderStatuses.map((status, idx) => html`
            <button key=${idx} className="flex flex-col items-center gap-2 py-2 active:scale-95 transition-transform">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-700 mb-1">
                <${status.icon} size=${20} strokeWidth=${1.5} />
              </div>
              <span className="text-xs font-medium text-gray-600">${status.label}</span>
            </button>
          `)}
        </div>
      </div>

      {/* AI Style Profile Card */}
      <div className="px-4 mt-4">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                      <${Sparkles} size=${16} className="text-indigo-200" />
                      <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Gemini Style Profile</p>
                    </div>
                    <h3 className="font-bold text-xl mb-1">Urban Minimalist</h3>
                    <p className="text-indigo-100 text-xs opacity-90">Based on your recent interactions</p>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20">
                    <span className="text-xl">✨</span>
                </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        </div>
      </div>

      {/* Menu List */}
      <div className="px-4 mt-6 space-y-3">
        ${menuItems.map((item, index) => html`
          <button key=${index} className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-[0.99] transition-transform">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-50 rounded-lg text-gray-600">
                <${item.icon} size=${20} strokeWidth=${1.5} />
              </div>
              <span className="font-medium text-gray-700">${item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              ${item.badge && html`
                <span className="text-xs bg-red-50 text-red-500 px-2 py-1 rounded-full font-medium">${item.badge}</span>
              `}
              <${ChevronRight} size=${18} className="text-gray-300" />
            </div>
          </button>
        `)}

        <button className="w-full bg-white p-4 rounded-xl flex items-center gap-3 shadow-sm border border-gray-100 text-red-500 mt-6 active:scale-[0.99] transition-transform">
           <div className="p-2 bg-red-50 rounded-lg">
             <${LogOut} size=${20} strokeWidth=${1.5} />
           </div>
           <span className="font-medium">Log Out</span>
        </button>
      </div>

       <div className="text-center mt-8 mb-4">
          <p className="text-xs text-gray-400">Version 1.0.0 • Powered by Gemini AI</p>
       </div>
    </div>
  `;
};

export default Profile;