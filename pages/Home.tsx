import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ChevronDown } from 'lucide-react';
import { mockData } from '../data/content';
import Layout from '../components/Layout';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState(mockData[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const menuItems = [
    { label: 'Language Words', path: '/categories' },
    { label: 'Art & Music', path: '#' },
    { label: 'History', path: '#' },
    { label: 'Native Bot', path: '/bot' },
    { label: 'My Interpreter', path: '#' },
  ];

  return (
    <Layout>
      <div className="flex flex-col px-6 pt-2 pb-8 h-full">
        
        <div className="text-center mb-6">
          <p className="text-sm text-slate-600 font-medium">Explore, Learn & Preserve</p>
          
          {/* Language Selector */}
          <div className="relative mt-3 inline-block w-full max-w-[220px]">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full bg-[#4a7a9f] text-white py-2 px-4 rounded-full flex items-center justify-between shadow-md hover:bg-[#3d6685] transition-colors"
            >
              <span className="font-semibold">{selectedLang.name}</span>
              <ChevronDown className="w-5 h-5 ml-2" />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 z-50 max-h-60 overflow-y-auto">
                {mockData.map((lang) => (
                  <button
                    key={lang.id}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 flex items-center gap-3 border-b border-gray-50 last:border-0"
                    onClick={() => {
                      setSelectedLang(lang);
                      setIsDropdownOpen(false);
                    }}
                  >
                    <Globe className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-slate-700">{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Menu Buttons */}
        <div className="flex-1 flex flex-col gap-4 justify-center items-center py-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => item.path !== '#' && navigate(item.path)}
              className={`w-full max-w-[260px] py-3.5 px-6 rounded-full border-2 border-slate-300 text-slate-800 font-semibold bg-white hover:bg-slate-50 hover:border-[#4a7a9f] active:scale-95 transition-all text-center shadow-sm ${item.path === '#' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Home;