import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { mockData } from '../data/content';

const Categories: React.FC = () => {
  const navigate = useNavigate();
  // Defaulting to Triqui Bajo for prototype
  const currentLang = mockData[0]; 

  return (
    <Layout showBack>
      <div className="px-6 flex flex-col items-center pt-2">
        <div className="mb-8">
           <button className="bg-[#4a7a9f] text-white text-sm font-bold py-1 px-6 rounded-full shadow-sm">
             Home
           </button>
        </div>

        <div className="text-center w-full mb-4">
            <h2 className="text-slate-500 text-sm font-medium uppercase tracking-wide mb-6">Select Category</h2>
        </div>

        <div className="w-full flex flex-col gap-4 items-center pb-12">
          {currentLang.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/lesson/${cat.id}`)}
              className="w-full max-w-[260px] py-3 px-6 rounded-full border border-slate-300 bg-white text-slate-700 font-medium hover:border-[#4a7a9f] hover:text-[#4a7a9f] hover:bg-blue-50 transition-all shadow-sm"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Categories;