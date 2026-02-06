import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Volume2, ChevronRight, ChevronLeft } from 'lucide-react';
import Layout from '../components/Layout';
import { mockData } from '../data/content';

const Lesson: React.FC = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  
  const currentLang = mockData[0];
  const category = currentLang.categories.find(c => c.id === categoryId);
  
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!category || category.items.length === 0) {
    return (
      <Layout showBack>
        <div className="flex flex-col items-center justify-center h-full px-6 text-center">
          <p className="text-slate-500 mb-4">Content coming soon for this category!</p>
          <button 
            onClick={() => navigate(-1)}
            className="text-[#4a7a9f] font-medium underline"
          >
            Go Back
          </button>
        </div>
      </Layout>
    );
  }

  const currentItem = category.items[currentIndex];

  const handleNext = () => {
    if (currentIndex < category.items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Mock audio play
  const playAudio = () => {
    // In a real app, this would play the actual S3 audio file
    console.log(`Playing audio for ${currentItem.native}`);
  };

  return (
    <Layout showBack>
      <div className="flex flex-col h-full px-6 pt-2 pb-6">
        
        {/* Header Badge */}
        <div className="w-full flex justify-center mb-6">
            <div className="bg-slate-100 text-slate-600 text-xs font-bold py-1 px-4 rounded-full border border-slate-200">
                {category.name} in {currentLang.name}
            </div>
        </div>

        {/* Card */}
        <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-full bg-white rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-8 flex flex-col items-center relative min-h-[420px] justify-between">
                
                {/* Translations Header */}
                <div className="w-full bg-slate-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-1 border-b border-slate-200 pb-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">English</span>
                        <span className="text-sm font-medium text-slate-800">{currentItem.english}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Español</span>
                        <span className="text-sm font-medium text-slate-800">{currentItem.spanish}</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col items-center justify-center w-full">
                    {currentItem.image ? (
                        <div className="mb-4">
                            <h2 className="text-4xl font-bold text-[#1d4ed8] mb-4 text-center">{currentItem.native}</h2>
                            <img 
                                src={currentItem.image} 
                                alt={currentItem.english}
                                className="w-48 h-48 object-contain drop-shadow-md"
                            />
                        </div>
                    ) : (
                        <h2 className="text-8xl font-bold text-slate-900 mb-8">{currentItem.native}</h2>
                    )}
                </div>

                {/* Audio Button */}
                <button 
                    onClick={playAudio}
                    className="w-14 h-14 bg-[#1d4ed8] rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200 hover:scale-105 transition-transform active:scale-95"
                >
                    <Volume2 className="w-6 h-6" />
                </button>
            </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center mt-6 px-4">
            <button 
                onClick={handlePrev} 
                disabled={currentIndex === 0}
                className={`p-2 rounded-full ${currentIndex === 0 ? 'text-gray-300' : 'text-slate-600 hover:bg-gray-100'}`}
            >
                <ChevronLeft className="w-8 h-8" />
            </button>
            
            <div className="flex gap-1">
                {category.items.map((_, idx) => (
                    <div 
                        key={idx} 
                        className={`h-1.5 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-[#4a7a9f]' : 'w-1.5 bg-gray-300'}`} 
                    />
                ))}
            </div>

            <button 
                onClick={handleNext}
                disabled={currentIndex === category.items.length - 1}
                className={`p-2 rounded-full ${currentIndex === category.items.length - 1 ? 'text-gray-300' : 'text-slate-600 hover:bg-gray-100'}`}
            >
                <ChevronRight className="w-8 h-8" />
            </button>
        </div>
      </div>
    </Layout>
  );
};

export default Lesson;