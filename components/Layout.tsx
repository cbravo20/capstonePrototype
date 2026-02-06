import React from 'react';
import { User, ChevronLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, title, showBack = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 py-0 sm:py-8">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-[400px] bg-white h-[100vh] sm:h-[850px] sm:rounded-[3rem] sm:border-[8px] sm:border-gray-800 shadow-2xl overflow-hidden relative flex flex-col">
        
        {/* Dynamic Island / Notch (Visual only for desktop view) */}
        <div className="hidden sm:block absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-50"></div>

        {/* Header */}
        <header className="pt-12 pb-4 px-6 flex items-center justify-between z-10 bg-white">
           {showBack ? (
             <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
               <ChevronLeft className="w-6 h-6 text-slate-700" />
             </button>
           ) : (
             <div className="w-6" /> /* Spacer */
           )}
           
           <div className="flex flex-col items-center">
             <div className="flex items-center gap-2 mb-1">
                {/* Logo Icon Mock */}
                <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-white font-bold font-serif text-lg">A</div>
                <div className="flex flex-col items-start">
                    <span className="font-bold text-slate-700 text-lg leading-none">Aprentech</span>
                    <span className="text-[0.6rem] text-slate-400 font-medium tracking-wider uppercase">Culture & Technology</span>
                </div>
             </div>
           </div>

           <button className="p-1 rounded-full border border-slate-200">
             <User className="w-5 h-5 text-slate-700" />
           </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
          {children}
        </main>

        {/* Home Indicator (Visual) */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

export default Layout;